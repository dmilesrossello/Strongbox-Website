# Strongbox Website

GitHub is the shared source for website development. ChatGPT Sites hosts the private preview. Follow the [shared agent guide](https://github.com/dmilesrossello/Strongbox-Agents/blob/main/AGENTS.md) for branch ownership, reviews, and handoffs.

## First work split

| Owner | Work | Branch |
| --- | --- | --- |
| Codex | Build the responsive Spanish and English landing page and manage the Sites preview. Own the application and hosting files. | `codex/site-foundation` |
| Claude | Prepare the Spanish and English visitor copy and flag missing timetable, contact, and photo details. Keep changes in `docs/content.md`. | `claude/launch-content` |

Open separate PRs against `main`. In each PR, record what changed, what was verified, and what the other assistant should do next. Codex will integrate the reviewed copy into the landing page and record the GitHub revision used for the Sites deployment.

## Launch brief

Build a bilingual landing page for SB Hybrid Performance in Mallorca. Keep **BUILD DIFFERENT** in both languages. Introduce strength and endurance training, and give new visitors a clear route to the timetable and first-visit contact when those details are confirmed. Confirm the public name, logo, photography permissions, and live links before public launch. Store private brand materials outside this public repository.
