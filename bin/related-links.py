#!/usr/bin/env python3
"""Suggest earlier blog entries a draft should link to, and audit the site's link graph.

usage:
  related-links.py <draft.md> [--repo ~/projects/product-diary] [--extra other-draft.md ...] [--min 0.08] [--top 6]
  related-links.py --audit [--repo ~/projects/product-diary] [--min 0.14] [--top 15]

Scores every published entry (posts/*/*.md, plus any --extra drafts) against the draft by shared distinctive terms
(product names, tools, model names, numbers weigh more than common words) and prints, best first:
  score  route  title  [shared terms]  and a ready-made markdown link.
Exit status 0 always unless `--strict` fails or `--audit` finds broken internal links.
Routes follow the blog's rule: posts/<date>/<slug>.md is served at /<slug>/<date>/.
"""
import argparse, math, os, re, sys, glob

STOP = set("""about above after again against also because been before being between both but could does doing down during each
from further have having here into just like more most much once only other over same should some such than that their them
then there these they this those through under until very what when where which while will with would your you are was were
has had its it's not can did how why who one two three get got our out all any now new use used using make made""".split())


def parse(path):
    t = open(path, encoding="utf-8", errors="replace").read()
    meta, body = {}, t
    m = re.match(r"^---\n(.*?)\n---\n?(.*)$", t, re.S)
    if m:
        for line in m.group(1).split("\n"):
            if ":" in line:
                k, v = line.split(":", 1)
                meta[k.strip()] = v.strip().strip('"\'')
        body = m.group(2)
    return meta, body


def terms(text):
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", text)
    text = re.sub(r"\]\([^)]*\)", "]", text)
    words = re.findall(r"[A-Za-z][A-Za-z0-9.+-]{3,}", text)
    out = {}
    for w in words:
        lw = w.lower().strip(".-+")
        if len(lw) < 4 or lw in STOP:
            continue
        out[lw] = out.get(lw, 0) + 1
    return out


def load_docs(repo, extra=()):
    cands = []
    for f in sorted(glob.glob(os.path.join(repo, "posts", "*", "*.md"))):
        if os.path.basename(f) == "index.md":
            continue
        day = os.path.basename(os.path.dirname(f))
        slug = os.path.splitext(os.path.basename(f))[0]
        cands.append((f, f"/{slug}/{day}/", day, slug))
    for e in extra:
        day_m = re.search(r"\d{4}-\d{2}-\d{2}", e)
        slug = os.path.splitext(os.path.basename(e))[0]
        day = day_m.group(0) if day_m else "DATE"
        cands.append((e, f"/{slug}/{day}/", day, slug))
    docs = []
    for f, route, day, slug in cands:
        m, b = parse(f)
        docs.append({
            "file": os.path.abspath(f),
            "route": route,
            "day": day,
            "slug": slug,
            "meta": m,
            "body": b,
            "terms": terms(m.get("title", "") + " " + m.get("summary", "") + " " + b),
        })
    return docs


def extract_internal_links(body):
    links = []
    for m in re.finditer(r"\]\((/[^)\s#]+)", body):
        u = m.group(1)
        if u.startswith(("/assets/", "/fonts/")):
            continue
        if not u.endswith("/") and not u.endswith(".xml"):
            u += "/"
        links.append(u)
    return links


def score_against(target_terms, docs, df, N, exclude_file=None):
    denom = sum(math.log(1 + N / df.get(w, 1)) * min(c, 3) for w, c in target_terms.items()) or 1
    scored = []
    for doc in docs:
        if exclude_file and doc["file"] == exclude_file:
            continue
        t = doc["terms"]
        shared = [w for w in target_terms if w in t]
        if not shared:
            continue
        score = sum(math.log(1 + N / df.get(w, 1)) * min(target_terms[w], 3) for w in shared)
        norm = score / denom
        top = sorted(shared, key=lambda w: -math.log(1 + N / df.get(w, 1)))[:6]
        scored.append((norm, doc["route"], doc["meta"].get("title") or doc["route"], top))
    scored.sort(reverse=True)
    return scored


