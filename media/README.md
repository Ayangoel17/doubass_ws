# Media

These are wired up in `src/data/memories.ts`. Swap any file for a better one
using the same name and nothing else needs to change.

| File               | Type  | Used by                                   |
| ------------------ | ----- | ----------------------------------------- |
| `lab-candid.jpg`   | photo | Memory Wall — "Peak Engineering."         |
| `campus-walk.mp4`  | video | Memory Wall — walking out of class        |
| `campus-walk.jpg`  | photo | poster frame for the above                |
| `formula-e.mp4`    | video | Memory Wall — the on-camera interview     |
| `formula-e.jpg`    | photo | poster frame for the above                |
| `polaroid-two.jpg` | photo | Memory Wall **and** the P.S. page         |
| `beyonce.jpg`      | photo | Memory Wall — the face-morph app verdict  |
| `salute.jpg`       | photo | Memory Wall — the standard greeting       |
| `dominos.jpg`      | photo | Memory Wall — mask down, garlic bread     |
| `ice-cream.jpg`    | photo | Memory Wall — free ice cream on campus    |
| `smirk.jpg`        | photo | Memory Wall — the close-up smug face      |
| `mirror-fit.jpg`   | photo | Memory Wall — mirror selfie, flared jeans |
| `music.mp3`        | audio | optional background music (not added yet) |

Every Memory Wall file is also in the Emergency Button's random pool.

## Adding more

Drop the file here, then copy the commented template at the bottom of
`MEMORIES` in `src/data/memories.ts`. Missing files render a designed
placeholder instead of breaking.

- Portrait-ish crops (4:5) look best in the polaroids.
- `salute.jpg` and `beyonce.jpg` were cropped to remove phone UI:
  `ffmpeg -i in.jpeg -vf crop=W:H:X:Y -q:v 3 out.jpg`
- Videos re-encoded to 850px tall, CRF 28:
  `ffmpeg -i in.mp4 -vf scale=-2:850 -crf 28 -movflags +faststart out.mp4`
- Poster frames: `ffmpeg -ss 2 -i out.mp4 -frames:v 1 out.jpg`
- No `music.mp3`? The toggle plays a quiet generated ambient pad instead.

## Not included

The Aadhaar card screenshot was left out on purpose — it shows a full Aadhaar
number, VID, DOB and home address. Nothing with government ID on it should sit
on a URL that can be forwarded.
