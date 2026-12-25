# G1 hand-motion review

The accepted medial camera direction is retained. Review covers the seven left
hand controls shown by the viewer; the table still reports 7×2 for both hands.
BSP and Ψ₀ share these joints and use the same inspection view.

## Geometry and visibility

- Loaded the displayed G1 meshes, visual transforms, link hierarchy and neutral
  joint transforms. Applied the viewer's axis rotations to the matching links.
- FCL triangle-mesh queries sampled 101 angles over each LH1–LH7 excursion
  (707 configurations). No new nonadjacent link intersection appeared relative
  to the neutral pose; no thumb–index, thumb–middle or index–middle intersection
  was detected. Directly adjoining joint housings were excluded from this test.
- A pre-existing overlap between `left_hand_palm_link` and
  `left_hand_thumb_1_link` is present at neutral and throughout these sweeps.
  Contact points cluster near the thumb joint housing (within approximately
  13 mm of its origin). This is recorded as an original assembly-mesh overlap,
  not asserted to be a globally collision-free model. No source geometry was
  moved, trimmed or reconstructed to hide this finding.
- Captured neutral and extreme poses of every hand control in BSP and Ψ₀.
  Camera rays to samples on each selected finger's moving links found no
  occlusion by the opposite hand or by other fingers at these checked poses;
  the palm and parent joint housings naturally mask some root surfaces.
- Chinese 390 px view at 1.4 text scale: labels remain within the figure and
  do not overlap each other. Desktop English and both interface modes checked.
  These checks concern the viewer's one-joint-at-a-time demonstrations, not
  arbitrary combinations, contact physics or the hardware's full limits.

## Changes

- Removed the empty first half-cycle for one-sided negative joint excursions
  (LH4–LH7). They now bend and return over a single smooth cycle, like LH3.
  Axes, extrema, action counts and camera direction remain unchanged.
- Orange identifies the selected joint; cyan identifies its downstream finger
  links. Both language versions now explain this consistently in BSP and Ψ₀.
  The moving finger is easier to follow when its motor is partly inside the palm.
