# Notes: naive frame ordering

## Comparing two frames

- Filenames are random, so I used the image pixels to guess the order.
- I decoded the PNGs with `pngjs` and compared pixels at matching positions.
- I summed the absolute differences in red, green, and blue, skipping alpha.
- I divided by `width * height * 3` to get the mean difference per channel.
- The first two example frames scored about `46.322`; a frame compared with itself scored `0`.

## Building the sequence

- I worked it out on `examples/digits`, five frames that show the digits 1 to 5.
- First I ranked every digit by its distance from digit 1. That put 4 before 3.
- After picking 2, I compared the remaining digits with 2 instead. This time 3 was closest.
- I used that as the rule: append the closest unused frame and make it the new base.
- I excluded the starting frame and removed each winner so every filename appeared once.
- Starting from 1 gave `1 → 2 → 3 → 4 → 5` on the example.
- Since the first filename need not be the first frame, I tried every frame as the start.
- I scored each greedy sequence by summing its adjacent-pair differences and kept the lowest total.

## Limits so far

- The digits scored the same forward and backward: reversing a pair doesn't change its distance.
- A greedy pick can't be undone. The winner is the best sequence I tried, not necessarily the best possible one.
- Trying every start repeats PNG decoding and pair comparisons. I left those unoptimized for this baseline.
- Each comparison decodes both PNGs again, so the work grows with about N³ decodes. `run-circles` (32 frames) takes about 12.6 s, so long or large clips will time out.
- `stool-walk` has 4 frames that are pixel-identical to other frames. Pixels can't tell those frames apart, so a filename-based check can fail even when the video looks right.

## Results on my test clips

- `short-clips` comes out in the right order.
- `stool-walk`, `run-straight` and `run-circles` come out with only some neighbouring pairs right.
- I have not run the numbered clips (`001_…` to `036_…`) yet. `034` has 512 frames and will be too slow until the decoding is fixed.

## Tests

- `test/clips.test.js` makes one test for every `examples/<clip>.expected.txt` answer key.
- Each test runs the built `frame-order` image on `examples/<clip>` with no network, the same way the grader does.
- It first checks that every frame appears exactly once.
- It then checks the order. A fully reversed order also passes, because pixels alone can't show which way time runs.
- When the order is wrong, the failure message says how many neighbouring pairs the solver still got right.
- `npm test` builds the image and runs every clip test.
- To test one clip, run `node --test --test-name-pattern="^<clip>$" "test/*.test.js"` after `npm run build-image`. The pattern must come before the file glob, or Node ignores it.

## Watching the result as a video

- Reading a list of filenames doesn't show where the order goes wrong, so I render the order to an MP4 and watch it.
- `scripts/to-mp4.sh <clip> [name] [fps]` reads frame names from stdin, one per line, and joins those frames with `ffmpeg` into `out/<name>.mp4` (12 fps by default).
- It takes either the solver output or an answer key, so I can render both and compare them side by side:
  - `./scripts/to-mp4.sh stool-walk < examples/stool-walk.expected.txt` gives `out/stool-walk.mp4`.
  - `npm run run-image -- stool-walk` gives `out/stool-walk-solver.mp4`.
- `scripts/run-image.sh [clip]` (`npm run run-image -- <clip>`, default `short-clips`) builds the image, runs the solver on the clip, prints the order, renders the MP4, then runs that clip's test.

