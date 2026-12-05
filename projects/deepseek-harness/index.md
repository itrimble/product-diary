DeepSeek Harness wraps DeepSeek coding models behind a browser UI wired directly to project folders across my Macs ([remote access story](/deepseek-harness-remote-access/2026-11-30/)).

The service binds locally inside the LAN behind an authenticated reverse proxy, using redacted logs, multi-Mac browser checks and a separate NAS mirror so credentials don't touch public endpoints.

The model picker now names which of my two lab computers is serving each loaded model, and refreshes without restarting running work ([placement labels](/deepseek-harness-strix-placement/2026-12-03/)). Its model list now builds itself from the lab's live catalogs ([discovery](/deepseek-harness/2026-12-04/)).
