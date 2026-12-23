# VIDEOS project rules

## Kaggle jobs (MANDATORY)

Heavy image/video/TTS rendering runs on Kaggle GPU. Keys are in `.secrets/kaggle_keys.json` (git-ignored; never print them in full or send them anywhere except Kaggle). Authenticate with `KAGGLE_API_TOKEN=<key>`.

**Every time a job is pushed to Kaggle, you MUST follow this rule:**

1. After `kaggle kernels push`, check `kaggle kernels status <owner>/<slug>` within seconds (about 8s max), never wait a minute.
2. If the status is `QUEUED`, it will not start. Do not wait. Cancel it right away with `kaggle kernels delete <owner>/<slug> -y` (the CLI has no separate cancel command), then push it again.
3. Repeat until the status is `RUNNING`. Only then wait for completion (`COMPLETE`) and download the output with `kaggle kernels output`.
4. Run only one retry loop at a time. Parallel loops hit the "Maximum batch GPU session count of 2" error. Stop old loops before starting a new one.
5. Use ONE key per job (default: key 1; the user may ask for another with `KEY_IDX=1`, key 2 = minhaydoi). Do NOT rotate between keys on your own when a job queues; just delete and re-push on the same key.

Ready-made script: `studio/tools/kaggle_run.sh` (usage: `bash studio/tools/kaggle_run.sh ep06_hbt40`) (push, check, delete and re-push while QUEUED, then wait for COMPLETE).

## Video studio

**Before making any video, read `docs/VIDEO_PLAYBOOK.md` (how we do voice, characters, scenes, render, thumbnails). After every video, update its Journal (section 9) and improve the sections that changed, so each video is better than the last.**

- Layout (see README.md): shared code in `studio/` (`engine/`, `characters/`, `tools/`), per-battle data in `episodes/<ep>/` (script, sources, beats, `plan.js`, `voice/` Kaggle job), generated files only in `build/<ep>/` and `output/<ep>/`. Run every command from the repo root. Pipeline: Kaggle voice -> `timeline_ep.py` -> `render_ep.mjs` (2D SVG motion graphics, parallel frame render via headless Chrome) -> ffmpeg mux -> `attach_hist.py` (intro/outro). Final videos go to `output/<ep>/`.
- This branch is only for the channel Một Phút Sử Việt. The channel SAU ĐỒNG TIỀN lives on branch `master`; keep its code, episodes and branding out of this branch.
- Characters are code-drawn SVG (`studio/characters/`), not AI images, and must fit each video's story. Review stills before full renders.

## Branch `histories` — Vietnamese history reels (MANDATORY)

**Direction change (12/2026): the battle series is closed (ep01–25). New episodes are the series "Những con người làm nên lịch sử Việt Nam" (historical figures), ids `fig01_...`. Roadmap and rules: section 5 of `docs/HISTORIES_RULES.md`. All rules below (length, fact-checking, branding, ledger) still apply, with "battle" read as "figure".**

Channel **Một Phút Sử Việt**: one battle = one complete 9:16 reel, total (intro + body + outro) between about 2:15 and 3:00 (never too short, never over 3 minutes; if the battle has more content, split it into numbered parts, each 2:30–2:55), no shorts. **Before making or proposing any battle video, read `docs/HISTORIES_RULES.md`**: it has the step-by-step workflow, the fixed channel branding (intro/outro already built, reuse via `studio/tools/attach_hist.py`), and the **ledger of battles already made** — never redo a battle listed there unless the user explicitly asks. Historical dates/names must ALWAYS be correct: fact-check every date, name and event (even in scripts the user supplies) against reputable sources (primary chronicles, scholarly works, Wikipedia with citations, state/academic outlets; no unsourced blogs/videos), cross-check at least two independent sources, read the actual page rather than a summary, drop or hedge ("tương truyền") anything single-sourced or disputed, record sources/corrections in the playbook journal, and never use anachronistic names. Do not say the channel name inside the video body (intro/outro do). After every battle, update the ledger in `docs/HISTORIES_RULES.md` and the Journal in `docs/VIDEO_PLAYBOOK.md`. Commit/push only when the user asks.

### Loạt nhân vật: quy tắc hình ảnh (MANDATORY)
**Trước khi làm hình cho bất kỳ tập `fig*`, đọc `docs/FIGURE_DESIGN_RULES.md`; sau mỗi vòng sửa ghi điểm vào `docs/FIGURE_REVIEW_LOG.md`.** Tóm tắt:
- Thoại chỉ là giọng dẫn; hình là cảnh minh họa đúng nội dung từng câu (nhiều nhân vật, có hành động, đạo cụ), nhân vật KHÔNG nhép miệng, không dùng cảnh một nhân vật to đứng đọc thoại. Dùng cảnh `story` (`studio/engine/story.js`), nhân vật chân y ≤ ~1560 để chừa phụ đề (`BRAND.capTop` ≈ 1640).
- Cổng duyệt 9/10: mọi hạng mục (nhân vật, bối cảnh, minh họa đúng lời dẫn, chuyển động) phải ≥ 9, dưới 9 là KHÔNG ĐẠT. Phải xem ảnh thật ở 3 mức (toàn khung, crop 100%, khung video thật) trước khi chấm, báo điểm thật cho người dùng; điểm của người dùng là quyết định cuối.
- Trước khi render đầy đủ: xem ảnh tĩnh mọi cảnh và thử 1 khung; render nặng chỉ chạy khi người dùng báo máy rảnh.
