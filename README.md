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
Compiled + tested with gno v1.8.1: `gno test` PASS, `gno lint` clean.
Deployer (testnet-only): `g1mvlse57r456s2zjm7gdr79zl7mmsmy8mlkucl7`
Realm path: `gno.land/r/g1mvlse57r456s2zjm7gdr79zl7mmsmy8mlkucl7/senjatide`
Live deployment (Onyx testnet, deployed 17 Dec 2026, height 1924857, tx ol/MkS04t39nNIfVnkomCWm8MvPGST3R48zEeE+ue50=): https://onyx.testnets.gno.land/r/g1mvlse57r456s2zjm7gdr79zl7mmsmy8mlkucl7/senjatide
Demo video: `demo.mp4` (49s).

## Hackathon
Gnome Tavern (Gno.land) on DoraHacks — $40,000 GNOT pool
(upfront $10,000: $2,000 / $1,000 / 14×$500; retention conditional).
Deadline **18 Dec 2026 01:00 UTC (08:00 WIB)**. Free entry.
MIT license.
