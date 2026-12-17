# DoraHacks submit pack — Senja Tide Gauge (Gnome Tavern)
Deadline: 18 Dec 2026 01:00 UTC / 08:00 WIB. Page: https://dorahacks.io/hackathon/gnome-tavern
Prize: $40,000 GNOT pool; upfront $10,000 (1st $2,000, 2nd $1,000, 14x Builder $500);
retention up to $30,000 conditional (mainnet live, users/tx/updates over 3-6 months).
Free entry, testnet only. Winners KYC before payout (~21 Dec announce, 23-24 Dec payout).
Judging: Technical 40%, User appeal 20%, Creativity 20%, Docs+demo 20%.
Requirements: live testnet deployment link + public repo + README + demo video.

## Fields to paste
- Project name: Senja Tide Gauge
- Tagline: Community flood-height gauge on Gno.land — median-filtered reports, outliers rejected, no false alarms.
- Repo: https://github.com/queenking69/senja-tide-gauge
- Live deployment: <FILL after deploy: https://onyx.testnets.gno.land/r/g1mvlse57r456s2zjm7gdr79zl7mmsmy8mlkucl7/senjatide>
- Demo video: demo.mp4 in repo root (49s) — upload to YouTube/DoraHacks as required.
- Description: Neighbours report water height (cm) at a named station; the realm
  publishes the median and rejects reports >30 cm from it, so one bad or
  malicious report cannot trigger a false alarm. Alert levels AMAN/WASPADA/
  SIAGA/AWAS. One report per reporter per station, updates replace. No coins
  held or moved — public-safety information only. Node logic demo 6/6 tests;
  Gno realm mirrors the same logic (Submit/Status/Render).
- Tags: gno, realm, public-safety, flood, community

## Remaining human steps (tuan, in order)
1. Faucet: open https://faucet.gno.land, paste g1mvlse57r456s2zjm7gdr79zl7mmsmy8mlkucl7,
   select Onyx/current testnet, solve hCaptcha, submit. ~1 minute.
2. Tell Muse "faucet Gnome done" -> Muse deploys realm + smoke-tests + fills live link.
3. DoraHacks: login with email at dorahacks.io, open Gnome Tavern, Submit BUIDL,
   paste fields above, upload demo.mp4. (Or authorize Muse browser session after login.)
