#!/usr/bin/env python3
"""Read-only project discovery for a diary day; emits private JSON leads, not claims."""
import argparse
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

EXCLUDED = {"node_modules", "vendor", "dist", "build", "DerivedData", "Pods", ".git"}


def children(directory):
    try:
        return sorted((p for p in directory.iterdir()
                       if p.name not in EXCLUDED and not p.name.startswith('.')
                       and not p.is_symlink() and p.is_dir()), key=lambda p: p.name)
    except OSError as error:
        raise RuntimeError(f"cannot list {directory}: {error}") from error


def git(path, *args):
    try:
        return subprocess.run(["git", "-C", str(path), *args], capture_output=True,
                              text=True, timeout=8, check=False,
                              env={**os.environ, "GIT_OPTIONAL_LOCKS": "0"})
    except (OSError, subprocess.TimeoutExpired) as error:
        raise RuntimeError(f"git unavailable or timed out: {error}") from error


def inspect_repo(repo, start, end):
    result = {"path": str(repo), "day_commits": [], "dirty": None, "dated_dirty_files": 0, "drafts": []}
    try:
        proc = git(repo, "log", "--no-merges", f"--since={start.isoformat()}",
                   f"--until={end.isoformat()}", "--format=%H%x09%cI", "HEAD")
        if proc.returncode:
            result["error"] = "git log failed (unreadable or unborn checkout)"
        else:
            for line in proc.stdout.splitlines():
                sha, stamp = line.split("\t", 1)
                when = dt.datetime.fromisoformat(stamp).astimezone(start.tzinfo)
                if start <= when < end:
                    result["day_commits"].append({"commit": sha, "committed_at": when.isoformat()})
        status = git(repo, "status", "--porcelain=v1", "--untracked-files=all")
        result["dirty"] = bool(status.stdout) if status.returncode == 0 else None
        if status.returncode:
            result["status_error"] = "git status failed"
        else:
            # A currently dirty tree is not itself evidence for this date. Only
            # count existing files whose own modification time falls in the day.
            # Quoted names and renames remain unresolved rather than guessed.
            for line in status.stdout.splitlines():
                name = line[3:]
                if not name or name.startswith('"') or " -> " in name:
                    continue
                try:
                    item = repo / name
                    if item.is_file() and not item.is_symlink():
                        modified = dt.datetime.fromtimestamp(item.stat().st_mtime, start.tzinfo)
                        if start <= modified < end:
                            result["dated_dirty_files"] += 1
                except OSError:
                    result["status_error"] = "could not inspect a dirty file"
    except (RuntimeError, ValueError) as error:
        result["error"] = str(error)
    return result


def drafts(project, day):
    found = []
    for parts in (("blog",), ("content", "blog")):
        directory = project
        for part in parts:
            directory = directory / part
            if directory.is_symlink() or not directory.is_dir():
                break
        else:
            try:
                for candidate in children(directory):
                    if not candidate.name.startswith(day + "-"):
                        continue
                    for post in sorted(candidate.glob("*.md")):
                        if post.is_symlink() or not post.is_file() or post.name.lower() in {"agents.md", "claude.md", "readme.md", "log.md", "review.md", "x-post.md", "x.md"}:
                            continue
                        try:
                            found.append({"path": str(post), "sha256": hashlib.sha256(post.read_bytes()).hexdigest()})
                        except OSError:
                            found.append({"path": str(post), "error": "draft unreadable"})
            except RuntimeError:
                found.append({"path": str(directory), "error": "draft directory unreadable"})
    return found


def non_git_files(project, start, end):
    """Bounded mtime leads only; never follow links or descend into nested repos."""
    count, visited = 0, 0
    stack = [(project, 0)]
    try:
        while stack:
            directory, depth = stack.pop()
            with os.scandir(directory) as entries:
                for entry in entries:
                    visited += 1
                    if visited > 20000:
                        return count, "non-Git scan exceeded 20000 entries"
                    if entry.name.startswith('.') or entry.name in EXCLUDED or entry.is_symlink():
                        continue
                    if entry.is_dir(follow_symlinks=False):
                        if depth < 2 and not (Path(entry.path) / '.git').exists():
                            stack.append((Path(entry.path), depth + 1))
                    elif entry.is_file(follow_symlinks=False):
                        modified = dt.datetime.fromtimestamp(entry.stat(follow_symlinks=False).st_mtime, start.tzinfo)
                        if start <= modified < end:
                            count += 1
    except OSError:
        return count, "non-Git file scan failed"
    return count, None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--date", required=True, help="local work date, YYYY-MM-DD")
    parser.add_argument("--timezone", required=True, help="IANA timezone for work dates")
    parser.add_argument("--root", action="append", required=True, help="project root; repeat for separate local roots")
    parser.add_argument("--survey", help="original survey TSV to compare names; never modified")
    args = parser.parse_args()
    try:
        day = dt.date.fromisoformat(args.date)
        if day.isoformat() != args.date:
            raise ValueError("date must be YYYY-MM-DD")
        zone = ZoneInfo(args.timezone)
        start = dt.datetime.combine(day, dt.time.min, zone)
        end = dt.datetime.combine(day + dt.timedelta(days=1), dt.time.min, zone)
    except (ValueError, ZoneInfoNotFoundError) as error:
        parser.error(str(error))
    surveyed = None
    if args.survey:
        try:
            surveyed = {line.split("\t", 1)[0] for line in Path(args.survey).read_text().splitlines() if line}
        except OSError as error:
            parser.error(f"cannot read survey: {error}")
    output = {"date": args.date, "timezone": args.timezone, "survey": args.survey,
              "roots": [], "limitations": ["HEAD history only; commit timestamps are leads, not proof of work or publication",
              "draft discovery checks Markdown in dated folders under blog and content/blog only",
              "dirty state is current; dated file mtimes are leads, not proof of content or authorship",
              "non-Git files are sampled only to depth three with a per-project entry limit",
              "survey comparisons are names only and do not verify sync freshness"]}
    had_error = False
    for raw in args.root:
        root = Path(raw).expanduser().absolute()
        item = {"root": str(root), "projects": [], "not_in_survey": [], "errors": []}
        output["roots"].append(item)
        try:
            projects = children(root)
        except RuntimeError as error:
            item["errors"].append(str(error)); had_error = True; continue
        if surveyed is not None:
            item["not_in_survey"] = [p.name for p in projects if p.name not in surveyed]
        for project in projects:
            try:
                candidates = [project] + children(project)
            except RuntimeError as error:
                item["errors"].append(str(error)); had_error = True; continue
            for repo in candidates:
                marker = repo / ".git"
                if not marker.exists() or marker.is_symlink():
                    continue
                record = inspect_repo(repo, start, end)
                record["drafts"] = drafts(repo, args.date)
                if record.get("error") or record.get("status_error"):
                    had_error = True
                if record["day_commits"] or record["dated_dirty_files"] or record["drafts"] or record.get("error") or record.get("status_error"):
                    item["projects"].append(record)
            # Also find a non-git project's conventional draft folder.
            if not (project / ".git").exists():
                found = drafts(project, args.date)
                changed, error = non_git_files(project, start, end)
                if found or changed or error:
                    item["projects"].append({"path": str(project), "drafts": found, "non_git": True,
                                              "dated_files": changed, "error": error})
                if error:
                    had_error = True
    print(json.dumps(output, indent=2))
    return 1 if had_error else 0


if __name__ == "__main__":
    sys.exit(main())
