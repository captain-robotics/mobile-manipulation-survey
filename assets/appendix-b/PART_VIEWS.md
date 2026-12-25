# Part close-ups

R1 retains its part-specific views. RT-1, Mobile ALOHA and G1 now use the same
480 ms, interruptible transition pattern through `appendix-b-part-view.js`.

- RT-1: arm / end-effector chain, gripper, base. The discrete mode selector uses
  the complete robot because it does not identify a separate physical joint.
- Mobile ALOHA: the robot's left arm or gripper (bilateral counts remain ×2), and
  the differential base. The other arm remains visible as context when in frame.
- G1 BSP: left arm, left hand, waist pivots, legs. All controls stay overlaid
  in the figure; a reserved label column avoids covering the selected body part.
- G1 Ψ₀: posture views retain the torso, waist and legs; navigation views retain
  the waist, pelvis, feet and ground context. Switching BSP / Ψ₀ preserves the
  camera, including interrupting an unfinished camera transition in place.
- Individual control clicks retain the close-up. Manual rotation / zoom cancels
  camera interpolation. Reset cancels both motion and camera interpolation and
  restores the original whole-robot pose and view. Reduced-motion uses instant
  framing. Model geometry, action dimensions and joint excursions are unchanged.

Validation: desktop EN and 390 px ZH screenshots for all three robots, all part
selectors, G1 body-command groups and whole-robot resets; browser exception and
console warning collection; syntax / whitespace checks. New help text is bilingual.

G1 hand refinement: view from the medial/body-center side toward the left hand,
with a closer, wider perspective to avoid the opposite palm occluding the thumb.
Yaw 0.55 rad, elevation 0.12 rad, vertical FOV 70°. Framing distance is fitted to
hand geometry with a lower 0.18 m floor; other parts retain 35° FOV. Perspective
width and orbit state interpolate together. Whole-robot reset restores 35°.
LH1/LH2/LH3 sweeps checked in BSP and Ψ₀, desktop EN and narrow-screen ZH.
