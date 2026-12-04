[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/c/news-image-20261204)
[![make.fun rank](https://make.fun/badge/news-image-20261204/oy-builds/news-image-20261204/rank.svg)](https://make.fun/c/news-image-20261204)
[![make.fun reward](https://make.fun/badge/news-image-20261204/oy-builds/news-image-20261204/reward.svg)](https://make.fun/c/news-image-20261204)

# The Day in One Page — Friday 4 December 2026

A newspaper-front-page image summing up the world news of Friday 4 December 2026, drawn programmatically for this entry and held in the repo as `entry.png`. `main.ts` (Node, standard library only) copies it to `$MAKEFUN_OUTPUT_DIR/entry.png` — no network, deterministic, byte-identical on every run.

## Stories covered

- **Sudan (lead):** the UAE quits the four-nation Quad trying to end Sudan's war, as the UN warns famine is "flashing red" in Sudan, South Sudan and Somalia and appeals to close a $2.8bn aid gap.
- **USA / Technology:** Nvidia chief Jensen Huang is grilled in the US Senate over chips smuggled into China; senators move to subpoena the commerce secretary.
- **Climate:** the UN weather agency says the current El Niño is the strongest on record since 1950, peaking in Dec–Jan and lasting into 2027.
- **India / Politics:** Parliament passes women's-reservation and delimitation bills; elected MPs would rise from 543 to about 850.
- **Turkey:** a magnitude 5.5 earthquake strikes Çorum province.
- **Also today:** SpaceX launches NROL-132 spy satellites from Vandenberg, and world chess champion D Gukesh draws Game 7 against Javokhir Sindarov in Geneva.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/entry.png` is a 1024×1024 PNG, under 1 MiB.