def run_audit(repo, min_score, top):
    docs = load_docs(repo)
    N = max(len(docs), 1)
    df = {}
    for doc in docs:
        for w in doc["terms"]:
            df[w] = df.get(w, 0) + 1

    valid_routes = {"/", "/feed.xml", "/learning-to-sell/", "/learning-to-sell/tracker/"}
    for doc in docs:
        valid_routes.add(doc["route"])
        valid_routes.add(f"/{doc['day']}/")
        valid_routes.add(f"/{doc['slug']}/")

    outbound = {doc["route"]: set() for doc in docs}
    inbound = {doc["route"]: set() for doc in docs}
    broken = []

    for doc in docs:
        for link in extract_internal_links(doc["body"]):
            outbound[doc["route"]].add(link)
            if link in inbound:
                inbound[link].add(doc["route"])
            if not (link in valid_routes or link.startswith("/category/") or link.startswith("/learning-to-sell")):
                broken.append((doc["route"], link))

    no_out = [d["route"] for d in docs if not outbound[d["route"]]]
    no_in = [d["route"] for d in docs if not inbound[d["route"]]]
    orphans = [d["route"] for d in docs if not outbound[d["route"]] and not inbound[d["route"]]]

    suggestions = []
    for doc in reversed(docs):
        if outbound[doc["route"]]:
            continue
        earlier = [d for d in docs if d["day"] < doc["day"]]
        hits = score_against(doc["terms"], earlier, df, N)
        best = [h for h in hits if h[0] >= min_score]
        if best:
            suggestions.append((best[0][0], doc["route"], best[0][1], best[0][2], best[0][3]))
    suggestions.sort(reverse=True)

    print(f"Link audit: {len(docs)} posts")
    print(f"  0 outbound internal links: {len(no_out)}/{len(docs)}")
    print(f"  0 inbound post back-links: {len(no_in)}/{len(docs)}")
    print(f"  Fully unlinked (0 out & 0 in): {len(orphans)}/{len(docs)}")
    print(f"  Broken internal links: {len(broken)}")
    for src, dst in broken[:10]:
        print(f"    BROKEN {src} -> {dst}")
    if suggestions:
        print(f"\nTop {min(top, len(suggestions))} unlinked posts with strong earlier matches:")
        for score, src, dst, title, terms_list in suggestions[:top]:
            print(f"  {score:.2f}  {src} -> {dst}  ({title[:55]}) [{', '.join(terms_list[:4])}]")
    return 1 if broken else 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("draft", nargs="?")
    ap.add_argument("--repo", default=os.path.expanduser("~/projects/product-diary"))
    ap.add_argument("--extra", nargs="*", default=[])
    ap.add_argument("--min", type=float, default=0.08)
    ap.add_argument("--top", type=int, default=6)
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--audit", action="store_true")
    a = ap.parse_args()

    if a.audit:
        return run_audit(a.repo, max(a.min, 0.14), max(a.top, 15))
    if not a.draft:
        ap.error("draft path is required unless --audit is specified")

    dmeta, dbody = parse(a.draft)
    dterms = terms(dmeta.get("title", "") + " " + dmeta.get("summary", "") + " " + dbody)
    docs = load_docs(a.repo, a.extra)
    df = {}
    for doc in docs:
        for w in doc["terms"]:
            df[w] = df.get(w, 0) + 1
    N = max(len(docs), 1)
    linked = set(re.findall(r"\]\((/[^)\s]+)\)", dbody))
    scored = score_against(dterms, docs, df, N, exclude_file=os.path.abspath(a.draft))
    hits = [s for s in scored if s[0] >= a.min][:a.top]
    if not hits:
        print("no related entries above the threshold")
        return 0
    print("Related entries (link the ones that genuinely help the reader; do not force it):")
    for norm, route, title, top in hits:
        mark = "already linked" if route in linked else "NOT linked"
        print(f"  {norm:.2f}  {route}  {title[:70]}  [{', '.join(top)}]  ({mark})\n        [{title[:60]}]({route})")
    if a.strict and not any(h[1] in linked for h in hits):
        print("STRICT: strong matches exist and the draft links to none of them")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
