# Smoke Detector Restaurant Review

[![make.fun bounty](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f)
[![rank](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f/aangerk/smoke-detector-review-20261228/rank.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f)
[![reward](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f/aangerk/smoke-detector-review-20261228/reward.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f)

A one-line restaurant review of a burnt dinner, written by the kitchen smoke detector that watched it happen — a three-timestamp countdown (7:42 / 7:44 / 7:46) from cremated garlic bread to the tea-towel fan and the takeout call. Entry: "★☆☆☆☆ 7:42 garlic bread cremated, 7:44 chicken smoking, 7:46 chef fans me with a tea towel like I'm the problem — then dials takeout. Would not evacuate again."

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Writes a single line (≤180 characters) to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), deterministically.
