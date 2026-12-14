# Senja Tide Gauge — Gnome Tavern Hackathon entry

Community flood-height gauge on Gno.land: neighbours report water height
(cm) at a named station; the realm publishes the **median** and rejects
reports more than 30 cm from it, so one bad/malicious report cannot
trigger a false alarm. Alert levels: AMAN <20, WASPADA <50, SIAGA <100,
AWAS ≥100 cm. One report per reporter per station (updates replace).
No coins held or moved — public-safety information only.

## Why original
Checked 14 Dec 2026: existing Gnome Tavern realms are bounty/quest
boards, escrow, arisan/ROSCA, polls, dice, gift circles, price oracles.
No flood/tide gauge realm found on Onyx testnet.

## Run the logic demo (Node ≥18, zero dependencies)
```bash
node --test        # 6/6 tests
node -e "import('./tide.mjs').then(m=>{const g=new m.TideGauge();g.report('Kali Senja',42,'a');g.report('Kali Senja',44,'b');g.report('Kali Senja',400,'c');console.log(g.status('Kali Senja'))})"
# { value: 43, level: 'WASPADA', used: 2, rejected: 1 }
```

## Gno realm
`realm/senjatide.gno` mirrors the same logic (Submit / Status / Render).
Honest status: **not yet compiled/deployed** — this VM has no Gno
toolchain. Deploy steps: install gno v1.8.0, `gno test`, claim testnet
GNOT at faucet.gno.land (hCaptcha, human step), `gnokey maketx addpkg`
to Onyx (`onyx-1`), then submit the live link on DoraHacks.

## Hackathon
Gnome Tavern (Gno.land) on DoraHacks — $40,000 GNOT pool
(upfront $10,000: $2,000 / $1,000 / 14×$500; retention conditional).
Deadline **18 Dec 2026 01:00 UTC (08:00 WIB)**. Free entry.
MIT license.
