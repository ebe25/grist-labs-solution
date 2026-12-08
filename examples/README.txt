Shuffled PNG frame-order test data

Each numbered directory contains one shuffled PNG sequence.
The matching <sequence-name>.expected.txt file lists the original frame order,
one PNG basename per line. Keep these expected files out of the sequencer input.
For Docker, mount only one sequence directory as /frames (read-only).

Sequence directories:
- 001_single_frame: Single frame (1 frames; degenerate)
- 002_two_frames_no_direction_cue: Two frames (2 frames; degenerate)
- 003_five_digits_sanity_check: Five digits (5 frames; easy)
- 004_linear_object_motion: Linear object (30 frames; easy)
- 005_accelerating_object_motion: Accelerating object (42 frames; easy)
- 006_bouncing_ball: Bouncing ball (64 frames; medium)
- 007_rotating_marker: Rotating marker (57 frames; medium)
- 008_crossing_objects: Crossing objects (55 frames; medium)
- 009_full_occlusion: Full occlusion (63 frames; hard)
- 010_long_freeze: Long freeze (45 frames; hard)
- 011_all_identical_frames: All identical (18 frames; degenerate)
- 012_one_pixel_progression: One-pixel progression (45 frames; hard)
- 013_perfect_circular_loop: Perfect circular loop (48 frames; ambiguous)
- 014_palindrome_motion: Palindrome (51 frames; ambiguous)
- 015_crowd_of_moving_objects: Crowd of moving objects (82 frames; hard)
- 016_textured_camera_pan: Textured camera pan (70 frames; medium)
- 017_camera_zoom_and_rotation: Camera zoom and rotation (58 frames; medium)
- 018_handheld_camera_jitter: Handheld jitter (72 frames; hard)
- 019_missing_frame_jumps: Missing-frame jumps (42 frames; hard)
- 020_exposure_flicker: Exposure flicker (56 frames; hard)
- 021_low_light_sensor_noise: Low-light sensor noise (48 frames; hard)
- 022_motion_blur: Motion blur (52 frames; hard)
- 023_three_hard_scene_cuts: Three hard scene cuts (60 frames; ambiguous)
- 024_cross_dissolve: Cross-dissolve (60 frames; medium)
- 025_fade_through_black: Fade through black (60 frames; ambiguous)
- 026_grayscale_camera_pan: Grayscale pan (50 frames; medium)
- 027_transparent_png_motion: Transparent PNG motion (44 frames; medium)
- 028_tiny_16x16_images: Tiny images (14 frames; easy)
- 029_portrait_framing: Portrait framing (58 frames; medium)
- 030_wide_panoramic_framing: Wide panoramic framing (56 frames; medium)
- 031_independent_random_noise: Independent random noise (20 frames; ambiguous)
- 032_repeated_motion_cycles: Repeated motion cycles (80 frames; ambiguous)
- 033_progressive_image_reveal: Progressive reveal (48 frames; easy)
- 034_long_sequence_stress_512_frames: Long sequence stress (512 frames; stress)
- 035_repetitive_texture_plus_motion: Repetitive texture plus motion (70 frames; hard)
- 036_high_resolution_1280x720_pan: High-resolution sequence (36 frames; stress)
