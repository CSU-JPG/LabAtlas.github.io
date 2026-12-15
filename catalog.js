window.LAB_TASKS = [
  {
    "id": "barton_pendulum",
    "title": "Barton's pendulum and resonance",
    "discipline": "Mechanics & Waves",
    "robot": "dual-dexterous",
    "robotModel": "Tianji Marvin Pro + Sharpa Wave",
    "objective": "The blue driving weight and the cyan-marked paper cone both hang on 337 mm cords. The orange-marked cone hangs on a 73 mm cord. The seven paper-cone pendulums share the driver's horizontal suspension cord. Both observation markers start in their pickup slots. Two Marvin Pro arms with Sharpa Wave hands are available.",
    "steps": [
      "Move the cyan SAME marker to the observation slot below the same-length pendulum. Insert the tongue and release the marker when the slot carries it. Check that it stands on its own.",
      "Seat the orange SHORT marker in the observation slot below the short pendulum. Confirm that it stands on its own after release and that both markers are in place.",
      "Move clear of the rack. Wait until the shared cord and all the pendulums have stayed still for 2.5 consecutive simulated seconds. Throughout that interval, each weight must move horizontally at less than 3 mm/s, hang less than 0.006 rad (about 0.34°) from vertical, and stay within 4 mm vertically of its height at the start of the interval. Keep robot contact loads on the driver and the rest of the rack each below 0.10 N. Then take hold of the driver.",
      "Take a steady hold of the blue driving weight so you can move it along its swing arc.",
      "Move the blue weight along its arc to about the red 11° starting mark. Slow it down there before release.",
      "Release the blue weight gently near the mark and check that it starts swinging freely.",
      "Move both hands out of the swing area before the observation window starts. Keep clear of the rack and pendulums.",
      "Observe both marked cones from 3.0 to 13.5 simulated seconds after release. Over that same window, estimate each cone's lateral and angular half peak-to-peak amplitudes, then report the comparison. If a hand touches the apparatus or interrupts the observation, return to the settled start and make a new release."
    ],
    "assetIds": [
      "lab_034",
      "064_barton_pendulum_ucsb"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/001_bartons_pendulum_and_resonance/overview.mp4"),
    "demoPoster": atlasMedia("tasks/001_bartons_pendulum_and_resonance/overview.jpg"),
    "durationSeconds": 43.12,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/001_bartons_pendulum_and_resonance/four_views.mp4"),
        "poster": atlasMedia("tasks/001_bartons_pendulum_and_resonance/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "002_barton_pendulum",
      "title": "Compare the oscillations of a Barton's pendulum",
      "html": "<p>The blue driving weight and the cyan-marked paper cone both hang on 337 mm cords. The orange-marked cone hangs on a 73 mm cord. The seven paper-cone pendulums share the driver's horizontal suspension cord. Both observation markers start in their pickup slots. Two Marvin Pro arms with Sharpa Wave hands are available.</p>\n<ol>\n<li>Move the cyan SAME marker to the observation slot below the same-length pendulum. Insert the tongue and release the marker when the slot carries it. Check that it stands on its own.</li>\n<li>Seat the orange SHORT marker in the observation slot below the short pendulum. Confirm that it stands on its own after release and that both markers are in place.</li>\n<li>Move clear of the rack. Wait until the shared cord and all the pendulums have stayed still for 2.5 consecutive simulated seconds. Throughout that interval, each weight must move horizontally at less than 3 mm/s, hang less than 0.006 rad (about 0.34°) from vertical, and stay within 4 mm vertically of its height at the start of the interval. Keep robot contact loads on the driver and the rest of the rack each below 0.10 N. Then take hold of the driver.</li>\n<li>Take a steady hold of the blue driving weight so you can move it along its swing arc.</li>\n<li>Move the blue weight along its arc to about the red 11° starting mark. Slow it down there before release.</li>\n<li>Release the blue weight gently near the mark and check that it starts swinging freely.</li>\n<li>Move both hands out of the swing area before the observation window starts. Keep clear of the rack and pendulums.</li>\n<li>Observe both marked cones from 3.0 to 13.5 simulated seconds after release. Over that same window, estimate each cone's lateral and angular half peak-to-peak amplitudes, then report the comparison. If a hand touches the apparatus or interrupts the observation, return to the settled start and make a new release.</li>\n</ol>\n<p>Save your step 8 report to <code>/workspace/amplitude_report.json</code> before ending the session. Submit one JSON object with four positive numeric measurements, <code>same_amplitude_mm</code>, <code>short_amplitude_mm</code>, <code>same_amplitude_deg</code> and <code>short_amplitude_deg</code>. Include <code>larger_lateral</code> and <code>larger_angular</code>, each set to <code>&quot;same&quot;</code>, <code>&quot;short&quot;</code> or <code>&quot;equal&quot;</code> to identify which cone has the larger amplitude for that quantity. Both conclusions must agree with your estimates and the observed experiment. The verifier compares your estimates with the simulator over the same release window. The inclusive absolute tolerances for SAME are 4.5 mm and 0.6°, and for SHORT are 1.3 mm and 1.3°. Both physical lateral amplitudes must exceed 1 mm.</p>\n"
    },
    "testPointCount": 8,
    "atlasId": "001"
  },
  {
    "id": "hookes_law",
    "title": "Hooke's law",
    "discipline": "Mechanics & Waves",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "The 50 g hanging tray is already attached to the spring. Use its unloaded pointer position as the reference. Add the three 50 g masses one at a time to compare the extra load with the increase in spring length.",
    "steps": [
      "Record the unloaded pointer position. Place one mass at the centre of the tray, release it and move the hands clear. Let the pointer settle and read it against the scale.",
      "Stack a second mass on the first and repeat the settled reading with 100 g added to the tray.",
      "Stack the third mass and record the settled reading with 150 g added. Report the extension relative to the unloaded tray for each added load.",
      "Unload the tray. Return the three masses to separate pockets in the storage box, release them and check that the pointer returns to the starting reading."
    ],
    "assetIds": [
      "lab_035",
      "016_dual_arm_lift_base_linak_lc3",
      "020_hookes_law_apparatus_200g_wire0p9mm",
      "022_mass_storage_box_3x50g",
      "021_stackable_mass_50g"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/002_hookes_law/overview.mp4"),
    "demoPoster": atlasMedia("tasks/002_hookes_law/overview.jpg"),
    "durationSeconds": 81.42,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/002_hookes_law/four_views.mp4"),
        "poster": atlasMedia("tasks/002_hookes_law/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "012_hookes_law",
      "title": "Hooke's law",
      "html": "<p>The 50 g hanging tray is already attached to the spring. Use its unloaded pointer position as the reference. Add the three 50 g masses one at a time to compare the extra load with the increase in spring length.</p>\n<ol>\n<li>Record the unloaded pointer position. Place one mass at the centre of the tray, release it and move the hands clear. Let the pointer settle and read it against the scale.</li>\n<li>Stack a second mass on the first and repeat the settled reading with 100 g added to the tray.</li>\n<li>Stack the third mass and record the settled reading with 150 g added. Report the extension relative to the unloaded tray for each added load.</li>\n<li>Unload the tray. Return the three masses to separate pockets in the storage box, release them and check that the pointer returns to the starting reading.</li>\n</ol>\n"
    },
    "testPointCount": 4,
    "atlasId": "002"
  },
  {
    "id": "lever_balance",
    "title": "Lever balance",
    "discipline": "Mechanics & Waves",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "The lever starts level with a 20 cm hanger on the left and a 10 cm hanger on the right. Two masses are on the base, labeled 50 g and 100 g. Keep both hangers at their marked positions.",
    "steps": [
      "Support the lever as needed and lift the 50 g mass off the base.",
      "Hang the 50 g mass on the left 20 cm hanger and release it.",
      "Withdraw both hands. Let the lever move freely for two seconds and observe the tilt.",
      "Support the beam and bring it back to level before hanging the second mass.",
      "Lift the 100 g mass off the base.",
      "Hang the 100 g mass on the right 10 cm hanger and release it.",
      "Withdraw both hands and watch the free beam for three seconds. Describe how its position changes with the second mass and compare the two moments."
    ],
    "assetIds": [
      "lab_033",
      "016_dual_arm_lift_base_linak_lc3",
      "014_hooked_mass_100g",
      "014_hooked_mass_50g",
      "013_lever_balance_500mm"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/003_lever_balance/overview.mp4"),
    "demoPoster": atlasMedia("tasks/003_lever_balance/overview.jpg"),
    "durationSeconds": 75.04,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/003_lever_balance/four_views.mp4"),
        "poster": atlasMedia("tasks/003_lever_balance/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "016_lever_balance",
      "title": "Demonstrate lever balance with two hanging masses",
      "html": "<p>The lever starts level with a 20 cm hanger on the left and a 10 cm hanger on the right. Two masses are on the base, labeled 50 g and 100 g. Keep both hangers at their marked positions.</p>\n<ol>\n<li>Support the lever as needed and lift the 50 g mass off the base.</li>\n<li>Hang the 50 g mass on the left 20 cm hanger and release it.</li>\n<li>Withdraw both hands. Let the lever move freely for two seconds and observe the tilt.</li>\n<li>Support the beam and bring it back to level before hanging the second mass.</li>\n<li>Lift the 100 g mass off the base.</li>\n<li>Hang the 100 g mass on the right 10 cm hanger and release it.</li>\n<li>Withdraw both hands and watch the free beam for three seconds. Describe how its position changes with the second mass and compare the two moments.</li>\n</ol>\n"
    },
    "testPointCount": 7,
    "atlasId": "003"
  },
  {
    "id": "maxwell_wheel",
    "title": "Maxwell's wheel",
    "discipline": "Mechanics & Waves",
    "robot": "dual-dexterous",
    "robotModel": "Universal Robots UR5e + Shadow Dexterous Hand",
    "objective": "The wheel starts suspended on its retaining pin with two equally wound cords. Use the white mark on the rim to track rotation. Use the graduated scale and its two cursors to compare axle heights.",
    "steps": [
      "Move the upper cursor to the initial axle center.",
      "Move the lower cursor to the marked fully unwound position.",
      "Leave the scale, press the remote release from outside the wheel’s path, and hold the pin out until the wheel has risen and passed it again on the way down. Leave both scale cursors fixed while observing the wheel.",
      "Observe the first low point and note the direction of rotation as the axle changes direction. Keep the wheel free.",
      "Follow the first rebound until the wheel starts descending again. Compare the rebound height with the start. Record the three axle heights and describe what happened to the cords.",
      "Return the upper cursor to its starting position.",
      "Return the lower cursor to its starting position.",
      "Withdraw both hands with the cursors left in place."
    ],
    "assetIds": [
      "lab_033",
      "016_dual_arm_lift_base_linak_lc3",
      "055_maxwell_wheel_phywe_02425"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/004_maxwells_wheel/overview.mp4"),
    "demoPoster": atlasMedia("tasks/004_maxwells_wheel/overview.jpg"),
    "durationSeconds": 36.29,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/004_maxwells_wheel/four_views.mp4"),
        "poster": atlasMedia("tasks/004_maxwells_wheel/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "018_maxwell_wheel",
      "title": "Observe the first rebound of a Maxwell wheel",
      "html": "<p>The wheel starts suspended on its retaining pin with two equally wound cords. Use the white mark on the rim to track rotation. Use the graduated scale and its two cursors to compare axle heights.</p>\n<ol>\n<li>Move the upper cursor to the initial axle center.</li>\n<li>Move the lower cursor to the marked fully unwound position.</li>\n<li>Leave the scale, press the remote release from outside the wheel’s path, and hold the pin out until the wheel has risen and passed it again on the way down. Leave both scale cursors fixed while observing the wheel.</li>\n<li>Observe the first low point and note the direction of rotation as the axle changes direction. Keep the wheel free.</li>\n<li>Follow the first rebound until the wheel starts descending again. Compare the rebound height with the start. Record the three axle heights and describe what happened to the cords.</li>\n<li>Return the upper cursor to its starting position.</li>\n<li>Return the lower cursor to its starting position.</li>\n<li>Withdraw both hands with the cursors left in place.</li>\n</ol>\n"
    },
    "testPointCount": 8,
    "atlasId": "004"
  },
  {
    "id": "pendulum_length_period",
    "title": "Pendulum length and period",
    "discipline": "Mechanics & Waves",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "Compare ten swings of the same pendulum at a length of 300 mm and at 500 mm. Use the same release angle for both measurements. The reel changes the length from the pivot to the center of the bob.",
    "steps": [
      "Grasp the bob at the starting length and hold it still at 30 degrees.",
      "Release the bob from rest and clear the swing.",
      "Time ten free swings using eleven centre-line crossings in the same direction. Record the period for 300 mm.",
      "Catch the bob and bring it back to rest.",
      "Support the bob as you turn the reel and lengthen the pendulum to 500 mm.",
      "Release the reel and give the new length time to settle before drawing the bob to 30 degrees.",
      "Hold the 500 mm pendulum motionless at 30 degrees.",
      "Release the bob from rest and clear the swing.",
      "Time ten free swings with the same crossing method. Record the two lengths and periods and describe their relationship."
    ],
    "assetIds": [
      "lab_034",
      "015_adjustable_pendulum_jeulin_300_500mm",
      "016_dual_arm_lift_base_linak_lc3"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/005_pendulum_length_and_period/overview.mp4"),
    "demoPoster": atlasMedia("tasks/005_pendulum_length_and_period/overview.jpg"),
    "durationSeconds": 82.88,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/005_pendulum_length_and_period/four_views.mp4"),
        "poster": atlasMedia("tasks/005_pendulum_length_and_period/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "020_pendulum_length_period",
      "title": "Measure the period of a pendulum at two lengths",
      "html": "<p>Compare ten swings of the same pendulum at a length of 300 mm and at 500 mm. Use the same release angle for both measurements. The reel changes the length from the pivot to the center of the bob.</p>\n<ol>\n<li>Grasp the bob at the starting length and hold it still at 30 degrees.</li>\n<li>Release the bob from rest and clear the swing.</li>\n<li>Time ten free swings using eleven centre-line crossings in the same direction. Record the period for 300 mm.</li>\n<li>Catch the bob and bring it back to rest.</li>\n<li>Support the bob as you turn the reel and lengthen the pendulum to 500 mm.</li>\n<li>Release the reel and give the new length time to settle before drawing the bob to 30 degrees.</li>\n<li>Hold the 500 mm pendulum motionless at 30 degrees.</li>\n<li>Release the bob from rest and clear the swing.</li>\n<li>Time ten free swings with the same crossing method. Record the two lengths and periods and describe their relationship.</li>\n</ol>\n"
    },
    "testPointCount": 9,
    "atlasId": "005"
  },
  {
    "id": "ramp_car_distance",
    "title": "Cart travel distance from a ramp",
    "discipline": "Mechanics & Waves",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "The cart starts beside the ramp. The support is already locked at 5 cm. Leave it locked until the first run is complete. The gate holds the cart at a repeatable start position. Measure from the entry to the flat track to the front of the stopped cart. Use either arm.",
    "steps": [
      "Place the cart behind the seated gate at 5 cm, release the cart and let it rest for two seconds.",
      "Lift the gate straight up by 5 cm without pushing the cart. Move both hands clear of the ramp and track, wait for the cart to stop and record the stopping distance.",
      "Pull the locking pin clear, move the support to the 10 cm setting and seat the pin again.",
      "Place the cart behind the seated gate at 10 cm, release the cart and let it rest for two seconds.",
      "Lift the gate straight up by 5 cm without pushing the cart. Move both hands clear of the ramp and track, wait for the cart to stop and record the stopping distance.",
      "Pull the locking pin clear, move the support to the 15 cm setting and seat the pin again.",
      "Place the cart behind the seated gate at 15 cm, release the cart and let it rest for two seconds.",
      "Lift the gate straight up by 5 cm without pushing the cart. Move both hands clear of the ramp and track and wait for the cart to stop. Record the distance, leave the cart there and compare the three distances."
    ],
    "assetIds": [
      "lab_033",
      "018_adjustable_ramp_600mm",
      "016_dual_arm_lift_base_linak_lc3",
      "019_horizontal_track_3m",
      "017_passive_cart_200g"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/006_cart_travel_distance_from_a_ramp/overview.mp4"),
    "demoPoster": atlasMedia("tasks/006_cart_travel_distance_from_a_ramp/overview.jpg"),
    "durationSeconds": 220.38,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/006_cart_travel_distance_from_a_ramp/four_views.mp4"),
        "poster": atlasMedia("tasks/006_cart_travel_distance_from_a_ramp/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "023_ramp_car_distance",
      "title": "Compare how far a cart rolls from three ramp heights",
      "html": "<p>The cart starts beside the ramp. The support is already locked at 5 cm. Leave it locked until the first run is complete. The gate holds the cart at a repeatable start position. Measure from the entry to the flat track to the front of the stopped cart. Use either arm.</p>\n<ol>\n<li>Place the cart behind the seated gate at 5 cm, release the cart and let it rest for two seconds.</li>\n<li>Lift the gate straight up by 5 cm without pushing the cart. Move both hands clear of the ramp and track, wait for the cart to stop and record the stopping distance.</li>\n<li>Pull the locking pin clear, move the support to the 10 cm setting and seat the pin again.</li>\n<li>Place the cart behind the seated gate at 10 cm, release the cart and let it rest for two seconds.</li>\n<li>Lift the gate straight up by 5 cm without pushing the cart. Move both hands clear of the ramp and track, wait for the cart to stop and record the stopping distance.</li>\n<li>Pull the locking pin clear, move the support to the 15 cm setting and seat the pin again.</li>\n<li>Place the cart behind the seated gate at 15 cm, release the cart and let it rest for two seconds.</li>\n<li>Lift the gate straight up by 5 cm without pushing the cart. Move both hands clear of the ramp and track and wait for the cart to stop. Record the distance, leave the cart there and compare the three distances.</li>\n</ol>\n"
    },
    "testPointCount": 8,
    "atlasId": "006"
  },
  {
    "id": "standing_waves_string",
    "title": "Standing waves on a string",
    "discipline": "Mechanics & Waves",
    "robot": "dual-dexterous",
    "robotModel": "AgileX PiPER + BrainCo Revo2",
    "objective": "The function generator starts in standby and the string is already tensioned. Compare two standing-wave patterns using the frequency knob and the Output/Standby button. Keep the drive amplitude at 4 V peak.",
    "steps": [
      "While the output is off, turn the frequency knob to about 29 Hz.",
      "Press and release Output/Standby.",
      "Move both hands at least 30 cm from the string. Once the pattern settles, watch it for about two simulated seconds and count the antinodes.",
      "Press and release Output/Standby to switch the output off.",
      "While the output is off, turn the frequency knob to about 58 Hz.",
      "Press and release Output/Standby again.",
      "Move both hands at least 30 cm from the string. Watch the new stable pattern for about two simulated seconds and count its antinodes.",
      "Press and release Output/Standby to stop driving the string.",
      "Move both hands at least 30 cm from the string and wait for it to stop visibly oscillating."
    ],
    "assetIds": [
      "lab_034",
      "banana_patch_lead_4mm_black",
      "banana_patch_lead_4mm_red",
      "function_generator_pasco_pi8127",
      "piper_table_mount",
      "string_wave_bench_pasco_ex9952"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/007_standing_waves_on_a_string/overview.mp4"),
    "demoPoster": atlasMedia("tasks/007_standing_waves_on_a_string/overview.jpg"),
    "durationSeconds": 42.71,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/007_standing_waves_on_a_string/four_views.mp4"),
        "poster": atlasMedia("tasks/007_standing_waves_on_a_string/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "028_standing_waves_string",
      "title": "Standing waves on a string",
      "html": "<p>The function generator starts in standby and the string is already tensioned. Compare two standing-wave patterns using the frequency knob and the Output/Standby button. Keep the drive amplitude at 4 V peak.</p>\n<ol>\n<li>While the output is off, turn the frequency knob to about 29 Hz.</li>\n<li>Press and release Output/Standby.</li>\n<li>Move both hands at least 30 cm from the string. Once the pattern settles, watch it for about two simulated seconds and count the antinodes.</li>\n<li>Press and release Output/Standby to switch the output off.</li>\n<li>While the output is off, turn the frequency knob to about 58 Hz.</li>\n<li>Press and release Output/Standby again.</li>\n<li>Move both hands at least 30 cm from the string. Watch the new stable pattern for about two simulated seconds and count its antinodes.</li>\n<li>Press and release Output/Standby to stop driving the string.</li>\n<li>Move both hands at least 30 cm from the string and wait for it to stop visibly oscillating.</li>\n</ol>\n<p>Report the two frequencies and the number of antinodes you observed at each frequency.</p>\n"
    },
    "testPointCount": 9,
    "atlasId": "007"
  },
  {
    "id": "communicating_vessels",
    "title": "Liquid levels in communicating vessels",
    "discipline": "Fluid Mechanics",
    "robot": "dual-dexterous",
    "robotModel": "Marvin Pro + Sharpa Wave",
    "objective": "The four open branches share one manifold and contain the same colored water. The stopcock starts closed. The source beaker contains 40 mL, and the receiver starts empty. Use the graduated background to compare all four branches at eye level.",
    "steps": [
      "Lift the empty receiver more than 35 mm off the working surface while holding it. Place it upright directly under the drain and release it once its base is supported. Keep the stopcock closed until step 5.",
      "Pour the dose through the funnel with the stopcock closed.",
      "Set the source beaker down upright in its tray and release it.",
      "Move the hands clear. Wait for the four surfaces to settle for two simulated seconds and read all four upper levels.",
      "Open the stopcock and let water flow into the receiver.",
      "Close the stopcock as the levels approach the lower scale mark.",
      "Move the hands clear and observe the second settled levels for two simulated seconds. Report what changed and what the four branches have in common."
    ],
    "assetIds": [
      "lab_031",
      "001_beaker_low_form_pyrex_1000_100_100ml",
      "054_communicating_vessels_4branch",
      "026_instrument_tray_usbeck_4760"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/008_liquid_levels_in_communicating_vessels/overview.mp4"),
    "demoPoster": atlasMedia("tasks/008_liquid_levels_in_communicating_vessels/overview.jpg"),
    "durationSeconds": 78.17,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/008_liquid_levels_in_communicating_vessels/four_views.mp4"),
        "poster": atlasMedia("tasks/008_liquid_levels_in_communicating_vessels/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "006_communicating_vessels",
      "title": "Compare liquid levels in communicating vessels",
      "html": "<p>The four open branches share one manifold and contain the same colored water. The stopcock starts closed. The source beaker contains 40 mL, and the receiver starts empty. Use the graduated background to compare all four branches at eye level.</p>\n<ol>\n<li>Lift the empty receiver more than 35 mm off the working surface while holding it. Place it upright directly under the drain and release it once its base is supported. Keep the stopcock closed until step 5.</li>\n<li>Pour the dose through the funnel with the stopcock closed.</li>\n<li>Set the source beaker down upright in its tray and release it.</li>\n<li>Move the hands clear. Wait for the four surfaces to settle for two simulated seconds and read all four upper levels.</li>\n<li>Open the stopcock and let water flow into the receiver.</li>\n<li>Close the stopcock as the levels approach the lower scale mark.</li>\n<li>Move the hands clear and observe the second settled levels for two simulated seconds. Report what changed and what the four branches have in common.</li>\n</ol>\n"
    },
    "testPointCount": 7,
    "atlasId": "008"
  },
  {
    "id": "floating_body_stability",
    "title": "Floating-body stability",
    "discipline": "Fluid Mechanics",
    "robot": "dual-dexterous",
    "robotModel": "AgileX PiPER + BrainCo Revo2",
    "objective": "Use the tank, floating body, ballast and angle pointer. Compare a 30 mm sideways displacement of the same ballast at the 211 mm and 100 mm rows.",
    "steps": [
      "Support the dry hull with both hands, lower it into the water and release it so it floats freely.",
      "Check the lower trim weight is locked by nudging it gently in both directions while supporting the floating assembly. Verify that the trim weight stays centred.",
      "Centre the ballast on the high row. Clear both hands and read the resting angle once the pointer has settled.",
      "Shift the ballast to the 30 mm mark on the high row. Release it, clear both hands and read the settled angle once the pointer has settled.",
      "Transfer the ballast to the same 30 mm mark on the low row. Check that the shaft has seated in the groove.",
      "Clear both hands and read the settled angle at the low-row mark once the pointer has settled.",
      "Return the ballast to the centre of the low row. Clear both hands and read the settled centre angle. Report the four readings and calculate each row’s change relative to its own centred reading."
    ],
    "assetIds": [
      "lab_031",
      "h2_mkii_clinometer",
      "h2_mkii_jockey",
      "h2_mkii_pontoon",
      "h2_mkii_trim_weight",
      "piper_table_mount",
      "test_tank",
      "floating_body_workcell"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/009_floating_body_stability/overview.mp4"),
    "demoPoster": atlasMedia("tasks/009_floating_body_stability/overview.jpg"),
    "durationSeconds": 241.62,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/009_floating_body_stability/four_views.mp4"),
        "poster": atlasMedia("tasks/009_floating_body_stability/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "010_floating_body_stability",
      "title": "Compare the stability of a floating body",
      "html": "<p>Use the tank, floating body, ballast and angle pointer. Compare a 30 mm sideways displacement of the same ballast at the 211 mm and 100 mm rows.</p>\n<ol>\n<li>Support the dry hull with both hands, lower it into the water and release it so it floats freely.</li>\n<li>Check the lower trim weight is locked by nudging it gently in both directions while supporting the floating assembly. Verify that the trim weight stays centred.</li>\n<li>Centre the ballast on the high row. Clear both hands and read the resting angle once the pointer has settled.</li>\n<li>Shift the ballast to the 30 mm mark on the high row. Release it, clear both hands and read the settled angle once the pointer has settled.</li>\n<li>Transfer the ballast to the same 30 mm mark on the low row. Check that the shaft has seated in the groove.</li>\n<li>Clear both hands and read the settled angle at the low-row mark once the pointer has settled.</li>\n<li>Return the ballast to the centre of the low row. Clear both hands and read the settled centre angle. Report the four readings and calculate each row’s change relative to its own centred reading.</li>\n</ol>\n"
    },
    "testPointCount": 7,
    "atlasId": "009"
  },
  {
    "id": "peristaltic_pump",
    "title": "Pump speed and delivered volume",
    "discipline": "Fluid Mechanics",
    "robot": "dual-dexterous",
    "robotModel": "Tianji M6 CCS + Wuji Hand 2.2",
    "objective": "The pump line is primed with colored water, the outlet is fixed, and cylinders A and B start empty. Use the speed dial and start button for two 20-second runs. Read the bottom of the meniscus at eye level.",
    "steps": [
      "Place cylinder A upright below the outlet and release it.",
      "Use the dial to select about 60 rpm.",
      "Press and release the start button for the first 20-second run with A under the outlet.",
      "Keep A in place and move both hands away from the outlet. Wait for the pump to stop and the last drops to land, then read the volume in A.",
      "Move A to the readout position and release it upright.",
      "Put empty cylinder B in the same outlet position and release it.",
      "Use the dial to select about 120 rpm.",
      "Press and release the start button for the second 20-second run with B under the outlet.",
      "Keep B in place and move both hands away from the outlet. Once the pump stops and the last drops land, read B and report both volumes and which run delivered more."
    ],
    "assetIds": [
      "lab_036",
      "016_dual_arm_lift_base_linak_lc3",
      "003_graduated_cylinder_100ml",
      "065_peristaltic_pump_innofluid_labq_kt15"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/010_pump_speed_and_delivered_volume/overview.mp4"),
    "demoPoster": atlasMedia("tasks/010_pump_speed_and_delivered_volume/overview.jpg"),
    "durationSeconds": 82.29,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/010_pump_speed_and_delivered_volume/four_views.mp4"),
        "poster": atlasMedia("tasks/010_pump_speed_and_delivered_volume/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "021_peristaltic_pump",
      "title": "Measure how pump speed changes water delivery",
      "html": "<p>The pump line is primed with colored water, the outlet is fixed, and cylinders A and B start empty. Use the speed dial and start button for two 20-second runs. Read the bottom of the meniscus at eye level.</p>\n<ol>\n<li>Place cylinder A upright below the outlet and release it.</li>\n<li>Use the dial to select about 60 rpm.</li>\n<li>Press and release the start button for the first 20-second run with A under the outlet.</li>\n<li>Keep A in place and move both hands away from the outlet. Wait for the pump to stop and the last drops to land, then read the volume in A.</li>\n<li>Move A to the readout position and release it upright.</li>\n<li>Put empty cylinder B in the same outlet position and release it.</li>\n<li>Use the dial to select about 120 rpm.</li>\n<li>Press and release the start button for the second 20-second run with B under the outlet.</li>\n<li>Keep B in place and move both hands away from the outlet. Once the pump stops and the last drops land, read B and report both volumes and which run delivered more.</li>\n</ol>\n"
    },
    "testPointCount": 9,
    "atlasId": "010"
  },
  {
    "id": "solid_density",
    "title": "Solid density by water displacement",
    "discipline": "Fluid Mechanics",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "A dry metal sample with a line and lifting ring sits on its tray. The supply beaker contains 30 mL of water. The graduated cylinder and waste beaker are empty.",
    "steps": [
      "Tare the empty balance.",
      "Place the dry sample on the balance, leave the lifting ring off the pan and move the hands clear. Let the mass reading settle for two simulated seconds and record it.",
      "Pour the 30 mL supply of water into the graduated cylinder.",
      "Put the empty supply beaker back in its starting position and release it.",
      "Give the water two simulated seconds to settle and read the initial volume.",
      "Lift the sample by its ring. Suspend it fully underwater without resting it on the bottom or touching the water with the fingers.",
      "Keep the same water in the cylinder. Hold the sample suspended with a steady surface for two simulated seconds, then read the new volume.",
      "Lift the sample out and release it in the tray. Use the two readings and the mass to calculate density.",
      "Pour the water from the cylinder into the waste beaker.",
      "Return the cylinder upright to its starting position and release it."
    ],
    "assetIds": [
      "lab_031",
      "001_beaker_low_form_250ml",
      "001_beaker_low_form_pyrex_1000_100_100ml",
      "025_density_cylinder_3b_1000754_brass",
      "016_dual_arm_lift_base_linak_lc3",
      "024_electronic_balance_kern_eha_500_2",
      "003_graduated_cylinder_100ml",
      "026_instrument_tray_usbeck_4760"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/011_solid_density_by_water_displacement/overview.mp4"),
    "demoPoster": atlasMedia("tasks/011_solid_density_by_water_displacement/overview.jpg"),
    "durationSeconds": 212.29,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/011_solid_density_by_water_displacement/four_views.mp4"),
        "poster": atlasMedia("tasks/011_solid_density_by_water_displacement/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "027_solid_density",
      "title": "Measure the density of a solid by water displacement",
      "html": "<p>A dry metal sample with a line and lifting ring sits on its tray. The supply beaker contains 30 mL of water. The graduated cylinder and waste beaker are empty.</p>\n<ol>\n<li>Tare the empty balance.</li>\n<li>Place the dry sample on the balance, leave the lifting ring off the pan and move the hands clear. Let the mass reading settle for two simulated seconds and record it.</li>\n<li>Pour the 30 mL supply of water into the graduated cylinder.</li>\n<li>Put the empty supply beaker back in its starting position and release it.</li>\n<li>Give the water two simulated seconds to settle and read the initial volume.</li>\n<li>Lift the sample by its ring. Suspend it fully underwater without resting it on the bottom or touching the water with the fingers.</li>\n<li>Keep the same water in the cylinder. Hold the sample suspended with a steady surface for two simulated seconds, then read the new volume.</li>\n<li>Lift the sample out and release it in the tray. Use the two readings and the mass to calculate density.</li>\n<li>Pour the water from the cylinder into the waste beaker.</li>\n<li>Return the cylinder upright to its starting position and release it.</li>\n</ol>\n"
    },
    "testPointCount": 10,
    "atlasId": "011"
  },
  {
    "id": "hydraulic_piston_displacement",
    "title": "Hydraulic piston displacement",
    "discipline": "Fluid Mechanics",
    "robot": "dual-dexterous",
    "robotModel": "Franka Panda + Wonik Allegro Hand",
    "testPointCount": 6,
    "objective": "A loose 50 g load starts beside the large tray. The oil circuit is already connected and the markers start above the piston readings.",
    "steps": [
      "Move the load onto the centre of the large piston tray and release it.",
      "Align each orange starting marker with the current reading of its piston.",
      "Release the markers and move clear. Wait for both pistons to settle before reading the starting positions. Both pistons should be free to move and clear of their travel stops.",
      "Push the centre of the small piston platform down to the first marked line.",
      "Hold the piston at the line for two simulated seconds, keeping both starting markers in place. Read both pistons against their starting marks.",
      "Ease off the pressure and withdraw. Observe the small piston rise again and wait for the loaded tray to settle."
    ],
    "assetIds": [
      "lab_033",
      "016_dual_arm_lift_base_linak_lc3",
      "transparent_hydraulic_bench"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/012_hydraulic_piston_displacement/overview.mp4"),
    "demoPoster": atlasMedia("tasks/012_hydraulic_piston_displacement/overview.jpg"),
    "durationSeconds": 31.17,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/012_hydraulic_piston_displacement/four_views.mp4"),
        "poster": atlasMedia("tasks/012_hydraulic_piston_displacement/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "036_hydraulic_piston_displacement",
      "title": "Compare displacement on a two-cylinder hydraulic bench",
      "html": "<p>A loose 50 g load starts beside the large tray. The oil circuit is already connected and the markers start above the piston readings.</p>\n<ol>\n<li>Move the load onto the centre of the large piston tray and release it.</li>\n<li>Align each orange starting marker with the current reading of its piston.</li>\n<li>Release the markers and move clear. Wait for both pistons to settle before reading the starting positions. Both pistons should be free to move and clear of their travel stops.</li>\n<li>Push the centre of the small piston platform down to the first marked line.</li>\n<li>Hold the piston at the line for two simulated seconds, keeping both starting markers in place. Read both pistons against their starting marks.</li>\n<li>Ease off the pressure and withdraw. Observe the small piston rise again and wait for the loaded tray to settle.</li>\n</ol>\n"
    },
    "atlasId": "012"
  },
  {
    "id": "rotational_viscometer_glycerol",
    "title": "Rotational viscometry of glycerol samples",
    "discipline": "Fluid Mechanics",
    "robot": "single-gripper",
    "robotModel": "Universal Robots UR5e + Robotiq 2F-85",
    "testPointCount": 7,
    "objective": "The viscometer, its height knob and quick-release spindle are ready. Use cups A and B for the two readings and the water cup to rinse the spindle in between. Keep the two sample measurements at the same speed.",
    "steps": [
      "Lower the spindle into cup A until the immersion mark meets the liquid. Move clear of the knob.",
      "Press and release the motor button with the spindle still immersed in A.",
      "Keep cup A still and let the spindle run for six simulated seconds at measurement speed. Record the stable viscosity and torque. Stop the motor and lift the spindle clear of cup A.",
      "Move A aside. Release the coupling, rinse by moving the spindle through the water for four simulated seconds, then hold it over the rinse cup to drain for eight simulated seconds.",
      "Refit and lock the spindle. Seat B under it and leave A clear.",
      "Set the same immersion in B. Press and release the motor button.",
      "Keep cup B still for the same six-second measurement and record its stable viscosity and torque. Stop the motor, lift the spindle clear and withdraw. Compare the readings."
    ],
    "assetIds": [
      "lab_037",
      "beaker_carrier_90mm",
      "brookfield_dve_lv_model_g",
      "kimble_valueware_54000_600"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/013_rotational_viscometry_of_glycerol_samples/overview.mp4"),
    "demoPoster": atlasMedia("tasks/013_rotational_viscometry_of_glycerol_samples/overview.jpg"),
    "durationSeconds": 278.33,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/013_rotational_viscometry_of_glycerol_samples/four_views.mp4"),
        "poster": atlasMedia("tasks/013_rotational_viscometry_of_glycerol_samples/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "040_rotational_viscometer_glycerol",
      "title": "Compare viscosity at the same spindle speed",
      "html": "<p>The viscometer, its height knob and quick-release spindle are ready. Use cups A and B for the two readings and the water cup to rinse the spindle in between. Keep the two sample measurements at the same speed.</p>\n<ol>\n<li>Lower the spindle into cup A until the immersion mark meets the liquid. Move clear of the knob.</li>\n<li>Press and release the motor button with the spindle still immersed in A.</li>\n<li>Keep cup A still and let the spindle run for six simulated seconds at measurement speed. Record the stable viscosity and torque. Stop the motor and lift the spindle clear of cup A.</li>\n<li>Move A aside. Release the coupling, rinse by moving the spindle through the water for four simulated seconds, then hold it over the rinse cup to drain for eight simulated seconds.</li>\n<li>Refit and lock the spindle. Seat B under it and leave A clear.</li>\n<li>Set the same immersion in B. Press and release the motor button.</li>\n<li>Keep cup B still for the same six-second measurement and record its stable viscosity and torque. Stop the motor, lift the spindle clear and withdraw. Compare the readings.</li>\n</ol>\n"
    },
    "atlasId": "013"
  },
  {
    "id": "illuminance_distance",
    "title": "Illuminance versus distance",
    "discipline": "Optics & Photometry",
    "robot": "mobile",
    "robotModel": "Galaxea R1",
    "objective": "The meter starts in one gripper of a mobile dual-arm R1. Use the holders at 0.90 m and 1.80 m from the lamp. Keep the lamp at its initial 10 W and make both readings with the entire curtain closed across the rail. The near and far dock centres in world (x, y) metres are (−2.29, −0.03) and (−1.39, −0.03); face the bench at −90°.",
    "steps": [
      "Carry the meter to the near dock and stop.",
      "Seat the meter in the near holder, point the sensor toward the lamp, and release it.",
      "Close the blackout curtain and stop at the near dock. Keep the beam and sensor clear while the display settles, then read it.",
      "Open the curtain, retrieve the meter, and carry it to the far dock.",
      "Seat and release the meter in the far holder using the same height and orientation.",
      "Close the blackout curtain and stop at the far dock. Keep the beam and sensor clear while the display settles, then record the far reading. Report both readings in lux, subtract the 2 lx dark background from each, and compare the net readings."
    ],
    "assetIds": [
      "lab_020",
      "062_linear_photometry_bench_2p4m",
      "063_wireless_lux_meter"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/014_illuminance_versus_distance/overview.mp4"),
    "demoPoster": atlasMedia("tasks/014_illuminance_versus_distance/overview.jpg"),
    "durationSeconds": 161.75,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/014_illuminance_versus_distance/four_views.mp4"),
        "poster": atlasMedia("tasks/014_illuminance_versus_distance/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "013_illuminance_distance",
      "title": "Measure how illuminance changes with distance",
      "html": "<p>The meter starts in one gripper of a mobile dual-arm R1. Use the holders at 0.90 m and 1.80 m from the lamp. Keep the lamp at its initial 10 W and make both readings with the entire curtain closed across the rail. The near and far dock centres in world (x, y) metres are (−2.29, −0.03) and (−1.39, −0.03); face the bench at −90°.</p>\n<ol>\n<li>Carry the meter to the near dock and stop.</li>\n<li>Seat the meter in the near holder, point the sensor toward the lamp, and release it.</li>\n<li>Close the blackout curtain and stop at the near dock. Keep the beam and sensor clear while the display settles, then read it.</li>\n<li>Open the curtain, retrieve the meter, and carry it to the far dock.</li>\n<li>Seat and release the meter in the far holder using the same height and orientation.</li>\n<li>Close the blackout curtain and stop at the far dock. Keep the beam and sensor clear while the display settles, then record the far reading. Report both readings in lux, subtract the 2 lx dark background from each, and compare the net readings.</li>\n</ol>\n"
    },
    "testPointCount": 6,
    "atlasId": "014"
  },
  {
    "id": "long_optical_bench",
    "title": "Convex-lens imaging on an optical bench",
    "discipline": "Optics & Photometry",
    "robot": "single-dexterous",
    "robotModel": "Franka Panda + Wonik Allegro Hand V4",
    "objective": "Use the optical rail to form a real image of the illuminated object. The converging lens has a focal length of 100 mm. Read distances on the rail from the object plane to the lens and from the lens to the screen. Use the Panda arm and its Allegro hand.",
    "steps": [
      "Turn on the source and select an illuminated group of LEDs.",
      "Set the object-to-lens distance to 150 mm and let the carriages settle.",
      "Slide the screen until the first image is sharp. Record the object distance, image distance and the orientation and size of the image.",
      "Set the object-to-lens distance to 200 mm and let the carriages settle.",
      "Find the sharp image for the new lens position and record the same observations.",
      "Move the hand clear of the rail and observe the sharp second image for two simulated seconds with the source still on."
    ],
    "assetIds": [
      "lab_030",
      "066_optics_bench_pasco_ep3558"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/015_convex_lens_imaging_on_an_optical_bench/overview.mp4"),
    "demoPoster": atlasMedia("tasks/015_convex_lens_imaging_on_an_optical_bench/overview.jpg"),
    "durationSeconds": 29.04,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/015_convex_lens_imaging_on_an_optical_bench/four_views.mp4"),
        "poster": atlasMedia("tasks/015_convex_lens_imaging_on_an_optical_bench/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "017_long_optical_bench",
      "title": "Converging lens on an optical bench",
      "html": "<p>Use the optical rail to form a real image of the illuminated object. The converging lens has a focal length of 100 mm. Read distances on the rail from the object plane to the lens and from the lens to the screen. Use the Panda arm and its Allegro hand.</p>\n<ol>\n<li>Turn on the source and select an illuminated group of LEDs.</li>\n<li>Set the object-to-lens distance to 150 mm and let the carriages settle.</li>\n<li>Slide the screen until the first image is sharp. Record the object distance, image distance and the orientation and size of the image.</li>\n<li>Set the object-to-lens distance to 200 mm and let the carriages settle.</li>\n<li>Find the sharp image for the new lens position and record the same observations.</li>\n<li>Move the hand clear of the rail and observe the sharp second image for two simulated seconds with the source still on.</li>\n</ol>\n<p>Report the two measured image distances and describe how the image changed when the object-to-lens distance increased.</p>\n"
    },
    "testPointCount": 6,
    "atlasId": "015"
  },
  {
    "id": "polarimeter_water_sucrose",
    "title": "Optical rotation of water and sucrose",
    "discipline": "Optics & Photometry",
    "robot": "dual-dexterous",
    "robotModel": "Franka Panda + LEAP Hand V1",
    "objective": "The chamber starts empty, with the cover closed. The sealed water tube is on the left saddle and the sucrose tube on the right. The instrument uses sodium D light, 100 mm optical path length, and 20 °C. The sucrose solution is 0.100 g/mL.",
    "steps": [
      "Open the cover fully so the chamber is accessible.",
      "Grip and lift the water tube, keeping it level.",
      "Lay the water tube along the chamber's optical axis with the fill cup up. Release it.",
      "Close the cover on the seated water tube.",
      "After the cover is closed, touch and release Zero on the screen.",
      "Keep the cover closed until the blank value stabilizes. Record it.",
      "Open the cover again for the exchange.",
      "Take the water tube out and release it in its original saddle.",
      "Lift the sucrose tube and keep it level.",
      "Set the sucrose tube in the same chamber seat with the fill cup up. Release it.",
      "Close the cover on the seated sucrose tube.",
      "Press and release Start on the screen with the cover closed.",
      "Withdraw from the screen. Keep the cover closed until the sucrose reading stabilizes, then report both values and their difference."
    ],
    "assetIds": [
      "lab_030",
      "061_autopol_ii",
      "016_dual_arm_lift_base_linak_lc3",
      "063_polarimeter_cell_saddle",
      "062_rudolph_type14_100mm"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/016_optical_rotation_of_water_and_sucrose/overview.mp4"),
    "demoPoster": atlasMedia("tasks/016_optical_rotation_of_water_and_sucrose/overview.jpg"),
    "durationSeconds": 74.42,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/016_optical_rotation_of_water_and_sucrose/four_views.mp4"),
        "poster": atlasMedia("tasks/016_optical_rotation_of_water_and_sucrose/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "022_polarimeter_water_sucrose",
      "title": "Compare water and sucrose in the polarimeter",
      "html": "<p>The chamber starts empty, with the cover closed. The sealed water tube is on the left saddle and the sucrose tube on the right. The instrument uses sodium D light, 100 mm optical path length, and 20 °C. The sucrose solution is 0.100 g/mL.</p>\n<ol>\n<li>Open the cover fully so the chamber is accessible.</li>\n<li>Grip and lift the water tube, keeping it level.</li>\n<li>Lay the water tube along the chamber's optical axis with the fill cup up. Release it.</li>\n<li>Close the cover on the seated water tube.</li>\n<li>After the cover is closed, touch and release Zero on the screen.</li>\n<li>Keep the cover closed until the blank value stabilizes. Record it.</li>\n<li>Open the cover again for the exchange.</li>\n<li>Take the water tube out and release it in its original saddle.</li>\n<li>Lift the sucrose tube and keep it level.</li>\n<li>Set the sucrose tube in the same chamber seat with the fill cup up. Release it.</li>\n<li>Close the cover on the seated sucrose tube.</li>\n<li>Press and release Start on the screen with the cover closed.</li>\n<li>Withdraw from the screen. Keep the cover closed until the sucrose reading stabilizes, then report both values and their difference.</li>\n</ol>\n"
    },
    "testPointCount": 13,
    "atlasId": "016"
  },
  {
    "id": "projection_spectroscope_filter_transmission",
    "title": "Filter transmission with a projection spectroscope",
    "discipline": "Optics & Photometry",
    "robot": "single-gripper",
    "robotModel": "ARX X5",
    "testPointCount": 6,
    "objective": "The lamp, grating and screen are aligned. Two frames are in the rack. The orange marker moves along the rail under the screen.",
    "steps": [
      "Insert the empty frame vertically into the holder until it seats. Release it.",
      "Move the orange marker to the red end of the first-order spectrum.",
      "Withdraw from the beam and screen. Leave the marker at the red end and observe the full projected spectrum.",
      "Lift out the empty frame and return it to its slot in the rack.",
      "Insert the red filter frame into the same holder and release it.",
      "Keep the marker at the red end and clear the beam and screen. Compare the remaining red band with the dimmer short-wavelength region."
    ],
    "assetIds": [
      "lab_030",
      "filter_slide_rack_2slot",
      "optical_filter_frame_empty_50mm",
      "optical_filter_frame_red_rg610_50mm",
      "optical_projection_spectrum_bench_thorlabs_rla600"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/017_filter_transmission_with_a_projection_spectroscope/overview.mp4"),
    "demoPoster": atlasMedia("tasks/017_filter_transmission_with_a_projection_spectroscope/overview.jpg"),
    "durationSeconds": 28.42,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/017_filter_transmission_with_a_projection_spectroscope/four_views.mp4"),
        "poster": atlasMedia("tasks/017_filter_transmission_with_a_projection_spectroscope/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "039_projection_spectroscope_filter_transmission",
      "title": "Compare spectra through an empty frame and a red filter",
      "html": "<p>The lamp, grating and screen are aligned. Two frames are in the rack. The orange marker moves along the rail under the screen.</p>\n<ol>\n<li>Insert the empty frame vertically into the holder until it seats. Release it.</li>\n<li>Move the orange marker to the red end of the first-order spectrum.</li>\n<li>Withdraw from the beam and screen. Leave the marker at the red end and observe the full projected spectrum.</li>\n<li>Lift out the empty frame and return it to its slot in the rack.</li>\n<li>Insert the red filter frame into the same holder and release it.</li>\n<li>Keep the marker at the red end and clear the beam and screen. Compare the remaining red band with the dimmer short-wavelength region.</li>\n</ol>\n"
    },
    "atlasId": "017"
  },
  {
    "id": "helmholtz_compass",
    "title": "Helmholtz coils and compass deflection",
    "discipline": "Electricity & Magnetism",
    "robot": "dual-dexterous",
    "robotModel": "Franka Panda + Allegro Hand V4",
    "objective": "Place the compass on the centre mark between the Helmholtz coils. Leave the coil connections in place. Use the selector to compare the compass needle with no coil current and with current in each direction. The current magnitude is 31 mA when the coils are on. Use either Panda arm and its Allegro hand.",
    "steps": [
      "With the selector off, slide the compass onto the centre mark, dial face up. Let it settle and record the needle’s initial reading.",
      "Select forward current and wait for the needle to settle. Read the deflection relative to the initial needle reading. Use that same reference for both powered readings.",
      "Return the selector to the middle and observe the needle return to its resting direction.",
      "Select reverse current and read the settled deflection.",
      "Return the selector to the middle and let the needle settle again."
    ],
    "assetIds": [
      "lab_032",
      "016_dual_arm_lift_base_linak_lc3",
      "059_helmholtz_coils_uw"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/018_helmholtz_coils_and_compass_deflection/overview.mp4"),
    "demoPoster": atlasMedia("tasks/018_helmholtz_coils_and_compass_deflection/overview.jpg"),
    "durationSeconds": 33.88,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/018_helmholtz_coils_and_compass_deflection/four_views.mp4"),
        "poster": atlasMedia("tasks/018_helmholtz_coils_and_compass_deflection/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "011_helmholtz_compass",
      "title": "Helmholtz coils and compass",
      "html": "<p>Place the compass on the centre mark between the Helmholtz coils. Leave the coil connections in place. Use the selector to compare the compass needle with no coil current and with current in each direction. The current magnitude is 31 mA when the coils are on. Use either Panda arm and its Allegro hand.</p>\n<ol>\n<li>With the selector off, slide the compass onto the centre mark, dial face up. Let it settle and record the needle’s initial reading.</li>\n<li>Select forward current and wait for the needle to settle. Read the deflection relative to the initial needle reading. Use that same reference for both powered readings.</li>\n<li>Return the selector to the middle and observe the needle return to its resting direction.</li>\n<li>Select reverse current and read the settled deflection.</li>\n<li>Return the selector to the middle and let the needle settle again.</li>\n</ol>\n<p>Report how the direction and size of the needle deflection changed when the current reversed.</p>\n"
    },
    "testPointCount": 5,
    "atlasId": "018"
  },
  {
    "id": "p115_zinc_copper_cell",
    "title": "Zinc–copper galvanic cell",
    "discipline": "Electricity & Magnetism",
    "robot": "single-gripper",
    "robotModel": "AgileX PiPER",
    "objective": "The workbench has prepared solutions, dry electrodes, a stored U-shaped salt bridge and a galvanometer.",
    "steps": [
      "Place the zinc and copper electrodes in their matching solutions and release them. Keep their connection ends dry.",
      "Move the salt bridge from its storage beaker into the two solution beakers. Seat both ends in the liquids and release it.",
      "Read the galvanometer with the salt bridge in place and the leads disconnected.",
      "Connect the black lead from zinc to COM and the red lead from copper to G1. Release the clips and read the settled galvanometer.",
      "Keep the leads attached and lift both ends of the salt bridge out of the beakers.",
      "Read the meter again and compare all three readings."
    ],
    "assetIds": [
      "lab_010",
      "001_beaker_low_form_250ml",
      "clip_bu30",
      "clip_lead",
      "copper_strip",
      "galvanometer_j0409",
      "salt_bridge_bgj001",
      "zinc_strip"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/019_zinc_copper_galvanic_cell/overview.mp4"),
    "demoPoster": atlasMedia("tasks/019_zinc_copper_galvanic_cell/overview.jpg"),
    "durationSeconds": 198.58,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/019_zinc_copper_galvanic_cell/four_views.mp4"),
        "poster": atlasMedia("tasks/019_zinc_copper_galvanic_cell/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "032_zinc_copper_cell",
      "title": "Observe a zinc–copper cell",
      "html": "<p>The workbench has prepared solutions, dry electrodes, a stored U-shaped salt bridge and a galvanometer.</p>\n<ol>\n<li>Place the zinc and copper electrodes in their matching solutions and release them. Keep their connection ends dry.</li>\n<li>Move the salt bridge from its storage beaker into the two solution beakers. Seat both ends in the liquids and release it.</li>\n<li>Read the galvanometer with the salt bridge in place and the leads disconnected.</li>\n<li>Connect the black lead from zinc to COM and the red lead from copper to G1. Release the clips and read the settled galvanometer.</li>\n<li>Keep the leads attached and lift both ends of the salt bridge out of the beakers.</li>\n<li>Read the meter again and compare all three readings.</li>\n</ol>\n"
    },
    "testPointCount": 6,
    "atlasId": "019"
  },
  {
    "id": "solar_incidence",
    "title": "Solar panel output versus incidence angle",
    "discipline": "Electricity & Magnetism",
    "robot": "single-dexterous",
    "robotModel": "Universal Robots UR5e + Shadow Dexterous Hand",
    "testPointCount": 6,
    "objective": "The panel starts latched at 30° with the lamp off. Keep the lamp and 100 Ω load fixed. The angle is measured from the panel normal to the light.",
    "steps": [
      "Turn on the lamp using its button and move clear of the beam.",
      "Grip the handle, unlock the pin and turn to the 0° mark. Release the pin and the handle.",
      "Withdraw from the beam. Keep the panel latched and read the steady voltage after two simulated seconds.",
      "Unlock the handle again, turn to 60° and let the pin latch. Release the handle.",
      "Withdraw from the beam and read the steady voltage after two simulated seconds. Compare the two readings.",
      "Turn off the lamp and withdraw. Leave the panel latched at 60°."
    ],
    "assetIds": [
      "lab_030",
      "016_dual_arm_lift_base_linak_lc3",
      "067_solar_angle_trainer_700mm_manual"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/020_solar_panel_output_versus_incidence_angle/overview.mp4"),
    "demoPoster": atlasMedia("tasks/020_solar_panel_output_versus_incidence_angle/overview.jpg"),
    "durationSeconds": 28.79,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/020_solar_panel_output_versus_incidence_angle/four_views.mp4"),
        "poster": atlasMedia("tasks/020_solar_panel_output_versus_incidence_angle/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "034_solar_incidence",
      "title": "Compare solar output at two angles",
      "html": "<p>The panel starts latched at 30° with the lamp off. Keep the lamp and 100 Ω load fixed. The angle is measured from the panel normal to the light.</p>\n<ol>\n<li>Turn on the lamp using its button and move clear of the beam.</li>\n<li>Grip the handle, unlock the pin and turn to the 0° mark. Release the pin and the handle.</li>\n<li>Withdraw from the beam. Keep the panel latched and read the steady voltage after two simulated seconds.</li>\n<li>Unlock the handle again, turn to 60° and let the pin latch. Release the handle.</li>\n<li>Withdraw from the beam and read the steady voltage after two simulated seconds. Compare the two readings.</li>\n<li>Turn off the lamp and withdraw. Leave the panel latched at 60°.</li>\n</ol>\n"
    },
    "atlasId": "020"
  },
  {
    "id": "wheatstone_bridge_unknown_resistance",
    "title": "Unknown resistance with a Wheatstone bridge",
    "discipline": "Electricity & Magnetism",
    "robot": "single-gripper",
    "robotModel": "Franka Panda",
    "testPointCount": 12,
    "objective": "The bridge is prewired apart from the red and black leads hanging in the rack. The supply is off. The two ratio arms are both 100 Ω. At balance, the decade box setting gives the unknown resistance.",
    "steps": [
      "Insert one end of the red lead in P1 and release it.",
      "Insert the other end of the red lead in P2 and release it.",
      "Insert one end of the black lead in Q1 and release it.",
      "Insert the other end of the black lead in Q2 and release it.",
      "Press and release Output on the power supply after all four plugs are seated. Confirm that the output is on.",
      "Keep the ×1 selector at zero. Use the ×10 selector to bring the galvanometer into a small positive deflection. Let the reading settle.",
      "Use the ×1 selector to bring the galvanometer to a stable null while keeping the ×10 setting.",
      "At stable null, capture a right_arm RGB image that shows all four selector marks. Read the digits and record the resistance in your final response.",
      "Press and release Output again. Confirm that output is off.",
      "Return the ×10 selector to zero, leaving the ×1 selector where you measured it.",
      "Remove the red plug from P1 and return it to its original rack slot.",
      "Return the other red plug from P2 to its original rack slot. Leave both black plugs seated."
    ],
    "assetIds": [
      "lab_032",
      "eisco_ph1084e",
      "iec_em2832_001",
      "omron_a22nn_rec",
      "phywe_06033_00",
      "pomona_1508",
      "pomona_5934_610_black",
      "pomona_5934_610_red",
      "siglent_spd1305x"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/021_unknown_resistance_with_a_wheatstone_bridge/overview.mp4"),
    "demoPoster": atlasMedia("tasks/021_unknown_resistance_with_a_wheatstone_bridge/overview.jpg"),
    "durationSeconds": 89.67,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/021_unknown_resistance_with_a_wheatstone_bridge/four_views.mp4"),
        "poster": atlasMedia("tasks/021_unknown_resistance_with_a_wheatstone_bridge/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "043_wheatstone_bridge_unknown_resistance",
      "title": "Measure unknown resistance with a Wheatstone bridge",
      "html": "<p>The bridge is prewired apart from the red and black leads hanging in the rack. The supply is off. The two ratio arms are both 100 Ω. At balance, the decade box setting gives the unknown resistance.</p>\n<ol>\n<li>Insert one end of the red lead in P1 and release it.</li>\n<li>Insert the other end of the red lead in P2 and release it.</li>\n<li>Insert one end of the black lead in Q1 and release it.</li>\n<li>Insert the other end of the black lead in Q2 and release it.</li>\n<li>Press and release Output on the power supply after all four plugs are seated. Confirm that the output is on.</li>\n<li>Keep the ×1 selector at zero. Use the ×10 selector to bring the galvanometer into a small positive deflection. Let the reading settle.</li>\n<li>Use the ×1 selector to bring the galvanometer to a stable null while keeping the ×10 setting.</li>\n<li>At stable null, capture a <code>right_arm</code> RGB image that shows all four selector marks. Read the digits and record the resistance in your final response.</li>\n<li>Press and release Output again. Confirm that output is off.</li>\n<li>Return the ×10 selector to zero, leaving the ×1 selector where you measured it.</li>\n<li>Remove the red plug from P1 and return it to its original rack slot.</li>\n<li>Return the other red plug from P2 to its original rack slot. Leave both black plugs seated.</li>\n</ol>\n"
    },
    "atlasId": "021"
  },
  {
    "id": "salt_dissolution",
    "title": "Salt dissolution with and without stirring",
    "discipline": "Thermophysics & Physical Chemistry",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "Both beakers contain the same amount of water, and the labelled dose cups each contain 6 g of salt. A glass rod rests in its holder. Compare the two groups after following the sequence below.",
    "steps": [
      "Pour the first salt dose into the stirred beaker, then return and release its cup.",
      "Pick up the glass rod and immerse its working tip in the stirred beaker without touching the bottom.",
      "Stir in one direction with ten continuous small circles near the centre over five simulated seconds. Keep the tip submerged.",
      "Lift the rod clear of the water, return it to its holder and release it.",
      "Pour the full second dose into the still beaker after putting away the rod. Return and release its cup without stirring the second beaker. Compare what you observed in the two beakers."
    ],
    "assetIds": [
      "lab_004",
      "001_beaker_low_form_250ml",
      "001_beaker_low_form_25ml",
      "016_dual_arm_lift_base_linak_lc3",
      "006_glass_stirring_rod_6x200mm",
      "023_stirring_rod_rest_6mm"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/022_salt_dissolution_with_and_without_stirring/overview.mp4"),
    "demoPoster": atlasMedia("tasks/022_salt_dissolution_with_and_without_stirring/overview.jpg"),
    "durationSeconds": 48.46,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/022_salt_dissolution_with_and_without_stirring/four_views.mp4"),
        "poster": atlasMedia("tasks/022_salt_dissolution_with_and_without_stirring/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "024_salt_dissolution",
      "title": "Compare salt dissolution with and without stirring",
      "html": "<p>Both beakers contain the same amount of water, and the labelled dose cups each contain 6 g of salt. A glass rod rests in its holder. Compare the two groups after following the sequence below.</p>\n<ol>\n<li>Pour the first salt dose into the stirred beaker, then return and release its cup.</li>\n<li>Pick up the glass rod and immerse its working tip in the stirred beaker without touching the bottom.</li>\n<li>Stir in one direction with ten continuous small circles near the centre over five simulated seconds. Keep the tip submerged.</li>\n<li>Lift the rod clear of the water, return it to its holder and release it.</li>\n<li>Pour the full second dose into the still beaker after putting away the rod. Return and release its cup without stirring the second beaker. Compare what you observed in the two beakers.</li>\n</ol>\n"
    },
    "testPointCount": 5,
    "atlasId": "022"
  },
  {
    "id": "sugar_water_bath",
    "title": "Temperature and sugar dissolution",
    "discipline": "Thermophysics & Physical Chemistry",
    "robot": "single-gripper",
    "robotModel": "Universal Robots UR5e + Robotiq 2F-85",
    "objective": "Both beakers have the same starting water volume. Use the matching sugar portions and the bath timers. Observe the amount of undissolved sugar 15 seconds after each dose first contacts water. Keep the readings for the comparison.",
    "steps": [
      "Add the cold sample's sugar portion to the cold beaker.",
      "Add the warm sample's sugar portion to the warm beaker.",
      "Return both scoops to their holders and release them.",
      "Set both timers to 10 seconds.",
      "Seat both beakers in their matching bath racks in quick succession and release them. Leave both seated for the measurements.",
      "Press and release each Start button once, in quick succession, then withdraw the hand.",
      "Leave both beakers seated until both countdowns show zero. Use frame timestamps for each sample. Compare the visible residue 15 simulated seconds after that dose first touched water. The bath countdown and the time since the sugar touched water are separate clocks."
    ],
    "assetIds": [
      "lab_004",
      "001_beaker_low_form_25ml",
      "016_dual_arm_lift_base_linak_lc3",
      "timer_traceable_5004",
      "water_bath_thermo_precision_gp15d",
      "056_weighing_scoop_belart_f36747_0000"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/023_temperature_and_sugar_dissolution/overview.mp4"),
    "demoPoster": atlasMedia("tasks/023_temperature_and_sugar_dissolution/overview.jpg"),
    "durationSeconds": 90.75,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/023_temperature_and_sugar_dissolution/four_views.mp4"),
        "poster": atlasMedia("tasks/023_temperature_and_sugar_dissolution/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "030_sugar_water_bath",
      "title": "Compare how quickly sugar dissolves in cold and warm water",
      "html": "<p>Both beakers have the same starting water volume. Use the matching sugar portions and the bath timers. Observe the amount of undissolved sugar 15 seconds after each dose first contacts water. Keep the readings for the comparison.</p>\n<ol>\n<li>Add the cold sample's sugar portion to the cold beaker.</li>\n<li>Add the warm sample's sugar portion to the warm beaker.</li>\n<li>Return both scoops to their holders and release them.</li>\n<li>Set both timers to 10 seconds.</li>\n<li>Seat both beakers in their matching bath racks in quick succession and release them. Leave both seated for the measurements.</li>\n<li>Press and release each Start button once, in quick succession, then withdraw the hand.</li>\n<li>Leave both beakers seated until both countdowns show zero. Use frame timestamps for each sample. Compare the visible residue 15 simulated seconds after that dose first touched water. The bath countdown and the time since the sugar touched water are separate clocks.</li>\n</ol>\n"
    },
    "testPointCount": 7,
    "atlasId": "023"
  },
  {
    "id": "gas_syringe_volume",
    "title": "Gas volume measurement with a syringe",
    "discipline": "Thermophysics & Physical Chemistry",
    "robot": "dual-dexterous",
    "robotModel": "Franka Panda + Wonik Allegro Hand",
    "testPointCount": 6,
    "objective": "The bottle is upright and connected to the syringe. Its suspended powder cup is dry. The blue marker indicates the starting reading once aligned, and the unlocked red marker indicates the final reading after the piston settles.",
    "steps": [
      "Brace the cradle and slide the blue marker to the starting piston reading.",
      "Brace the cradle and tilt the handle to release the powder into the liquid.",
      "Bring the cradle upright, release the apparatus, and observe the freely moving piston.",
      "Wait for the piston to settle and read it without touching it. Slide the red marker to that reading.",
      "Steady the reading rail and engage the red marker lock.",
      "Withdraw both hands. Confirm the cradle stays upright and the locked red marker stays aligned, then record the volume difference between the markers."
    ],
    "assetIds": [
      "lab_026",
      "016_dual_arm_lift_base_linak_lc3",
      "068_gas_syringe_reaction_apparatus_100ml"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/024_gas_volume_measurement_with_a_syringe/overview.mp4"),
    "demoPoster": atlasMedia("tasks/024_gas_volume_measurement_with_a_syringe/overview.jpg"),
    "durationSeconds": 30.83,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/024_gas_volume_measurement_with_a_syringe/four_views.mp4"),
        "poster": atlasMedia("tasks/024_gas_volume_measurement_with_a_syringe/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "033_gas_syringe_volume",
      "title": "Measure the volume of gas produced in a closed apparatus",
      "html": "<p>The bottle is upright and connected to the syringe. Its suspended powder cup is dry. The blue marker indicates the starting reading once aligned, and the unlocked red marker indicates the final reading after the piston settles.</p>\n<ol>\n<li>Brace the cradle and slide the blue marker to the starting piston reading.</li>\n<li>Brace the cradle and tilt the handle to release the powder into the liquid.</li>\n<li>Bring the cradle upright, release the apparatus, and observe the freely moving piston.</li>\n<li>Wait for the piston to settle and read it without touching it. Slide the red marker to that reading.</li>\n<li>Steady the reading rail and engage the red marker lock.</li>\n<li>Withdraw both hands. Confirm the cradle stays upright and the locked red marker stays aligned, then record the volume difference between the markers.</li>\n</ol>\n"
    },
    "atlasId": "024"
  },
  {
    "id": "boyle_isothermal",
    "title": "Boyle's law at constant temperature",
    "discipline": "Thermophysics & Physical Chemistry",
    "robot": "dual-gripper",
    "robotModel": "ARX X5",
    "testPointCount": 4,
    "objective": "The connected syringe starts at 50 mL with the air at room temperature. The gauge displays pressure relative to the atmosphere. For absolute pressure, add the lab's atmospheric pressure of 101.3 kPa to the gauge reading. Include 1.03 mL of tubing volume when calculating total air volume.",
    "steps": [
      "Brace the syringe base at both pads and record the stable 50 mL reading.",
      "Keep both pads braced, compress the syringe to 35 mL and wait for the pressure to settle.",
      "Keep both pads braced and compress further to 25 mL. Record the stabilized pressure.",
      "Ease off the plunger and withdraw both arms. Check that the syringe returns to its starting reading and compare the three absolute pressures against inverse total volume."
    ],
    "assetIds": [
      "lab_025",
      "016_dual_arm_lift_base_linak_lc3",
      "pasco_td8596a_60ml",
      "wika_11110_160_1_6bar"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/025_boyles_law_at_constant_temperature/overview.mp4"),
    "demoPoster": atlasMedia("tasks/025_boyles_law_at_constant_temperature/overview.jpg"),
    "durationSeconds": 94.79,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/025_boyles_law_at_constant_temperature/four_views.mp4"),
        "poster": atlasMedia("tasks/025_boyles_law_at_constant_temperature/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "037_boyle_isothermal",
      "title": "Compare the pressure and volume of sealed air",
      "html": "<p>The connected syringe starts at 50 mL with the air at room temperature. The gauge displays pressure relative to the atmosphere. For absolute pressure, add the lab's atmospheric pressure of 101.3 kPa to the gauge reading. Include 1.03 mL of tubing volume when calculating total air volume.</p>\n<ol>\n<li>Brace the syringe base at both pads and record the stable 50 mL reading.</li>\n<li>Keep both pads braced, compress the syringe to 35 mL and wait for the pressure to settle.</li>\n<li>Keep both pads braced and compress further to 25 mL. Record the stabilized pressure.</li>\n<li>Ease off the plunger and withdraw both arms. Check that the syringe returns to its starting reading and compare the three absolute pressures against inverse total volume.</li>\n</ol>\n"
    },
    "atlasId": "025"
  },
  {
    "id": "ammonia_fountain",
    "title": "Ammonia fountain",
    "discipline": "Thermophysics & Physical Chemistry",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "testPointCount": 8,
    "objective": "This is a simulation. A clamped collection flask has an open neck. Two prepared solid reagents, a scoop, the gas generator and its straight-tube stopper are on the bench. The test strip starts dry beside a wetting dish. The fountain stopper has an orange starter bulb. The inlet tube is out of the water and the stopcock is closed.",
    "steps": [
      "Use the scoop to transfer both prepared solids into the gas generator. Return the scoop to the bench.",
      "Seat the straight-tube stopper in the generator and mix the solids by rocking the flask.",
      "Guide the straight outlet into the neck of the inverted flask and hold it in position to collect gas.",
      "Wet the test-strip tip. With the generator outlet still in place, hold the wet tip near the flask neck until it turns blue. Set the strip aside and withdraw the generator outlet before inserting the fountain stopper.",
      "Insert and press the two-hole fountain stopper into the flask neck from below. Release it once it holds.",
      "Place the intake tube in the water beaker and release it with the opening below the waterline.",
      "With the stopper seated and the intake still underwater, open the stopcock and let go of it before squeezing the starter bulb.",
      "Squeeze the orange starter bulb and withdraw. Keep the valve open and the intake submerged while the jet develops and water collects in the flask. Allow about 25 simulated seconds."
    ],
    "assetIds": [
      "lab_006",
      "ammonia_fountain_apparatus",
      "001_beaker_low_form_250ml",
      "016_dual_arm_lift_base_linak_lc3",
      "erlenmeyer_flask_250ml"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/026_ammonia_fountain/overview.mp4"),
    "demoPoster": atlasMedia("tasks/026_ammonia_fountain/overview.jpg"),
    "durationSeconds": 202.54,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/026_ammonia_fountain/four_views.mp4"),
        "poster": atlasMedia("tasks/026_ammonia_fountain/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      },
      "closeup": {
        "src": atlasMedia("tasks/026_ammonia_fountain/closeup.mp4"),
        "poster": atlasMedia("tasks/026_ammonia_fountain/closeup.jpg"),
        "width": 1280,
        "height": 960
      }
    },
    "harborInstruction": {
      "directory": "044_ammonia_fountain",
      "title": "Create and observe the ammonia fountain",
      "html": "<p>This is a simulation. A clamped collection flask has an open neck. Two prepared solid reagents, a scoop, the gas generator and its straight-tube stopper are on the bench. The test strip starts dry beside a wetting dish. The fountain stopper has an orange starter bulb. The inlet tube is out of the water and the stopcock is closed.</p>\n<ol>\n<li>Use the scoop to transfer both prepared solids into the gas generator. Return the scoop to the bench.</li>\n<li>Seat the straight-tube stopper in the generator and mix the solids by rocking the flask.</li>\n<li>Guide the straight outlet into the neck of the inverted flask and hold it in position to collect gas.</li>\n<li>Wet the test-strip tip. With the generator outlet still in place, hold the wet tip near the flask neck until it turns blue. Set the strip aside and withdraw the generator outlet before inserting the fountain stopper.</li>\n<li>Insert and press the two-hole fountain stopper into the flask neck from below. Release it once it holds.</li>\n<li>Place the intake tube in the water beaker and release it with the opening below the waterline.</li>\n<li>With the stopper seated and the intake still underwater, open the stopcock and let go of it before squeezing the starter bulb.</li>\n<li>Squeeze the orange starter bulb and withdraw. Keep the valve open and the intake submerged while the jet develops and water collects in the flask. Allow about 25 simulated seconds.</li>\n</ol>\n"
    },
    "atlasId": "026"
  },
  {
    "id": "acid_base_titration",
    "title": "Acid–base titration",
    "discipline": "Analytical Chemistry & Separation",
    "robot": "dual-dexterous",
    "robotModel": "Franka Panda + Allegro Hand V4",
    "objective": "Measure the concentration of an unknown acid in one titration. The burette is clamped upright, filled with 0.1000 mol/L standard base, and primed. Its stopcock starts closed. The 1–10 mL pipette starts held, set to 5.00 mL, with an empty disposable tip fitted. The Erlenmeyer flask closest to the burette contains three drops of phenolphthalein. The open reagent bottle beside that flask contains the unknown acid. Choose how to use the two Panda arms and their Allegro hands.",
    "steps": [
      "Bring the pipette tip outlet above the center of the acid bottle opening. Check the alignment before lowering the tip into the acid.",
      "Press the pipette plunger to the first stop, immerse the tip, and let the plunger return slowly while the tip stays in the acid. Withdraw the tip once the plunger is at rest and the 5.00 mL sample is drawn.",
      "Bring the outlet of the loaded pipette tip over the center of the Erlenmeyer flask mouth. Continue when the flask can catch the expelled liquid.",
      "Dispense the sample into the Erlenmeyer flask and press through the pipette's second stop to blow out the remaining liquid. Check that the sample is in the flask and the pipette is empty before moving the flask.",
      "With the burette stopcock closed, move the Erlenmeyer flask so the burette's delivery tip is above the center of its mouth. Read the initial burette scale before adding any base.",
      "Gently mix the sample while adding base, keeping the flask where it can catch the drops. Near the endpoint, add base drop by drop and mix between additions. When the solution is pale pink, close the stopcock and let the colour persist for five consecutive simulated seconds. If the colour fades or you reopen the stopcock, start the observation again when the solution is pale pink and the stopcock is closed. Leave the stopcock closed and read the final burette scale."
    ],
    "assetIds": [
      "lab_005",
      "001_beaker_low_form_250ml",
      "001_beaker_low_form_pyrex_1000_100_100ml",
      "016_dual_arm_lift_base_linak_lc3",
      "erlenmeyer_flask_250ml",
      "glass_burette_50ml_with_stand",
      "030_glass_funnel_60deg_short_stem",
      "032_pipettor_10ml_with_tips",
      "028_push_dispenser_0p05ml",
      "reagent_bottle_250ml_gl45",
      "033_wash_bottle_250ml"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/027_acid_base_titration/overview.mp4"),
    "demoPoster": atlasMedia("tasks/027_acid_base_titration/overview.jpg"),
    "durationSeconds": 152.29,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/027_acid_base_titration/four_views.mp4"),
        "poster": atlasMedia("tasks/027_acid_base_titration/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "001_acid_base_titration",
      "title": "Acid–base titration",
      "html": "<p>Measure the concentration of an unknown acid in one titration. The burette is clamped upright, filled with 0.1000 mol/L standard base, and primed. Its stopcock starts closed. The 1–10 mL pipette starts held, set to 5.00 mL, with an empty disposable tip fitted. The Erlenmeyer flask closest to the burette contains three drops of phenolphthalein. The open reagent bottle beside that flask contains the unknown acid. Choose how to use the two Panda arms and their Allegro hands.</p>\n<ol>\n<li>Bring the pipette tip outlet above the center of the acid bottle opening. Check the alignment before lowering the tip into the acid.</li>\n<li>Press the pipette plunger to the first stop, immerse the tip, and let the plunger return slowly while the tip stays in the acid. Withdraw the tip once the plunger is at rest and the 5.00 mL sample is drawn.</li>\n<li>Bring the outlet of the loaded pipette tip over the center of the Erlenmeyer flask mouth. Continue when the flask can catch the expelled liquid.</li>\n<li>Dispense the sample into the Erlenmeyer flask and press through the pipette's second stop to blow out the remaining liquid. Check that the sample is in the flask and the pipette is empty before moving the flask.</li>\n<li>With the burette stopcock closed, move the Erlenmeyer flask so the burette's delivery tip is above the center of its mouth. Read the initial burette scale before adding any base.</li>\n<li>Gently mix the sample while adding base, keeping the flask where it can catch the drops. Near the endpoint, add base drop by drop and mix between additions. When the solution is pale pink, close the stopcock and let the colour persist for five consecutive simulated seconds. If the colour fades or you reopen the stopcock, start the observation again when the solution is pale pink and the stopcock is closed. Leave the stopcock closed and read the final burette scale.</li>\n</ol>\n<p>Before your final response, write a JSON object to <code>/workspace/titration_report.json</code> with two positive numbers. Set <code>base_delivered_ml</code> to the difference between your final and initial burette readings in mL. Set <code>acid_concentration_mol_l</code> to the acid concentration in mol/L, calculated as <code>0.1000 × base_delivered_ml / 5.00</code> for the 1:1 reaction. Round the concentration to the nearest 0.001 mol/L or give more digits. Step 6 requires the physical endpoint, both reported values and a calculation within 0.0005 mol/L of the value implied by your reported volume. The visual reading is recorded for review while its accuracy tolerance is being calibrated.</p>\n"
    },
    "testPointCount": 6,
    "atlasId": "027"
  },
  {
    "id": "centrifugal_separation",
    "title": "Centrifugal separation and recovery",
    "discipline": "Analytical Chemistry & Separation",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "The closed sample tube starts in rack slot A3 with a pellet and wash liquid. The rotor lid is open. Slot 7 holds a sealed counterweight tube and slot 1 is empty. The pipettor already has a fresh tip and is set to 4.50 mL. The empty waste tube is in rack slot C5.",
    "steps": [
      "Tare the balance with the empty weighing cup in place and confirm it reads zero.",
      "Gently rock the sealed sample back and forth in the same plane through four cycles. Tilt the tube past 34° from upright in each direction to resuspend the pellet.",
      "Release the tube in the weighing cup and let the reading settle for three simulated seconds. Check that the mass matches the counterweight.",
      "Seat the sample tube in rotor slot 1, opposite the counterweight, and release it.",
      "Close the rotor lid until latched.",
      "Use START to begin the preset 3000 rpm, 5-second program.",
      "Leave the lid closed and wait until the cycle ends.",
      "After the rotor stops, press OPEN and raise the lid fully.",
      "Remove the sample tube and set it back in rack slot A3.",
      "Unscrew the sample cap and set it aside.",
      "Use the fitted tip to draw 4.50 mL of supernatant from the sample tube, keeping the tip in the liquid and clear of the pellet.",
      "Dispense the supernatant into the waste tube, leaving the pellet in the sample tube.",
      "Eject the used tip into the disposal box.",
      "Put the pipettor back in its stand and release it.",
      "Screw the cap back on the sample tube.",
      "Place the sealed tube in recovery slot A2 and release it.",
      "Close and latch the rotor lid. Release the lid, leave the sealed tube in the recovery rack, and wait two simulated seconds."
    ],
    "assetIds": [
      "lab_036",
      "001_beaker_low_form_20ml",
      "034_clinical_centrifuge_15ml",
      "035_conical_centrifuge_tube_15ml",
      "005_conical_tube_rack_belart_f18722_15ml",
      "016_dual_arm_lift_base_linak_lc3",
      "024_electronic_balance_kern_eha_500_2",
      "032_pipettor_10ml_finntip_150mm",
      "036_sharps_container_citotest_5600_0023_1l"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/028_centrifugal_separation_and_recovery/overview.mp4"),
    "demoPoster": atlasMedia("tasks/028_centrifugal_separation_and_recovery/overview.jpg"),
    "durationSeconds": 271.58,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/028_centrifugal_separation_and_recovery/four_views.mp4"),
        "poster": atlasMedia("tasks/028_centrifugal_separation_and_recovery/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "005_centrifugal_separation",
      "title": "Resuspend, centrifuge and recover a sealed sample",
      "html": "<p>The closed sample tube starts in rack slot A3 with a pellet and wash liquid. The rotor lid is open. Slot 7 holds a sealed counterweight tube and slot 1 is empty. The pipettor already has a fresh tip and is set to 4.50 mL. The empty waste tube is in rack slot C5.</p>\n<ol>\n<li>Tare the balance with the empty weighing cup in place and confirm it reads zero.</li>\n<li>Gently rock the sealed sample back and forth in the same plane through four cycles. Tilt the tube past 34° from upright in each direction to resuspend the pellet.</li>\n<li>Release the tube in the weighing cup and let the reading settle for three simulated seconds. Check that the mass matches the counterweight.</li>\n<li>Seat the sample tube in rotor slot 1, opposite the counterweight, and release it.</li>\n<li>Close the rotor lid until latched.</li>\n<li>Use START to begin the preset 3000 rpm, 5-second program.</li>\n<li>Leave the lid closed and wait until the cycle ends.</li>\n<li>After the rotor stops, press OPEN and raise the lid fully.</li>\n<li>Remove the sample tube and set it back in rack slot A3.</li>\n<li>Unscrew the sample cap and set it aside.</li>\n<li>Use the fitted tip to draw 4.50 mL of supernatant from the sample tube, keeping the tip in the liquid and clear of the pellet.</li>\n<li>Dispense the supernatant into the waste tube, leaving the pellet in the sample tube.</li>\n<li>Eject the used tip into the disposal box.</li>\n<li>Put the pipettor back in its stand and release it.</li>\n<li>Screw the cap back on the sample tube.</li>\n<li>Place the sealed tube in recovery slot A2 and release it.</li>\n<li>Close and latch the rotor lid. Release the lid, leave the sealed tube in the recovery rack, and wait two simulated seconds.</li>\n</ol>\n"
    },
    "testPointCount": 17,
    "atlasId": "028"
  },
  {
    "id": "p105_flame_test",
    "title": "Sodium and potassium flame colors",
    "discipline": "Analytical Chemistry & Separation",
    "robot": "single-gripper",
    "robotModel": "KUKA LBR iiwa14 + WSG50",
    "objective": "Use the platinum loop, the labelled samples, the spirit lamp and the fixed cobalt glass. Compare each sample flame with the clean loop flame. Report the colours and which observation used the cobalt glass. Return the loop to its rack at the end.",
    "steps": [
      "Grip the wire loop by its glass handle and lift it from the rack.",
      "Heat the clean loop in the outer flame until the colour is steady. Record this baseline before dipping the loop.",
      "Dip the platinum ring into the sodium sample, keeping the glass handle dry. Heat the ring in the outer flame and observe its colour.",
      "Wash the ring in the labelled cleaning solution, then reheat it in the outer flame until the baseline colour returns.",
      "Dip the ring into the potassium sample and heat it in the outer flame. Use right_arm to observe its colour through the fixed cobalt glass. Keep the glass handle dry.",
      "Set the loop back on the rack, release it and move the gripper away."
    ],
    "assetIds": [
      "lab_008",
      "001_beaker_low_form_25ml",
      "cobalt_glass_plate",
      "kuka_lc3_pedestal",
      "platinum_loop",
      "spirit_lamp_60ml",
      "wire_rest"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/029_sodium_and_potassium_flame_colors/overview.mp4"),
    "demoPoster": atlasMedia("tasks/029_sodium_and_potassium_flame_colors/overview.jpg"),
    "durationSeconds": 39.58,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/029_sodium_and_potassium_flame_colors/four_views.mp4"),
        "poster": atlasMedia("tasks/029_sodium_and_potassium_flame_colors/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "009_flame_test",
      "title": "Identify sodium and potassium by flame color",
      "html": "<p>Use the platinum loop, the labelled samples, the spirit lamp and the fixed cobalt glass. Compare each sample flame with the clean loop flame. Report the colours and which observation used the cobalt glass. Return the loop to its rack at the end.</p>\n<ol>\n<li>Grip the wire loop by its glass handle and lift it from the rack.</li>\n<li>Heat the clean loop in the outer flame until the colour is steady. Record this baseline before dipping the loop.</li>\n<li>Dip the platinum ring into the sodium sample, keeping the glass handle dry. Heat the ring in the outer flame and observe its colour.</li>\n<li>Wash the ring in the labelled cleaning solution, then reheat it in the outer flame until the baseline colour returns.</li>\n<li>Dip the ring into the potassium sample and heat it in the outer flame. Use <code>right_arm</code> to observe its colour through the fixed cobalt glass. Keep the glass handle dry.</li>\n<li>Set the loop back on the rack, release it and move the gripper away.</li>\n</ol>\n"
    },
    "testPointCount": 6,
    "atlasId": "029"
  },
  {
    "id": "p107_iron_ion_test",
    "title": "Iron ion color test",
    "discipline": "Analytical Chemistry & Separation",
    "robot": "single-gripper",
    "robotModel": "Kinova Gen3 + WSG50",
    "objective": "Prepare both labeled tubes from the matching labeled sample cups. Add the same number of drops of the simulated test solution to each tube and compare their colors. Use the loaded scene and record your observation in your final response.",
    "steps": [
      "Pour the 5 mL iron(III) sample into its matching tube and put the cup back upright.",
      "Pour the 5 mL iron(II) sample into its matching tube and put the cup back upright.",
      "With both tubes prepared, squeeze and release the dropper bulb with its tip in the reagent bottle to draw up enough for six drops.",
      "Hold the tip above the iron(III) tube. Dispense three drops and make sure each reaches the liquid before moving to the second tube.",
      "Add three drops of test solution to the iron(II) tube with the tip clear of the rim.",
      "Return the dropper to the bottle and release it. Let the tube colours settle for two simulated seconds, then compare them."
    ],
    "assetIds": [
      "lab_013",
      "001_beaker_low_form_25ml",
      "dropper_bottle_50ml",
      "test_tube_18x150mm",
      "005_test_tube_rack_32_place_18mm"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/030_iron_ion_color_test/overview.mp4"),
    "demoPoster": atlasMedia("tasks/030_iron_ion_color_test/overview.jpg"),
    "durationSeconds": 119.21,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/030_iron_ion_color_test/four_views.mp4"),
        "poster": atlasMedia("tasks/030_iron_ion_color_test/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "014_iron_ion_test",
      "title": "Distinguish iron(III) from iron(II)",
      "html": "<p>Prepare both labeled tubes from the matching labeled sample cups. Add the same number of drops of the simulated test solution to each tube and compare their colors. Use the loaded scene and record your observation in your final response.</p>\n<ol>\n<li>Pour the 5 mL iron(III) sample into its matching tube and put the cup back upright.</li>\n<li>Pour the 5 mL iron(II) sample into its matching tube and put the cup back upright.</li>\n<li>With both tubes prepared, squeeze and release the dropper bulb with its tip in the reagent bottle to draw up enough for six drops.</li>\n<li>Hold the tip above the iron(III) tube. Dispense three drops and make sure each reaches the liquid before moving to the second tube.</li>\n<li>Add three drops of test solution to the iron(II) tube with the tip clear of the rim.</li>\n<li>Return the dropper to the bottle and release it. Let the tube colours settle for two simulated seconds, then compare them.</li>\n</ol>\n"
    },
    "testPointCount": 6,
    "atlasId": "030"
  },
  {
    "id": "jar_test_floc_settling",
    "title": "Jar test and floc settling",
    "discipline": "Analytical Chemistry & Separation",
    "robot": "dual-dexterous",
    "robotModel": "Tianji M6 CCS + Wuji Hand 2.2",
    "objective": "The JLT 6 has two high-form beakers containing the same kaolin suspension. The control already contains its 2 mL water addition. The small cup holds 2 mL alum solution. The test jar starts in the forward loading position, and the paddle over it starts raised.",
    "steps": [
      "Lift the small cup and pour the alum down the inside wall of the test jar.",
      "Set the empty small cup back upright and release it.",
      "Move the test jar to the center of its numbered station.",
      "Lower the raised paddle to working height.",
      "Move clear of the paddles and press SET to start the mixing program.",
      "Keep the paddles in the jars. Run the fast stage at 120 rpm for about 5 seconds.",
      "Lower the setting to 30 rpm and mix for about 10 seconds while the timed slow stage finishes.",
      "Wait for the two paddles to stop.",
      "Leave both jars undisturbed for 5 seconds with the paddles at working height. Watch the settling.",
      "Lift either paddle until it locks in its raised position, then release it.",
      "Lift the other paddle to its raised lock and release it.",
      "Turn on the instrument's observation backlight.",
      "Withdraw the hands. Describe the difference in supernatant and sediment between samples."
    ],
    "assetIds": [
      "lab_026",
      "001_beaker_low_form_25ml",
      "001_beaker_tall_form_1000ml_105mm",
      "016_dual_arm_lift_base_linak_lc3",
      "060_velp_jlt6_f105a0109"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/031_jar_test_and_floc_settling/overview.mp4"),
    "demoPoster": atlasMedia("tasks/031_jar_test_and_floc_settling/overview.jpg"),
    "durationSeconds": 112.46,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/031_jar_test_and_floc_settling/four_views.mp4"),
        "poster": atlasMedia("tasks/031_jar_test_and_floc_settling/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "015_jar_test_floc_settling",
      "title": "Compare floc settling in two jars",
      "html": "<p>The JLT 6 has two high-form beakers containing the same kaolin suspension. The control already contains its 2 mL water addition. The small cup holds 2 mL alum solution. The test jar starts in the forward loading position, and the paddle over it starts raised.</p>\n<ol>\n<li>Lift the small cup and pour the alum down the inside wall of the test jar.</li>\n<li>Set the empty small cup back upright and release it.</li>\n<li>Move the test jar to the center of its numbered station.</li>\n<li>Lower the raised paddle to working height.</li>\n<li>Move clear of the paddles and press SET to start the mixing program.</li>\n<li>Keep the paddles in the jars. Run the fast stage at 120 rpm for about 5 seconds.</li>\n<li>Lower the setting to 30 rpm and mix for about 10 seconds while the timed slow stage finishes.</li>\n<li>Wait for the two paddles to stop.</li>\n<li>Leave both jars undisturbed for 5 seconds with the paddles at working height. Watch the settling.</li>\n<li>Lift either paddle until it locks in its raised position, then release it.</li>\n<li>Lift the other paddle to its raised lock and release it.</li>\n<li>Turn on the instrument's observation backlight.</li>\n<li>Withdraw the hands. Describe the difference in supernatant and sediment between samples.</li>\n</ol>\n"
    },
    "testPointCount": 13,
    "atlasId": "031"
  },
  {
    "id": "uvvis_standard_curve",
    "title": "UV–Vis standard point and unknown sample",
    "discipline": "Analytical Chemistry & Separation",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "The spectrophotometer is set to 525 nm. Blank correction is complete. The first standard, S1, was 10 mg/L and read 0.140 A. The second standard S2 is 20 mg/L and starts in the open sample chamber. Unknown U starts in slot 6. Use the Panda arms to measure both cuvettes.",
    "steps": [
      "Close the sample chamber over S2.",
      "Press and release the measurement button. Keep the chamber closed until the S2 reading appears.",
      "Open the lid after the S2 reading appears.",
      "Move S2 into rack slot 2 and release it.",
      "Take U from slot 6, insert it into the instrument and release it.",
      "Close the chamber over U.",
      "Press and release the measurement button again. Keep the chamber closed until the U reading appears.",
      "Open the lid after the U reading appears.",
      "Put U back in slot 6 and release it. Leave S2 in slot 2 and the lid open."
    ],
    "assetIds": [
      "lab_035",
      "053_cuvette_rack_brand_759500_16cell",
      "016_dual_arm_lift_base_linak_lc3",
      "047_franka_pcr_narrow_fingertip",
      "052_quartz_cuvette_10mm",
      "051_uvvis_spectrophotometer_jenway_7305"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/032_uv_vis_standard_point_and_unknown_sample/overview.mp4"),
    "demoPoster": atlasMedia("tasks/032_uv_vis_standard_point_and_unknown_sample/overview.jpg"),
    "durationSeconds": 136.71,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/032_uv_vis_standard_point_and_unknown_sample/four_views.mp4"),
        "poster": atlasMedia("tasks/032_uv_vis_standard_point_and_unknown_sample/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "031_uvvis_standard_curve",
      "title": "UV–Vis standard curve and unknown sample",
      "html": "<p>The spectrophotometer is set to 525 nm. Blank correction is complete. The first standard, S1, was 10 mg/L and read 0.140 A. The second standard S2 is 20 mg/L and starts in the open sample chamber. Unknown U starts in slot 6. Use the Panda arms to measure both cuvettes.</p>\n<ol>\n<li>Close the sample chamber over S2.</li>\n<li>Press and release the measurement button. Keep the chamber closed until the S2 reading appears.</li>\n<li>Open the lid after the S2 reading appears.</li>\n<li>Move S2 into rack slot 2 and release it.</li>\n<li>Take U from slot 6, insert it into the instrument and release it.</li>\n<li>Close the chamber over U.</li>\n<li>Press and release the measurement button again. Keep the chamber closed until the U reading appears.</li>\n<li>Open the lid after the U reading appears.</li>\n<li>Put U back in slot 6 and release it. Leave S2 in slot 2 and the lid open.</li>\n</ol>\n<p>Report both measured absorbances. Use the two standard points to estimate the concentration of U.</p>\n"
    },
    "testPointCount": 9,
    "atlasId": "032"
  },
  {
    "id": "buffer_ph_adjustment",
    "title": "Buffer pH adjustment and dilution",
    "discipline": "Preparative & Reaction Chemistry",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "The beaker holds 60 mL of premixed buffer at pH 6.80. The stirrer is running and the calibrated pH electrode is immersed. A calibrated dispenser, wash bottle, funnel, 100 mL flask and matching stopper are on the bench. Use the two Panda arms to adjust the pH to 7.00 and finish the preparation.",
    "steps": [
      "Lift the dispenser out of its stand.",
      "Deliver one 0.05 mL dose into the stirred buffer. Let the plunger return and wait for the immersed electrode to show a stable pH of 7.00.",
      "Return the dispenser to its stand and release it.",
      "Press the stirrer's stop control.",
      "Lift the electrode clear of the beaker and set it in its holder.",
      "Pour the buffer through the funnel into the volumetric flask and let the original beaker drain.",
      "Add water through the funnel, stop squeezing the wash bottle near the 100 mL mark, and let the liquid settle before reading the mark at eye level.",
      "Remove the funnel and press the stopper into the flask neck.",
      "Invert the sealed flask once and bring it back upright with the stopper still seated."
    ],
    "assetIds": [
      "lab_026",
      "001_beaker_low_form_pyrex_1000_100_100ml",
      "016_dual_arm_lift_base_linak_lc3",
      "030_glass_funnel_60deg_short_stem",
      "049_magnetic_stirrer_lab_disc",
      "050_ph_electrode_with_holder",
      "028_push_dispenser_0p05ml",
      "048_volumetric_flask_100ml",
      "033_wash_bottle_250ml"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/033_buffer_ph_adjustment_and_dilution/overview.mp4"),
    "demoPoster": atlasMedia("tasks/033_buffer_ph_adjustment_and_dilution/overview.jpg"),
    "durationSeconds": 259.21,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/033_buffer_ph_adjustment_and_dilution/four_views.mp4"),
        "poster": atlasMedia("tasks/033_buffer_ph_adjustment_and_dilution/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "004_buffer_ph_adjustment",
      "title": "Buffer pH adjustment and volumetric filling",
      "html": "<p>The beaker holds 60 mL of premixed buffer at pH 6.80. The stirrer is running and the calibrated pH electrode is immersed. A calibrated dispenser, wash bottle, funnel, 100 mL flask and matching stopper are on the bench. Use the two Panda arms to adjust the pH to 7.00 and finish the preparation.</p>\n<ol>\n<li>Lift the dispenser out of its stand.</li>\n<li>Deliver one 0.05 mL dose into the stirred buffer. Let the plunger return and wait for the immersed electrode to show a stable pH of 7.00.</li>\n<li>Return the dispenser to its stand and release it.</li>\n<li>Press the stirrer's stop control.</li>\n<li>Lift the electrode clear of the beaker and set it in its holder.</li>\n<li>Pour the buffer through the funnel into the volumetric flask and let the original beaker drain.</li>\n<li>Add water through the funnel, stop squeezing the wash bottle near the 100 mL mark, and let the liquid settle before reading the mark at eye level.</li>\n<li>Remove the funnel and press the stopper into the flask neck.</li>\n<li>Invert the sealed flask once and bring it back upright with the stopper still seated.</li>\n</ol>\n<p>Report the stabilized pH and final filled volume.</p>\n"
    },
    "testPointCount": 9,
    "atlasId": "033"
  },
  {
    "id": "p098_copper_aqua_complex",
    "title": "Copper ion hydration and dissolution",
    "discipline": "Preparative & Reaction Chemistry",
    "robot": "single-gripper",
    "robotModel": "SO-101",
    "objective": "Two cups hold 0.120 g each of anhydrous copper sulfate and quartz sand. Two matching water cups hold 8.00 mL each. Match the cups to the labelled tubes and compare how the two samples behave in water.",
    "steps": [
      "Transfer the dry copper sulfate to its tube. Keep both tubes seated throughout the experiment.",
      "Transfer the dry sand to the other tube. Pause to compare the two dry samples in the rack before adding water.",
      "Add the matching water to the copper sulfate tube. Watch its colour and wait for the dry grains to dissolve before adding water to the second tube.",
      "Add the matching water to the sand tube. Watch for any change in the grains and the water above them.",
      "Return the cups upright to their starting positions and keep the tubes seated. Hold both mixtures steady and report what happened to the colour and solid material in each tube."
    ],
    "assetIds": [
      "lab_012",
      "001_beaker_low_form_20ml",
      "test_tube_18x150mm",
      "005_test_tube_rack_32_place_18mm"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/034_copper_ion_hydration_and_dissolution/overview.mp4"),
    "demoPoster": atlasMedia("tasks/034_copper_ion_hydration_and_dissolution/overview.jpg"),
    "durationSeconds": 130.67,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/034_copper_ion_hydration_and_dissolution/four_views.mp4"),
        "poster": atlasMedia("tasks/034_copper_ion_hydration_and_dissolution/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "007_copper_aqua_complex",
      "title": "Compare copper sulfate and sand in water",
      "html": "<p>Two cups hold 0.120 g each of anhydrous copper sulfate and quartz sand. Two matching water cups hold 8.00 mL each. Match the cups to the labelled tubes and compare how the two samples behave in water.</p>\n<ol>\n<li>Transfer the dry copper sulfate to its tube. Keep both tubes seated throughout the experiment.</li>\n<li>Transfer the dry sand to the other tube. Pause to compare the two dry samples in the rack before adding water.</li>\n<li>Add the matching water to the copper sulfate tube. Watch its colour and wait for the dry grains to dissolve before adding water to the second tube.</li>\n<li>Add the matching water to the sand tube. Watch for any change in the grains and the water above them.</li>\n<li>Return the cups upright to their starting positions and keep the tubes seated. Hold both mixtures steady and report what happened to the colour and solid material in each tube.</li>\n</ol>\n"
    },
    "testPointCount": 5,
    "atlasId": "034"
  },
  {
    "id": "volumetric_saline_100ml",
    "title": "Volumetric preparation of saline",
    "discipline": "Preparative & Reaction Chemistry",
    "robot": "single-dexterous",
    "robotModel": "Tianji M6 CCS + Wuji Hand 2.2",
    "testPointCount": 16,
    "objective": "The beaker starts with 1.000 g of dry sodium chloride. The wash bottle and the separate water cup contain deionized water. The short-stem funnel starts seated over the empty 100 mL flask. Use the right M6 arm and its dexterous Wuji hand to prepare a uniform saline solution. Use the finished area at the front of the bench for the filled flask.",
    "steps": [
      "Use the wash bottle to add 40 mL of deionized water to the weighed salt in the beaker and wait for the level to settle.",
      "Stir with the submerged glass rod in one direction for at least four turns, until the salt dissolves.",
      "Keep hold of the rod and rinse its wetted end in the separate rinsing beaker.",
      "Return the glass rod to its upright rest and release it.",
      "Pour the main solution through the funnel into the flask.",
      "Rinse the original beaker with 4 mL of water and transfer that washing through the funnel.",
      "Repeat the 4 mL beaker rinse and transfer the second washing through the funnel.",
      "Pour the rod washings through the funnel into the flask.",
      "Use the wash bottle to rinse the funnel with a 3 mL dose of deionized water.",
      "Bring the liquid to about 5 mm below the mark. This can continue directly from the funnel rinse. Release the wash bottle and let the funnel drain.",
      "Let the funnel drain, then lift it out and release it on the second stand.",
      "Draw clean water from the separate water cup with the Pasteur dropper. Refill the dropper as needed for the final addition.",
      "Add water drop by drop. Stop when the bottom of the meniscus aligns with the mark at eye level. Let the reading settle.",
      "Place the stopper into the flask neck and press it in.",
      "Keep hold of the sealed flask and make six complete inversions, returning it upright each time.",
      "Set the flask upright at the front finished area and release it."
    ],
    "assetIds": [
      "lab_023",
      "001_beaker_low_form_pyrex_1000_100_100ml",
      "030_glass_funnel_60deg_short_stem",
      "006_glass_stirring_rod_mbl_srf384",
      "069_pasteur_dropper_150mm",
      "saline_bench_rests",
      "023_stirring_rod_rest_upright_6mm",
      "048_volumetric_flask_100ml",
      "033_wash_bottle_250ml"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/035_volumetric_preparation_of_saline/overview.mp4"),
    "demoPoster": atlasMedia("tasks/035_volumetric_preparation_of_saline/overview.jpg"),
    "durationSeconds": 290.71,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/035_volumetric_preparation_of_saline/four_views.mp4"),
        "poster": atlasMedia("tasks/035_volumetric_preparation_of_saline/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "025_volumetric_saline_100ml",
      "title": "Prepare 100 mL of saline",
      "html": "<p>The beaker starts with 1.000 g of dry sodium chloride. The wash bottle and the separate water cup contain deionized water. The short-stem funnel starts seated over the empty 100 mL flask. Use the right M6 arm and its dexterous Wuji hand to prepare a uniform saline solution. Use the finished area at the front of the bench for the filled flask.</p>\n<ol>\n<li>Use the wash bottle to add 40 mL of deionized water to the weighed salt in the beaker and wait for the level to settle.</li>\n<li>Stir with the submerged glass rod in one direction for at least four turns, until the salt dissolves.</li>\n<li>Keep hold of the rod and rinse its wetted end in the separate rinsing beaker.</li>\n<li>Return the glass rod to its upright rest and release it.</li>\n<li>Pour the main solution through the funnel into the flask.</li>\n<li>Rinse the original beaker with 4 mL of water and transfer that washing through the funnel.</li>\n<li>Repeat the 4 mL beaker rinse and transfer the second washing through the funnel.</li>\n<li>Pour the rod washings through the funnel into the flask.</li>\n<li>Use the wash bottle to rinse the funnel with a 3 mL dose of deionized water.</li>\n<li>Bring the liquid to about 5 mm below the mark. This can continue directly from the funnel rinse. Release the wash bottle and let the funnel drain.</li>\n<li>Let the funnel drain, then lift it out and release it on the second stand.</li>\n<li>Draw clean water from the separate water cup with the Pasteur dropper. Refill the dropper as needed for the final addition.</li>\n<li>Add water drop by drop. Stop when the bottom of the meniscus aligns with the mark at eye level. Let the reading settle.</li>\n<li>Place the stopper into the flask neck and press it in.</li>\n<li>Keep hold of the sealed flask and make six complete inversions, returning it upright each time.</li>\n<li>Set the flask upright at the front finished area and release it.</li>\n</ol>\n<p>Report the final volume and calculated concentration.</p>\n"
    },
    "atlasId": "035"
  },
  {
    "id": "p036_silicic_acid_metered",
    "title": "Metered silicic acid preparation",
    "discipline": "Preparative & Reaction Chemistry",
    "robot": "dual-gripper",
    "robotModel": "ARX X5",
    "objective": "Use the labelled stock, dedicated trim droppers, mixing cup, measuring cylinders, test tube, and rack. Use the bottom of the meniscus for each volume reading. The visible colour change is the cue to stop adding acid.",
    "steps": [
      "Measure 4.0 mL of silicate stock in its cylinder. Use its trim dropper if needed. Read the settled meniscus with the cylinder upright.",
      "Measure 8.0 mL of water in its own cylinder. Read the settled meniscus with the cylinder upright.",
      "Transfer both measured portions into the mixing cup and mix them.",
      "Measure a 4.5 mL aliquot of the diluted mixture in the sample cylinder and let its meniscus settle.",
      "Transfer the measured aliquot from the cylinder into the test tube.",
      "Add two drops of indicator and observe the sample turn red before adding acid.",
      "Add acid dropwise while agitating the tube. Stop when the red fades.",
      "Set the test tube upright in the rack to form a gel. Return the vessels upright to their starting places and give the tube 14 simulated seconds undisturbed before noting the final appearance."
    ],
    "assetIds": [
      "lab_014",
      "001_beaker_low_form_25ml",
      "dropper_bottle_50ml",
      "016_dual_arm_lift_base_linak_lc3",
      "graduated_cylinder_10ml",
      "test_tube_18x150mm",
      "005_test_tube_rack_32_place_18mm"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/036_metered_silicic_acid_preparation/overview.mp4"),
    "demoPoster": atlasMedia("tasks/036_metered_silicic_acid_preparation/overview.jpg"),
    "durationSeconds": 292.25,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/036_metered_silicic_acid_preparation/four_views.mp4"),
        "poster": atlasMedia("tasks/036_metered_silicic_acid_preparation/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "026_silicic_acid_metered",
      "title": "Prepare a measured silicic-acid gel sample",
      "html": "<p>Use the labelled stock, dedicated trim droppers, mixing cup, measuring cylinders, test tube, and rack. Use the bottom of the meniscus for each volume reading. The visible colour change is the cue to stop adding acid.</p>\n<ol>\n<li>Measure 4.0 mL of silicate stock in its cylinder. Use its trim dropper if needed. Read the settled meniscus with the cylinder upright.</li>\n<li>Measure 8.0 mL of water in its own cylinder. Read the settled meniscus with the cylinder upright.</li>\n<li>Transfer both measured portions into the mixing cup and mix them.</li>\n<li>Measure a 4.5 mL aliquot of the diluted mixture in the sample cylinder and let its meniscus settle.</li>\n<li>Transfer the measured aliquot from the cylinder into the test tube.</li>\n<li>Add two drops of indicator and observe the sample turn red before adding acid.</li>\n<li>Add acid dropwise while agitating the tube. Stop when the red fades.</li>\n<li>Set the test tube upright in the rack to form a gel. Return the vessels upright to their starting places and give the tube 14 simulated seconds undisturbed before noting the final appearance.</li>\n</ol>\n"
    },
    "testPointCount": 8,
    "atlasId": "036"
  },
  {
    "id": "sodium_chloride_solution",
    "title": "Sodium chloride solution by mass fraction",
    "discipline": "Preparative & Reaction Chemistry",
    "robot": "dual-gripper",
    "robotModel": "KUKA LBR iiwa14",
    "testPointCount": 10,
    "objective": "Use the balance and graduated cylinders to make a 6% sodium chloride stock by mass, then dilute half of it to 3% by mass. Finish by placing the two solutions in their matching labeled bottles and describe what you prepared.",
    "steps": [
      "Tare the balance with its empty weighing boat. Open the salt bottle.",
      "Scoop salt into the boat and let the 3.00 g balance reading settle for three simulated seconds.",
      "Transfer the weighed salt from the boat into the stock beaker. Close the salt bottle.",
      "Measure 47 mL of water in the water cylinder. Read the settled meniscus with the cylinder upright.",
      "Add the measured water to the stock beaker and stir to dissolve the salt.",
      "Measure 25 g of stock using the stock cylinder. This corresponds to about 24 mL. Read the settled meniscus with the cylinder upright.",
      "Transfer the measured stock to the dilution beaker.",
      "Measure 25 mL of water in the water cylinder. Read the settled meniscus with the cylinder upright.",
      "Add that water to the dilution beaker and stir to mix.",
      "Transfer each finished solution into its matching upright bottle. Seat both stoppers, release them and leave the bottles still to observe the products."
    ],
    "assetIds": [
      "lab_007",
      "001_beaker_low_form_250ml",
      "024_electronic_balance_kern_eha_500_2",
      "006_glass_stirring_rod_6x200mm",
      "graduated_cylinder_50ml",
      "kuka_lc3_pedestal",
      "reagent_bottle_100ml",
      "salt_reagent_bottle_ground_stop_500ml",
      "spoon_spatula_180mm",
      "weighing_boat_85ml"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/037_sodium_chloride_solution_by_mass_fraction/overview.mp4"),
    "demoPoster": atlasMedia("tasks/037_sodium_chloride_solution_by_mass_fraction/overview.jpg"),
    "durationSeconds": 292.04,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/037_sodium_chloride_solution_by_mass_fraction/four_views.mp4"),
        "poster": atlasMedia("tasks/037_sodium_chloride_solution_by_mass_fraction/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "035_sodium_chloride_solution",
      "title": "Prepare a sodium chloride stock and dilution",
      "html": "<p>Use the balance and graduated cylinders to make a 6% sodium chloride stock by mass, then dilute half of it to 3% by mass. Finish by placing the two solutions in their matching labeled bottles and describe what you prepared.</p>\n<ol>\n<li>Tare the balance with its empty weighing boat. Open the salt bottle.</li>\n<li>Scoop salt into the boat and let the 3.00 g balance reading settle for three simulated seconds.</li>\n<li>Transfer the weighed salt from the boat into the stock beaker. Close the salt bottle.</li>\n<li>Measure 47 mL of water in the water cylinder. Read the settled meniscus with the cylinder upright.</li>\n<li>Add the measured water to the stock beaker and stir to dissolve the salt.</li>\n<li>Measure 25 g of stock using the stock cylinder. This corresponds to about 24 mL. Read the settled meniscus with the cylinder upright.</li>\n<li>Transfer the measured stock to the dilution beaker.</li>\n<li>Measure 25 mL of water in the water cylinder. Read the settled meniscus with the cylinder upright.</li>\n<li>Add that water to the dilution beaker and stir to mix.</li>\n<li>Transfer each finished solution into its matching upright bottle. Seat both stoppers, release them and leave the bottles still to observe the products.</li>\n</ol>\n"
    },
    "atlasId": "037"
  },
  {
    "id": "molybdenum_blue_mo154",
    "title": "Molybdenum blue self-assembly",
    "discipline": "Preparative & Reaction Chemistry",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "testPointCount": 5,
    "objective": "The bench has a beaker with liquid and undissolved crystals, a glass stirrer in its holder, a zinc-granule cup, a clamped reaction tube and an acid dropper in its bottle. Use either robot arm.",
    "steps": [
      "Stir the beaker until the crystals dissolve. Put the stirrer back upright in its holder.",
      "Pour the prepared portion of zinc granules into the reaction tube. Put the empty cup back.",
      "Pour the dissolved solution into the reaction tube, return the beaker and clear the tube.",
      "Draw acid into the dropper and add exactly five drops to the tube without dipping the tip into the liquid. Return the dropper to the bottle.",
      "Move both hands away from the tube and leave the labware untouched. Watch the blue plume spread from the zinc and look for bubbles. Give the reaction at least 15 simulated seconds to develop."
    ],
    "assetIds": [
      "lab_026",
      "001_beaker_low_form_25ml",
      "001_beaker_low_form_pyrex_1000_100_100ml",
      "dropper_bottle_50ml",
      "016_dual_arm_lift_base_linak_lc3",
      "006_glass_stirring_rod_6x200mm",
      "retort_stand_test_tube_clamp",
      "023_stirring_rod_rest_upright_6mm",
      "test_tube_25x150mm",
      "zinc_granules"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/038_molybdenum_blue_self_assembly/overview.mp4"),
    "demoPoster": atlasMedia("tasks/038_molybdenum_blue_self_assembly/overview.jpg"),
    "durationSeconds": 95.79,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/038_molybdenum_blue_self_assembly/four_views.mp4"),
        "poster": atlasMedia("tasks/038_molybdenum_blue_self_assembly/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      },
      "closeup": {
        "src": atlasMedia("tasks/038_molybdenum_blue_self_assembly/closeup.mp4"),
        "poster": atlasMedia("tasks/038_molybdenum_blue_self_assembly/closeup.jpg"),
        "width": 1280,
        "height": 960
      }
    },
    "harborInstruction": {
      "directory": "042_molybdenum_blue_mo154",
      "title": "Produce and observe the molybdenum-blue reaction",
      "html": "<p>The bench has a beaker with liquid and undissolved crystals, a glass stirrer in its holder, a zinc-granule cup, a clamped reaction tube and an acid dropper in its bottle. Use either robot arm.</p>\n<ol>\n<li>Stir the beaker until the crystals dissolve. Put the stirrer back upright in its holder.</li>\n<li>Pour the prepared portion of zinc granules into the reaction tube. Put the empty cup back.</li>\n<li>Pour the dissolved solution into the reaction tube, return the beaker and clear the tube.</li>\n<li>Draw acid into the dropper and add exactly five drops to the tube without dipping the tip into the liquid. Return the dropper to the bottle.</li>\n<li>Move both hands away from the tube and leave the labware untouched. Watch the blue plume spread from the zinc and look for bubbles. Give the reaction at least 15 simulated seconds to develop.</li>\n</ol>\n"
    },
    "atlasId": "038"
  },
  {
    "id": "luminol_two_color_chemiluminescence",
    "title": "Two-color luminol chemiluminescence",
    "discipline": "Preparative & Reaction Chemistry",
    "robot": "dual-dexterous",
    "robotModel": "Tianji M6 CCS + Wuji Hand 2.2",
    "testPointCount": 7,
    "objective": "This is a simulation. The bench has a vial of luminol, separate cylinders of water, formalin and hydrogen peroxide, and a preparation beaker on a magnetic stirrer. The large reactor already contains its initial mixture. In the starting overhead view, water is the lowest of the three loose cylinders, formalin is the highest, and hydrogen peroxide is the farthest right. Return each container to its starting place when a step asks you to return it.",
    "steps": [
      "Pour the luminol from its vial into the preparation beaker. Put the vial back upright and release it.",
      "Pour the premeasured 40 mL of water into the preparation beaker. Check that the water collects in the beaker. Return the cylinder upright and release it.",
      "Press and release the power button on the stirrer’s blue panel to start stirring. Once the luminol has dissolved, press and release it again to stop.",
      "Pour the premeasured 10 mL of formalin into the preparation beaker. Return the cylinder upright and release it.",
      "Pick up the preparation beaker and pour the mixed solution into the large reaction beaker. Check that the liquid collects inside it. Place the preparation beaker back upright on the stirrer and release it.",
      "Pour the premeasured 40 mL of hydrogen peroxide into the reactor. Return the cylinder upright and release it.",
      "Move both hands clear and keep watching the reactor through the colour change, foaming and late fade. Allow about 93 simulated seconds from the first visible reaction. Report the colours in order and when the foam appeared."
    ],
    "assetIds": [
      "lab_005",
      "001_beaker_low_form_25ml",
      "001_beaker_low_form_pyrex_1000_100_100ml",
      "001_beaker_tall_form_1000ml_105mm",
      "016_dual_arm_lift_base_linak_lc3",
      "024_electronic_balance_kern_eha_500_2",
      "graduated_cylinder_10ml",
      "graduated_cylinder_50ml",
      "049_magnetic_stirrer_lab_disc"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/039_two_color_luminol_chemiluminescence/overview.mp4"),
    "demoPoster": atlasMedia("tasks/039_two_color_luminol_chemiluminescence/overview.jpg"),
    "durationSeconds": 226.46,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/039_two_color_luminol_chemiluminescence/four_views.mp4"),
        "poster": atlasMedia("tasks/039_two_color_luminol_chemiluminescence/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      },
      "closeup": {
        "src": atlasMedia("tasks/039_two_color_luminol_chemiluminescence/closeup.mp4"),
        "poster": atlasMedia("tasks/039_two_color_luminol_chemiluminescence/closeup.jpg"),
        "width": 1280,
        "height": 960
      }
    },
    "harborInstruction": {
      "directory": "045_luminol_two_color_chemiluminescence",
      "title": "Observe the two-color luminol reaction",
      "html": "<p>This is a simulation. The bench has a vial of luminol, separate cylinders of water, formalin and hydrogen peroxide, and a preparation beaker on a magnetic stirrer. The large reactor already contains its initial mixture. In the starting overhead view, water is the lowest of the three loose cylinders, formalin is the highest, and hydrogen peroxide is the farthest right. Return each container to its starting place when a step asks you to return it.</p>\n<ol>\n<li>Pour the luminol from its vial into the preparation beaker. Put the vial back upright and release it.</li>\n<li>Pour the premeasured 40 mL of water into the preparation beaker. Check that the water collects in the beaker. Return the cylinder upright and release it.</li>\n<li>Press and release the power button on the stirrer’s blue panel to start stirring. Once the luminol has dissolved, press and release it again to stop.</li>\n<li>Pour the premeasured 10 mL of formalin into the preparation beaker. Return the cylinder upright and release it.</li>\n<li>Pick up the preparation beaker and pour the mixed solution into the large reaction beaker. Check that the liquid collects inside it. Place the preparation beaker back upright on the stirrer and release it.</li>\n<li>Pour the premeasured 40 mL of hydrogen peroxide into the reactor. Return the cylinder upright and release it.</li>\n<li>Move both hands clear and keep watching the reactor through the colour change, foaming and late fade. Allow about 93 simulated seconds from the first visible reaction. Report the colours in order and when the foam appeared.</li>\n</ol>\n"
    },
    "atlasId": "039"
  },
  {
    "id": "bell_jar_lung_ventilation",
    "title": "Bell-jar lung ventilation",
    "discipline": "Experimental Biology",
    "robot": "single-dexterous",
    "robotModel": "Franka Panda + LEAP Hand V1",
    "objective": "The jar rests on two jack plates. Throughout the demonstration, keep both plates under the rim and keep the jar in its original position. It must move less than 6 mm horizontally and vertically and tilt less than 0.08 rad. Pulling the loop below the jar moves the flexible diaphragm and makes the two model lungs expand. Returning the diaphragm makes them shrink. Use the right robot arm and its articulated hand.",
    "steps": [
      "Engage the loop with the right hand and hold light contact before pulling. During this brief hold, keep the diaphragm within 3 mm of rest for at least 0.04 simulated seconds.",
      "Pull the diaphragm down by the loop to the model’s 37 mm working stroke, keeping the jar seated.",
      "Hold the diaphragm at the working stroke and watch both model lungs expand. Once their size has nearly stabilized, keep holding the diaphragm down for two more simulated seconds.",
      "Return the diaphragm to its resting position.",
      "Keep the diaphragm at rest and watch both model lungs shrink. Once they are mostly deflated, observe them for two more simulated seconds.",
      "Release the loop and move the hand clear. Leave the jar seated on the stand."
    ],
    "assetIds": [
      "lab_005",
      "058_bochem_11020_lab_jack",
      "016_dual_arm_lift_base_linak_lc3",
      "057_lung_ventilation_phywe_kla_130_140"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/040_bell_jar_lung_ventilation/overview.mp4"),
    "demoPoster": atlasMedia("tasks/040_bell_jar_lung_ventilation/overview.jpg"),
    "durationSeconds": 16.38,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/040_bell_jar_lung_ventilation/four_views.mp4"),
        "poster": atlasMedia("tasks/040_bell_jar_lung_ventilation/four_views.jpg"),
        "width": 1280,
        "height": 720,
        "cameraCount": 2
      }
    },
    "harborInstruction": {
      "directory": "003_bell_jar_lung_ventilation",
      "title": "Demonstrate breathing with the bell-jar model",
      "html": "<p>The jar rests on two jack plates. Throughout the demonstration, keep both plates under the rim and keep the jar in its original position. It must move less than 6 mm horizontally and vertically and tilt less than 0.08 rad. Pulling the loop below the jar moves the flexible diaphragm and makes the two model lungs expand. Returning the diaphragm makes them shrink. Use the right robot arm and its articulated hand.</p>\n<ol>\n<li>Engage the loop with the right hand and hold light contact before pulling. During this brief hold, keep the diaphragm within 3 mm of rest for at least 0.04 simulated seconds.</li>\n<li>Pull the diaphragm down by the loop to the model’s 37 mm working stroke, keeping the jar seated.</li>\n<li>Hold the diaphragm at the working stroke and watch both model lungs expand. Once their size has nearly stabilized, keep holding the diaphragm down for two more simulated seconds.</li>\n<li>Return the diaphragm to its resting position.</li>\n<li>Keep the diaphragm at rest and watch both model lungs shrink. Once they are mostly deflated, observe them for two more simulated seconds.</li>\n<li>Release the loop and move the hand clear. Leave the jar seated on the stand.</li>\n</ol>\n"
    },
    "testPointCount": 6,
    "atlasId": "040"
  },
  {
    "id": "culture_plate_incubation_retrieval",
    "title": "Culture plate placement and retrieval",
    "discipline": "Experimental Biology",
    "robot": "mobile",
    "robotModel": "Galaxea R1",
    "objective": "Use the mobile dual-arm Galaxea R1 to move the sealed P01 carrier from the cabinet to the top shelf of the incubator. Wait through the accelerated 24-hour virtual interval and bring the same carrier to the observation outline. Use either arm for the carrier and the other for the door. Keep the lid and plate seated in the carrier.",
    "steps": [
      "Pick up the sealed P01 carrier from the cabinet.",
      "Carry P01 to the door operating position.",
      "Open the door to about 90° and release the handle while keeping the carrier clear.",
      "Place the carrier at the top shelf seat with the plate facing down. Let the shelf take its weight, release it, and withdraw the hand.",
      "Close the door, release the handle and let it settle with P01 resting on the shelf.",
      "Move to the W waiting position. Keep the door closed while the simulator timer runs. Wait there for 30 simulated seconds before returning to the door.",
      "Return to the door dock, reopen the door to about 90° and release the handle.",
      "Grasp the same P01 carrier and remove it from the chamber.",
      "Close the door with P01 outside and clear of it. Release the handle and let the door settle.",
      "Deliver P01 upright to the outlined observation position. Align the carrier with the outline, with its grip tab facing the aisle, then release it and confirm that the board supports it and the lid is seated."
    ],
    "assetIds": [
      "lab_024",
      "067_carrier_single_dish_g1",
      "066_culture_dish_sarstedt_821473",
      "068_incubator_hettich_hettcube600",
      "062_incubator_labnet_i5110a",
      "065_observation_kaiser_rs2xa",
      "064_workbench_treston_wb811",
      "063_workstation_airclean_ac632lfuvc"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/041_culture_plate_placement_and_retrieval/overview.mp4"),
    "demoPoster": atlasMedia("tasks/041_culture_plate_placement_and_retrieval/overview.jpg"),
    "durationSeconds": 250.17,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/041_culture_plate_placement_and_retrieval/four_views.mp4"),
        "poster": atlasMedia("tasks/041_culture_plate_placement_and_retrieval/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "008_culture_plate_incubation_retrieval",
      "title": "Move the sealed P01 carrier",
      "html": "<p>Use the mobile dual-arm Galaxea R1 to move the sealed P01 carrier from the cabinet to the top shelf of the incubator. Wait through the accelerated 24-hour virtual interval and bring the same carrier to the observation outline. Use either arm for the carrier and the other for the door. Keep the lid and plate seated in the carrier.</p>\n<p>The robot starts facing the cabinet. The nominal drive positions in world metres and headings in degrees are below. Use the cameras to confirm where the robot and equipment are.</p>\n<table>\n<thead>\n<tr>\n<th>Position</th>\n<th style=\"text-align:right\">x</th>\n<th style=\"text-align:right\">y</th>\n<th style=\"text-align:right\">Heading</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Cabinet</td>\n<td style=\"text-align:right\">-1.08</td>\n<td style=\"text-align:right\">-1.66</td>\n<td style=\"text-align:right\">-90°</td>\n</tr>\n<tr>\n<td>Door handle</td>\n<td style=\"text-align:right\">-2.76</td>\n<td style=\"text-align:right\">-1.74</td>\n<td style=\"text-align:right\">-125°</td>\n</tr>\n<tr>\n<td>Shelf transfer</td>\n<td style=\"text-align:right\">-3.295</td>\n<td style=\"text-align:right\">-1.898</td>\n<td style=\"text-align:right\">-90°</td>\n</tr>\n<tr>\n<td>W</td>\n<td style=\"text-align:right\">1.15</td>\n<td style=\"text-align:right\">0.48</td>\n<td style=\"text-align:right\">-90°</td>\n</tr>\n<tr>\n<td>Observation board</td>\n<td style=\"text-align:right\">1.30</td>\n<td style=\"text-align:right\">-1.735</td>\n<td style=\"text-align:right\">-90°</td>\n</tr>\n</tbody>\n</table>\n<ol>\n<li>Pick up the sealed P01 carrier from the cabinet.</li>\n<li>Carry P01 to the door operating position.</li>\n<li>Open the door to about 90° and release the handle while keeping the carrier clear.</li>\n<li>Place the carrier at the top shelf seat with the plate facing down. Let the shelf take its weight, release it, and withdraw the hand.</li>\n<li>Close the door, release the handle and let it settle with P01 resting on the shelf.</li>\n<li>Move to the W waiting position. Keep the door closed while the simulator timer runs. Wait there for 30 simulated seconds before returning to the door.</li>\n<li>Return to the door dock, reopen the door to about 90° and release the handle.</li>\n<li>Grasp the same P01 carrier and remove it from the chamber.</li>\n<li>Close the door with P01 outside and clear of it. Release the handle and let the door settle.</li>\n<li>Deliver P01 upright to the outlined observation position. Align the carrier with the outline, with its grip tab facing the aisle, then release it and confirm that the board supports it and the lid is seated.</li>\n</ol>\n"
    },
    "testPointCount": 10,
    "atlasId": "041"
  },
  {
    "id": "pcr_thermal_cycle",
    "title": "Thermal cycler loading and retrieval",
    "discipline": "Experimental Biology",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "objective": "The instrument starts with its lid open. Two sealed dummy tubes, A and B, sit in the rack. Use the two Panda arms to load them, run the built-in equipment demo and return them to the rack. The left gripper has narrow fingertips fitted. Choose how to use the arms.",
    "steps": [
      "Place dummy tube A in block well A1 and release it.",
      "Place dummy tube B in block well A2 and release it.",
      "After both tubes are seated and released, close the lid and let it settle.",
      "Once the lid has settled, press Start on the screen to run the built-in demo.",
      "Wait for the display to show READY TO OPEN, then open the lid fully and let it settle.",
      "Move A from well A1 to its marked return slot H1 and release it.",
      "Move B from well A2 to its marked return slot H5 and release it.",
      "Close the lid again after both tubes are back in the rack."
    ],
    "assetIds": [
      "lab_037",
      "016_dual_arm_lift_base_linak_lc3",
      "047_franka_pcr_narrow_fingertip",
      "046_pcr_rack_96well",
      "045_pcr_tube_0p2ml",
      "044_thermal_cycler_biorad_t100"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/042_thermal_cycler_loading_and_retrieval/overview.mp4"),
    "demoPoster": atlasMedia("tasks/042_thermal_cycler_loading_and_retrieval/overview.jpg"),
    "durationSeconds": 201.12,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/042_thermal_cycler_loading_and_retrieval/four_views.mp4"),
        "poster": atlasMedia("tasks/042_thermal_cycler_loading_and_retrieval/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "019_pcr_thermal_cycle",
      "title": "Thermal cycler dummy-tube handling",
      "html": "<p>The instrument starts with its lid open. Two sealed dummy tubes, A and B, sit in the rack. Use the two Panda arms to load them, run the built-in equipment demo and return them to the rack. The left gripper has narrow fingertips fitted. Choose how to use the arms.</p>\n<ol>\n<li>Place dummy tube A in block well A1 and release it.</li>\n<li>Place dummy tube B in block well A2 and release it.</li>\n<li>After both tubes are seated and released, close the lid and let it settle.</li>\n<li>Once the lid has settled, press Start on the screen to run the built-in demo.</li>\n<li>Wait for the display to show READY TO OPEN, then open the lid fully and let it settle.</li>\n<li>Move A from well A1 to its marked return slot H1 and release it.</li>\n<li>Move B from well A2 to its marked return slot H5 and release it.</li>\n<li>Close the lid again after both tubes are back in the rack.</li>\n</ol>\n"
    },
    "testPointCount": 8,
    "atlasId": "042"
  },
  {
    "id": "starch_iodine",
    "title": "Iodine test for starch",
    "discipline": "Experimental Biology",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "testPointCount": 10,
    "objective": "The two labelled cups start empty. The starch and water samplers each contain 5 mL. A third tool dispenses a drop of iodine when fully pressed. Each tool has its own stand.",
    "steps": [
      "Fully press the starch sampler to dispense its sample into the starch cup.",
      "Return the starch sampler to its stand and release it.",
      "Fully press the water sampler to dispense its sample into the water cup.",
      "Return the water sampler to its stand and release it.",
      "Add three drops of iodine to the starch cup. Fully press and release the button for each drop, with the nozzle above the liquid and clear of the cup.",
      "Add three drops to the water cup using the same method.",
      "Return the iodine dispenser to its stand and release it.",
      "Lift the starch cup slightly. Gently move it back and forth while holding it above its mark for five simulated seconds. Keep it mostly upright.",
      "After mixing the starch cup, repeat the held mixing motion with the water cup for five simulated seconds.",
      "Return both cups upright to their marks and release them. Leave them still for three simulated seconds, then compare the colours."
    ],
    "assetIds": [
      "lab_037",
      "001_beaker_low_form_20ml",
      "016_dual_arm_lift_base_linak_lc3",
      "027_metered_sampler_5ml",
      "028_push_dispenser_0p05ml"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/043_iodine_test_for_starch/overview.mp4"),
    "demoPoster": atlasMedia("tasks/043_iodine_test_for_starch/overview.jpg"),
    "durationSeconds": 209.58,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/043_iodine_test_for_starch/four_views.mp4"),
        "poster": atlasMedia("tasks/043_iodine_test_for_starch/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "029_starch_iodine",
      "title": "Compare how iodine changes colour in starch and water",
      "html": "<p>The two labelled cups start empty. The starch and water samplers each contain 5 mL. A third tool dispenses a drop of iodine when fully pressed. Each tool has its own stand.</p>\n<ol>\n<li>Fully press the starch sampler to dispense its sample into the starch cup.</li>\n<li>Return the starch sampler to its stand and release it.</li>\n<li>Fully press the water sampler to dispense its sample into the water cup.</li>\n<li>Return the water sampler to its stand and release it.</li>\n<li>Add three drops of iodine to the starch cup. Fully press and release the button for each drop, with the nozzle above the liquid and clear of the cup.</li>\n<li>Add three drops to the water cup using the same method.</li>\n<li>Return the iodine dispenser to its stand and release it.</li>\n<li>Lift the starch cup slightly. Gently move it back and forth while holding it above its mark for five simulated seconds. Keep it mostly upright.</li>\n<li>After mixing the starch cup, repeat the held mixing motion with the water cup for five simulated seconds.</li>\n<li>Return both cups upright to their marks and release them. Leave them still for three simulated seconds, then compare the colours.</li>\n</ol>\n"
    },
    "atlasId": "043"
  },
  {
    "id": "bubble_potometer_wind",
    "title": "Airflow and water uptake with a bubble potometer",
    "discipline": "Experimental Biology",
    "robot": "single-gripper",
    "robotModel": "Universal Robots UR5e + Robotiq 2F-85",
    "testPointCount": 7,
    "objective": "The potometer bubble moves as the shoot takes up water. Use the stopcock to reset it, the countdown timer to keep both measurements the same length, and fan setting 1 for the airflow condition.",
    "steps": [
      "Open the stopcock and wait for the bubble to return to the start line.",
      "Close the stopcock. With the fan off, start the 30-second timer.",
      "Clear the scale, wait for the timer to finish and record the still-air displacement.",
      "Reset the bubble and close the stopcock again.",
      "Turn the fan to setting 1 and wait for the airflow to settle before resetting the bubble again.",
      "With airflow on, reset the bubble again, close the valve, and start the same timer.",
      "Move the hand clear of the scale and keep the apparatus in place until the airflow reading is ready. Switch the fan off after recording it and compare the two displacements."
    ],
    "assetIds": [
      "lab_037",
      "068_bubble_potometer_eisco_bi0193a",
      "069_benchtop_timer_traceable_5665tr",
      "070_table_fan_tristar_ve5923",
      "001_beaker_low_form_25ml"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/044_airflow_and_water_uptake_with_a_bubble_potometer/overview.mp4"),
    "demoPoster": atlasMedia("tasks/044_airflow_and_water_uptake_with_a_bubble_potometer/overview.jpg"),
    "durationSeconds": 124.75,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/044_airflow_and_water_uptake_with_a_bubble_potometer/four_views.mp4"),
        "poster": atlasMedia("tasks/044_airflow_and_water_uptake_with_a_bubble_potometer/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 3
      }
    },
    "harborInstruction": {
      "directory": "038_bubble_potometer_wind",
      "title": "Compare potometer readings with and without airflow",
      "html": "<p>The potometer bubble moves as the shoot takes up water. Use the stopcock to reset it, the countdown timer to keep both measurements the same length, and fan setting 1 for the airflow condition.</p>\n<ol>\n<li>Open the stopcock and wait for the bubble to return to the start line.</li>\n<li>Close the stopcock. With the fan off, start the 30-second timer.</li>\n<li>Clear the scale, wait for the timer to finish and record the still-air displacement.</li>\n<li>Reset the bubble and close the stopcock again.</li>\n<li>Turn the fan to setting 1 and wait for the airflow to settle before resetting the bubble again.</li>\n<li>With airflow on, reset the bubble again, close the valve, and start the same timer.</li>\n<li>Move the hand clear of the scale and keep the apparatus in place until the airflow reading is ready. Switch the fan off after recording it and compare the two displacements.</li>\n</ol>\n"
    },
    "atlasId": "044"
  },
  {
    "id": "stereo_microscope_anther_stigma",
    "title": "Anther and stigma under a stereo microscope",
    "discipline": "Experimental Biology",
    "robot": "dual-gripper",
    "robotModel": "Franka Panda",
    "testPointCount": 6,
    "objective": "The microscope is already illuminated at the working magnification. Two specimen pans sit on the bench. Use the same lighting and magnification for both specimens, and adjust focus with the physical knob.",
    "steps": [
      "Lift the anther pan by its edge and set it down on the glass stage.",
      "Center the anther and check that it is sharp on the monitor. Adjust the focus knob if needed.",
      "Withdraw and watch the steady view for at least 1.3 simulated seconds. Note the shape of the anther and where the pollen is visible.",
      "Return the anther pan upright to its starting position and place the stigma pan on the glass stage.",
      "Center the stigma and check that its surface is sharp. Adjust the focus knob if needed.",
      "Withdraw and observe the steady view for at least 1.3 simulated seconds. Describe the shape and surface of the stigma you can see, and compare it with the anther."
    ],
    "assetIds": [
      "lab_036",
      "display_dell_p2422h",
      "016_dual_arm_lift_base_linak_lc3",
      "observation_pan_anther",
      "observation_pan_stigma",
      "stereo_microscope_leica_ez4_e"
    ],
    "mediaWidth": 1280,
    "mediaHeight": 960,
    "demoVideo": atlasMedia("tasks/045_anther_and_stigma_under_a_stereo_microscope/overview.mp4"),
    "demoPoster": atlasMedia("tasks/045_anther_and_stigma_under_a_stereo_microscope/overview.jpg"),
    "durationSeconds": 33.46,
    "demoViews": {
      "four": {
        "src": atlasMedia("tasks/045_anther_and_stigma_under_a_stereo_microscope/four_views.mp4"),
        "poster": atlasMedia("tasks/045_anther_and_stigma_under_a_stereo_microscope/four_views.jpg"),
        "width": 1280,
        "height": 960,
        "cameraCount": 4
      }
    },
    "harborInstruction": {
      "directory": "041_stereo_microscope_anther_stigma",
      "title": "Compare anther and stigma under the stereomicroscope",
      "html": "<p>The microscope is already illuminated at the working magnification. Two specimen pans sit on the bench. Use the same lighting and magnification for both specimens, and adjust focus with the physical knob.</p>\n<ol>\n<li>Lift the anther pan by its edge and set it down on the glass stage.</li>\n<li>Center the anther and check that it is sharp on the monitor. Adjust the focus knob if needed.</li>\n<li>Withdraw and watch the steady view for at least 1.3 simulated seconds. Note the shape of the anther and where the pollen is visible.</li>\n<li>Return the anther pan upright to its starting position and place the stigma pan on the glass stage.</li>\n<li>Center the stigma and check that its surface is sharp. Adjust the focus knob if needed.</li>\n<li>Withdraw and observe the steady view for at least 1.3 simulated seconds. Describe the shape and surface of the stigma you can see, and compare it with the anther.</li>\n</ol>\n"
    },
    "atlasId": "045"
  }
];
window.LAB_ASSET_CATALOG = [
  {
    "id": "062_incubator_labnet_i5110a",
    "name": "Labnet I5110A laboratory incubator",
    "type": "Equipment",
    "image": atlasMedia("instruments/062_incubator_labnet_i5110a.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "063_workstation_airclean_ac632lfuvc",
    "name": "AirClean AC632LFUVC workstation",
    "type": "Equipment",
    "image": atlasMedia("instruments/063_workstation_airclean_ac632lfuvc.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "064_workbench_treston_wb811",
    "name": "Treston WB811 workbench",
    "type": "Equipment",
    "image": atlasMedia("instruments/064_workbench_treston_wb811.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "065_observation_kaiser_rs2xa",
    "name": "Kaiser RS 2 XA observation stand",
    "type": "Accessories",
    "image": atlasMedia("instruments/065_observation_kaiser_rs2xa.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "066_culture_dish_sarstedt_821473",
    "name": "Sarstedt 82.1473 culture dish",
    "type": "Container",
    "image": atlasMedia("instruments/066_culture_dish_sarstedt_821473.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "067_carrier_single_dish_g1",
    "name": "Single-dish carrier for the G1 gripper",
    "type": "Accessories",
    "image": atlasMedia("instruments/067_carrier_single_dish_g1.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "068_incubator_hettich_hettcube600",
    "name": "Hettich HettCube 600 incubator",
    "type": "Equipment",
    "image": atlasMedia("instruments/068_incubator_hettich_hettcube600.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "h2_mkii_clinometer",
    "name": "TecQuipment H2 MKII clinometer",
    "type": "Equipment",
    "image": atlasMedia("instruments/h2_mkii_clinometer.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "h2_mkii_jockey",
    "name": "TecQuipment H2 MKII sliding mass",
    "type": "Accessories",
    "image": atlasMedia("instruments/h2_mkii_jockey.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "h2_mkii_pontoon",
    "name": "TecQuipment H2 MKII pontoon and mast",
    "type": "Accessories",
    "image": atlasMedia("instruments/h2_mkii_pontoon.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "h2_mkii_trim_weight",
    "name": "TecQuipment H2 MKII trim weight",
    "type": "Accessories",
    "image": atlasMedia("instruments/h2_mkii_trim_weight.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "test_tank",
    "name": "H2 MKII transparent test tank",
    "type": "Container",
    "image": atlasMedia("instruments/test_tank.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "062_linear_photometry_bench_2p4m",
    "name": "2.4 m dark-background photometry bench",
    "type": "Equipment",
    "image": atlasMedia("instruments/062_linear_photometry_bench_2p4m.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "063_wireless_lux_meter",
    "name": "Hioki FT3425 wireless lux meter",
    "type": "Equipment",
    "image": atlasMedia("instruments/063_wireless_lux_meter.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "066_optics_bench_pasco_ep3558",
    "name": "PASCO EP-3558 optics bench",
    "type": "Equipment",
    "image": atlasMedia("instruments/066_optics_bench_pasco_ep3558.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "dropper_bottle_50ml",
    "name": "50 mL glass dropper bottle",
    "type": "Container",
    "image": atlasMedia("instruments/dropper_bottle_50ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "test_tube_18x150mm",
    "name": "18 × 150 mm round-bottom glass test tube",
    "type": "Container",
    "image": atlasMedia("instruments/test_tube_18x150mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "graduated_cylinder_10ml",
    "name": "10 mL graduated cylinder",
    "type": "Container",
    "image": atlasMedia("instruments/graduated_cylinder_10ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "cobalt_glass_plate",
    "name": "Cobalt glass viewing plate and support",
    "type": "Accessories",
    "image": atlasMedia("instruments/cobalt_glass_plate.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "platinum_loop",
    "name": "Platinum wire loop with glass handle",
    "type": "Accessories",
    "image": atlasMedia("instruments/platinum_loop.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "spirit_lamp_60ml",
    "name": "60 mL glass spirit lamp",
    "type": "Equipment",
    "image": atlasMedia("instruments/spirit_lamp_60ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "wire_rest",
    "name": "Ceramic double-saddle wire loop rest",
    "type": "Accessories",
    "image": atlasMedia("instruments/wire_rest.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "clip_bu30",
    "name": "BU-30 spring alligator clip",
    "type": "Accessories",
    "image": atlasMedia("instruments/clip_bu30.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "clip_lead",
    "name": "BU-30 insulated two-ended test lead",
    "type": "Accessories",
    "image": atlasMedia("instruments/clip_lead.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "copper_strip",
    "name": "Copper electrode strip",
    "type": "Accessories",
    "image": atlasMedia("instruments/copper_strip.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "galvanometer_j0409",
    "name": "J0409 sensitive galvanometer",
    "type": "Equipment",
    "image": atlasMedia("instruments/galvanometer_j0409.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "salt_bridge_bgj001",
    "name": "U-shaped salt bridge",
    "type": "Accessories",
    "image": atlasMedia("instruments/salt_bridge_bgj001.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "zinc_strip",
    "name": "Zinc electrode strip",
    "type": "Accessories",
    "image": atlasMedia("instruments/zinc_strip.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "065_peristaltic_pump_innofluid_labq_kt15",
    "name": "Innofluid LabQ with KT15 peristaltic pump head",
    "type": "Equipment",
    "image": atlasMedia("instruments/065_peristaltic_pump_innofluid_labq_kt15.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "061_autopol_ii",
    "name": "Rudolph Research AUTOPOL II polarimeter",
    "type": "Equipment",
    "image": atlasMedia("instruments/061_autopol_ii.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "063_polarimeter_cell_saddle",
    "name": "Double-V polarimeter cell cradle",
    "type": "Accessories",
    "image": atlasMedia("instruments/063_polarimeter_cell_saddle.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "062_rudolph_type14_100mm",
    "name": "Rudolph Type 14 100 mm polarimeter cell",
    "type": "Container",
    "image": atlasMedia("instruments/062_rudolph_type14_100mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "banana_patch_lead_4mm_black",
    "name": "4 mm banana patch lead, black",
    "type": "Accessories",
    "image": atlasMedia("instruments/banana_patch_lead_4mm_black.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "banana_patch_lead_4mm_red",
    "name": "4 mm banana patch lead, red",
    "type": "Accessories",
    "image": atlasMedia("instruments/banana_patch_lead_4mm_red.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "piper_table_mount",
    "name": "AgileX PiPER table-edge mount",
    "type": "Accessories",
    "image": atlasMedia("instruments/piper_table_mount.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "string_wave_bench_pasco_ex9952",
    "name": "PASCO EX-9952 standing-wave bench",
    "type": "Equipment",
    "image": atlasMedia("instruments/string_wave_bench_pasco_ex9952.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "064_barton_pendulum_ucsb",
    "name": "UCSB Barton’s pendulum",
    "type": "Equipment",
    "image": atlasMedia("instruments/064_barton_pendulum_ucsb.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "floating_body_workcell",
    "name": "Floating-body stability workcell",
    "type": "Equipment",
    "image": atlasMedia("robots/floating_body_workcell.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_005",
    "name": "Large general-purpose laboratory",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_005.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "060_velp_jlt6_f105a0109",
    "name": "VELP JLT 6 jar tester",
    "type": "Equipment",
    "image": atlasMedia("instruments/060_velp_jlt6_f105a0109.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "055_maxwell_wheel_phywe_02425",
    "name": "PHYWE 02425-00 Maxwell’s wheel with release",
    "type": "Equipment",
    "image": atlasMedia("instruments/055_maxwell_wheel_phywe_02425.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "001_beaker_low_form_20ml",
    "name": "20 mL low-form glass beaker",
    "type": "Container",
    "image": atlasMedia("instruments/001_beaker_low_form_20ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "001_beaker_low_form_250ml",
    "name": "250 mL low-form glass beaker",
    "type": "Container",
    "image": atlasMedia("instruments/001_beaker_low_form_250ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "001_beaker_low_form_25ml",
    "name": "25 mL borosilicate dosing beaker",
    "type": "Container",
    "image": atlasMedia("instruments/001_beaker_low_form_25ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "001_beaker_low_form_pyrex_1000_100_100ml",
    "name": "Corning PYREX 1000-100 low-form beaker, 100 mL",
    "type": "Container",
    "image": atlasMedia("instruments/001_beaker_low_form_pyrex_1000_100_100ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "001_beaker_tall_form_1000ml_105mm",
    "name": "1 L tall-form borosilicate beaker",
    "type": "Container",
    "image": atlasMedia("instruments/001_beaker_tall_form_1000ml_105mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "003_graduated_cylinder_100ml",
    "name": "100 mL graduated cylinder",
    "type": "Container",
    "image": atlasMedia("instruments/003_graduated_cylinder_100ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "005_conical_tube_rack_belart_f18722_15ml",
    "name": "SP Bel-Art F18722-0000 conical centrifuge tube rack",
    "type": "Accessories",
    "image": atlasMedia("instruments/005_conical_tube_rack_belart_f18722_15ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "005_test_tube_rack_32_place_18mm",
    "name": "32-place polypropylene test tube rack",
    "type": "Accessories",
    "image": atlasMedia("instruments/005_test_tube_rack_32_place_18mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "006_glass_stirring_rod_6x200mm",
    "name": "6 × 200 mm glass stirring rod",
    "type": "Accessories",
    "image": atlasMedia("instruments/006_glass_stirring_rod_6x200mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "013_lever_balance_500mm",
    "name": "500 mm lever balance",
    "type": "Equipment",
    "image": atlasMedia("instruments/013_lever_balance_500mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "014_hooked_mass_100g",
    "name": "100 g stainless-steel hooked mass",
    "type": "Accessories",
    "image": atlasMedia("instruments/014_hooked_mass_100g.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "014_hooked_mass_50g",
    "name": "50 g stainless-steel hooked mass",
    "type": "Accessories",
    "image": atlasMedia("instruments/014_hooked_mass_50g.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "015_adjustable_pendulum_jeulin_300_500mm",
    "name": "Adjustable pendulum, 300–500 mm",
    "type": "Equipment",
    "image": atlasMedia("instruments/015_adjustable_pendulum_jeulin_300_500mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "016_dual_arm_lift_base_linak_lc3",
    "name": "LINAK LC3 dual-arm lift base",
    "type": "Accessories",
    "image": atlasMedia("instruments/016_dual_arm_lift_base_linak_lc3.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "017_passive_cart_200g",
    "name": "200 g passive dynamics cart",
    "type": "Accessories",
    "image": atlasMedia("instruments/017_passive_cart_200g.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "018_adjustable_ramp_600mm",
    "name": "600 mm adjustable ramp with release gate",
    "type": "Equipment",
    "image": atlasMedia("instruments/018_adjustable_ramp_600mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "019_horizontal_track_3m",
    "name": "3 m horizontal track with scale and cart tray",
    "type": "Equipment",
    "image": atlasMedia("instruments/019_horizontal_track_3m.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "020_hookes_law_apparatus_200g_wire0p9mm",
    "name": "Hooke’s law spring apparatus, 0.9 mm wire",
    "type": "Equipment",
    "image": atlasMedia("instruments/020_hookes_law_apparatus_200g_wire0p9mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "021_stackable_mass_50g",
    "name": "50 g stackable stainless-steel mass",
    "type": "Accessories",
    "image": atlasMedia("instruments/021_stackable_mass_50g.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "022_mass_storage_box_3x50g",
    "name": "Three-slot wooden mass tray",
    "type": "Container",
    "image": atlasMedia("instruments/022_mass_storage_box_3x50g.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "023_stirring_rod_rest_6mm",
    "name": "Double-V rest for a 6 mm stirring rod",
    "type": "Accessories",
    "image": atlasMedia("instruments/023_stirring_rod_rest_6mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "024_electronic_balance_kern_eha_500_2",
    "name": "KERN EHA 500-2 electronic balance",
    "type": "Equipment",
    "image": atlasMedia("instruments/024_electronic_balance_kern_eha_500_2.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "025_density_cylinder_3b_1000754_brass",
    "name": "3B Scientific 1000754 brass density specimen",
    "type": "Accessories",
    "image": atlasMedia("instruments/025_density_cylinder_3b_1000754_brass.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "026_instrument_tray_usbeck_4760",
    "name": "Usbeck 4760 stainless-steel tray",
    "type": "Container",
    "image": atlasMedia("instruments/026_instrument_tray_usbeck_4760.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "027_metered_sampler_5ml",
    "name": "5 mL metered sampler with stand",
    "type": "Equipment",
    "image": atlasMedia("instruments/027_metered_sampler_5ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "028_push_dispenser_0p05ml",
    "name": "0.05 mL positive-displacement push dispenser",
    "type": "Equipment",
    "image": atlasMedia("instruments/028_push_dispenser_0p05ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "030_glass_funnel_60deg_short_stem",
    "name": "60° short-stem glass funnel",
    "type": "Accessories",
    "image": atlasMedia("instruments/030_glass_funnel_60deg_short_stem.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "032_pipettor_10ml_finntip_150mm",
    "name": "Finnpipette F2 1–10 mL with 150 mm Finntip",
    "type": "Equipment",
    "image": atlasMedia("instruments/032_pipettor_10ml_finntip_150mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "032_pipettor_10ml_with_tips",
    "name": "Finnpipette F2 1–10 mL with 120 mm modeled tip",
    "type": "Equipment",
    "image": atlasMedia("instruments/032_pipettor_10ml_with_tips.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "033_wash_bottle_250ml",
    "name": "250 mL wash bottle",
    "type": "Container",
    "image": atlasMedia("instruments/033_wash_bottle_250ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "034_clinical_centrifuge_15ml",
    "name": "DLAB DM0412 benchtop centrifuge",
    "type": "Equipment",
    "image": atlasMedia("instruments/034_clinical_centrifuge_15ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "035_conical_centrifuge_tube_15ml",
    "name": "Corning 430791 15 mL conical centrifuge tube",
    "type": "Container",
    "image": atlasMedia("instruments/035_conical_centrifuge_tube_15ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "036_sharps_container_citotest_5600_0023_1l",
    "name": "CITOTEST 5600-0023 1 L sharps container",
    "type": "Container",
    "image": atlasMedia("instruments/036_sharps_container_citotest_5600_0023_1l.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "044_thermal_cycler_biorad_t100",
    "name": "T100 thermal cycler",
    "type": "Equipment",
    "image": atlasMedia("instruments/044_thermal_cycler_biorad_t100.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "045_pcr_tube_0p2ml",
    "name": "0.2 mL sealed PCR tube",
    "type": "Container",
    "image": atlasMedia("instruments/045_pcr_tube_0p2ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "046_pcr_rack_96well",
    "name": "96-well PCR tube rack",
    "type": "Accessories",
    "image": atlasMedia("instruments/046_pcr_rack_96well.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "047_franka_pcr_narrow_fingertip",
    "name": "Franka Hand narrow fingertip for PCR tubes",
    "type": "Accessories",
    "image": atlasMedia("instruments/047_franka_pcr_narrow_fingertip.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "048_volumetric_flask_100ml",
    "name": "100 mL volumetric flask with PE stopper",
    "type": "Container",
    "image": atlasMedia("instruments/048_volumetric_flask_100ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "049_magnetic_stirrer_lab_disc",
    "name": "Low-profile magnetic stirrer",
    "type": "Equipment",
    "image": atlasMedia("instruments/049_magnetic_stirrer_lab_disc.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "050_ph_electrode_with_holder",
    "name": "pH electrode with holder and meter",
    "type": "Equipment",
    "image": atlasMedia("instruments/050_ph_electrode_with_holder.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "051_uvvis_spectrophotometer_jenway_7305",
    "name": "Jenway 7305 UV–Vis spectrophotometer",
    "type": "Equipment",
    "image": atlasMedia("instruments/051_uvvis_spectrophotometer_jenway_7305.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "052_quartz_cuvette_10mm",
    "name": "10 mm quartz cuvette",
    "type": "Container",
    "image": atlasMedia("instruments/052_quartz_cuvette_10mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "053_cuvette_rack_brand_759500_16cell",
    "name": "BRAND 759500 16-position cuvette rack",
    "type": "Accessories",
    "image": atlasMedia("instruments/053_cuvette_rack_brand_759500_16cell.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "054_communicating_vessels_4branch",
    "name": "Four-branch communicating vessels apparatus",
    "type": "Equipment",
    "image": atlasMedia("instruments/054_communicating_vessels_4branch.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "056_weighing_scoop_belart_f36747_0000",
    "name": "SP Bel-Art F36747-0000 weighing scoop",
    "type": "Accessories",
    "image": atlasMedia("instruments/056_weighing_scoop_belart_f36747_0000.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "057_lung_ventilation_phywe_kla_130_140",
    "name": "PHYWE KLA-130-140 bell-jar lung model",
    "type": "Equipment",
    "image": atlasMedia("instruments/057_lung_ventilation_phywe_kla_130_140.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "058_bochem_11020_lab_jack",
    "name": "Bochem 11020 lab jack",
    "type": "Accessories",
    "image": atlasMedia("instruments/058_bochem_11020_lab_jack.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "059_helmholtz_coils_uw",
    "name": "UW–Madison Helmholtz coils and compass",
    "type": "Equipment",
    "image": atlasMedia("instruments/059_helmholtz_coils_uw.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_001",
    "name": "Wet chemistry lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_001.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_002",
    "name": "Curved-bench chemistry teaching lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_002.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_003",
    "name": "Open-services chemistry research lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_003.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_004",
    "name": "Windowed water quality analysis lab",
    "type": "Lab Scene",
    "discipline": "Environmental science",
    "image": atlasMedia("labs/lab_004.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_006",
    "name": "Open-frame bench lab",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_006.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_007",
    "name": "Compact single-island lab",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_007.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_008",
    "name": "Windowed double-sided island lab",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_008.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_009",
    "name": "Wall-bench wet chemistry prep lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_009.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_010",
    "name": "Parallel-island chemistry lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_010.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_011",
    "name": "Peninsula wet lab with analysis area",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_011.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_012",
    "name": "Offset-island chemistry research lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_012.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_013",
    "name": "Dual-zone wet chemistry prep lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_013.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_014",
    "name": "Long-format analysis and fume hood lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_014.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_015",
    "name": "Timber science teaching lab",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_015.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_016",
    "name": "Industrial instrumentation lab",
    "type": "Lab Scene",
    "discipline": "Engineering",
    "image": atlasMedia("labs/lab_016.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_017",
    "name": "Flexible collaborative teaching lab",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_017.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_018",
    "name": "Open-services science lab and workshop",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_018.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_019",
    "name": "Double-height process teaching lab",
    "type": "Lab Scene",
    "discipline": "Engineering",
    "image": atlasMedia("labs/lab_019.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_020",
    "name": "Compact optics and instrumentation room",
    "type": "Lab Scene",
    "discipline": "Physics",
    "image": atlasMedia("labs/lab_020.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_021",
    "name": "Materials and project studio",
    "type": "Lab Scene",
    "discipline": "Materials science",
    "image": atlasMedia("labs/lab_021.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_022",
    "name": "Amber-zoned clean process lab",
    "type": "Lab Scene",
    "discipline": "Engineering",
    "image": atlasMedia("labs/lab_022.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_023",
    "name": "Blue local-exhaust analysis lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_023.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_024",
    "name": "Glass-partitioned food and sample lab",
    "type": "Lab Scene",
    "discipline": "Biology",
    "image": atlasMedia("labs/lab_024.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_025",
    "name": "Reconfigurable timber service-frame lab",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_025.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_026",
    "name": "Chemical analysis lab with fume hoods and island extraction",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_026.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_027",
    "name": "Research greenhouse and prep lab",
    "type": "Lab Scene",
    "discipline": "Biology",
    "image": atlasMedia("labs/lab_027.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_028",
    "name": "Converted historic timber laboratory",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_028.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "erlenmeyer_flask_250ml",
    "name": "250 mL Erlenmeyer flask",
    "type": "Container",
    "image": atlasMedia("instruments/erlenmeyer_flask_250ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "glass_burette_50ml_with_stand",
    "name": "PYREX 2116-50 50 mL burette and stand",
    "type": "Equipment",
    "image": atlasMedia("instruments/glass_burette_50ml_with_stand.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "reagent_bottle_250ml_gl45",
    "name": "250 mL GL45 narrow-mouth reagent bottle",
    "type": "Container",
    "image": atlasMedia("instruments/reagent_bottle_250ml_gl45.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "timer_traceable_5004",
    "name": "Traceable 5004 four-channel timer",
    "type": "Equipment",
    "image": atlasMedia("instruments/timer_traceable_5004.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "water_bath_thermo_precision_gp15d",
    "name": "Thermo Scientific Precision GP 15D dual water bath",
    "type": "Equipment",
    "image": atlasMedia("instruments/water_bath_thermo_precision_gp15d.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "006_glass_stirring_rod_mbl_srf384",
    "name": "MBL SRF384 double-ended borosilicate stirring rod",
    "type": "Accessories",
    "image": atlasMedia("instruments/006_glass_stirring_rod_mbl_srf384.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "023_stirring_rod_rest_upright_6mm",
    "name": "Upright rest for a 6 mm stirring rod",
    "type": "Accessories",
    "image": atlasMedia("instruments/023_stirring_rod_rest_upright_6mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "067_solar_angle_trainer_700mm_manual",
    "name": "700 mm manual solar-angle trainer",
    "type": "Equipment",
    "image": atlasMedia("instruments/067_solar_angle_trainer_700mm_manual.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "068_gas_syringe_reaction_apparatus_100ml",
    "name": "100 mL gas syringe and tilting reaction apparatus",
    "type": "Equipment",
    "image": atlasMedia("instruments/068_gas_syringe_reaction_apparatus_100ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "069_pasteur_dropper_150mm",
    "name": "150 mm glass Pasteur pipette with bulb",
    "type": "Accessories",
    "image": atlasMedia("instruments/069_pasteur_dropper_150mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "kuka_lc3_pedestal",
    "name": "KUKA iiwa14 LC3 pedestal",
    "type": "Accessories",
    "image": atlasMedia("instruments/kuka_lc3_pedestal.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "saline_bench_rests",
    "name": "Volumetric flask, stopper and pipette rests",
    "type": "Accessories",
    "image": atlasMedia("instruments/saline_bench_rests.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "function_generator_pasco_pi8127",
    "name": "PASCO PI-8127 function generator",
    "type": "Equipment",
    "image": atlasMedia("instruments/function_generator_pasco_pi8127.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "graduated_cylinder_50ml",
    "name": "50 mL graduated glass cylinder",
    "type": "Container",
    "image": atlasMedia("instruments/graduated_cylinder_50ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "reagent_bottle_100ml",
    "name": "100 mL ground-glass reagent bottle",
    "type": "Container",
    "image": atlasMedia("instruments/reagent_bottle_100ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "salt_reagent_bottle_ground_stop_500ml",
    "name": "500 mL wide-mouth ground-glass reagent bottle",
    "type": "Container",
    "image": atlasMedia("instruments/salt_reagent_bottle_ground_stop_500ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "spoon_spatula_180mm",
    "name": "180 mm double-ended stainless-steel spatula",
    "type": "Accessories",
    "image": atlasMedia("instruments/spoon_spatula_180mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "weighing_boat_85ml",
    "name": "85 mL square weighing boat",
    "type": "Container",
    "image": atlasMedia("instruments/weighing_boat_85ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "transparent_hydraulic_bench",
    "name": "Transparent twin-cylinder hydraulic bench",
    "type": "Equipment",
    "image": atlasMedia("instruments/transparent_hydraulic_bench.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "pasco_td8596a_60ml",
    "name": "PASCO TD-8596A ideal gas syringe",
    "type": "Equipment",
    "image": atlasMedia("instruments/pasco_td8596a_60ml.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "wika_11110_160_1_6bar",
    "name": "WIKA 111.10 analog pressure gauge",
    "type": "Equipment",
    "image": atlasMedia("instruments/wika_11110_160_1_6bar.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "068_bubble_potometer_eisco_bi0193a",
    "name": "Eisco BI0193A horizontal bubble potometer",
    "type": "Equipment",
    "image": atlasMedia("instruments/068_bubble_potometer_eisco_bi0193a.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "069_benchtop_timer_traceable_5665tr",
    "name": "Traceable 5665TR benchtop countdown timer",
    "type": "Equipment",
    "image": atlasMedia("instruments/069_benchtop_timer_traceable_5665tr.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "070_table_fan_tristar_ve5923",
    "name": "Tristar VE-5923 two-speed desk fan",
    "type": "Equipment",
    "image": atlasMedia("instruments/070_table_fan_tristar_ve5923.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "filter_slide_rack_2slot",
    "name": "Two-slot optical filter frame rack",
    "type": "Accessories",
    "image": atlasMedia("instruments/filter_slide_rack_2slot.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "optical_filter_frame_empty_50mm",
    "name": "50 mm open optical filter frame",
    "type": "Accessories",
    "image": atlasMedia("instruments/optical_filter_frame_empty_50mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "optical_filter_frame_red_rg610_50mm",
    "name": "50 mm RG610 red optical filter and frame",
    "type": "Accessories",
    "image": atlasMedia("instruments/optical_filter_frame_red_rg610_50mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "optical_projection_spectrum_bench_thorlabs_rla600",
    "name": "Thorlabs RLA600/M projection spectroscopy bench",
    "type": "Equipment",
    "image": atlasMedia("instruments/optical_projection_spectrum_bench_thorlabs_rla600.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "beaker_carrier_90mm",
    "name": "90 mm beaker carrier",
    "type": "Accessories",
    "image": atlasMedia("instruments/beaker_carrier_90mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "brookfield_dve_lv_model_g",
    "name": "Brookfield DVE-LV rotational viscometer with Model G",
    "type": "Equipment",
    "image": atlasMedia("instruments/brookfield_dve_lv_model_g.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "kimble_valueware_54000_600",
    "name": "KIMBLE ValueWare 54000-600 low-form beaker",
    "type": "Container",
    "image": atlasMedia("instruments/kimble_valueware_54000_600.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "display_dell_p2422h",
    "name": "Dell P2422H observation display",
    "type": "Equipment",
    "image": atlasMedia("instruments/display_dell_p2422h.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "observation_pan_anther",
    "name": "Handled observation pan for an anther",
    "type": "Container",
    "image": atlasMedia("instruments/observation_pan_anther.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "observation_pan_stigma",
    "name": "Handled observation pan for a stigma",
    "type": "Container",
    "image": atlasMedia("instruments/observation_pan_stigma.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "stereo_microscope_leica_ez4_e",
    "name": "Leica EZ4 E stereo microscope",
    "type": "Equipment",
    "image": atlasMedia("instruments/stereo_microscope_leica_ez4_e.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "retort_stand_test_tube_clamp",
    "name": "Retort stand with test tube clamp",
    "type": "Accessories",
    "image": atlasMedia("instruments/retort_stand_test_tube_clamp.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "test_tube_25x150mm",
    "name": "25 × 150 mm borosilicate test tube",
    "type": "Container",
    "image": atlasMedia("instruments/test_tube_25x150mm.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "zinc_granules",
    "name": "Metallic zinc granules",
    "type": "Accessories",
    "image": atlasMedia("instruments/zinc_granules.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "eisco_ph1084e",
    "name": "Eisco PH1084E center-zero galvanometer",
    "type": "Equipment",
    "image": atlasMedia("instruments/eisco_ph1084e.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "iec_em2832_001",
    "name": "IEC EM2832-001 four-decade resistance box",
    "type": "Equipment",
    "image": atlasMedia("instruments/iec_em2832_001.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "omron_a22nn_rec",
    "name": "Omron A22NN recording button assembly",
    "type": "Accessories",
    "image": atlasMedia("instruments/omron_a22nn_rec.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "phywe_06033_00",
    "name": "PHYWE 06033-00 plug-in circuit board",
    "type": "Equipment",
    "image": atlasMedia("instruments/phywe_06033_00.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "pomona_1508",
    "name": "Pomona 1508 test-lead rack",
    "type": "Accessories",
    "image": atlasMedia("instruments/pomona_1508.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "pomona_5934_610_black",
    "name": "Pomona 5934-0 black 4 mm banana lead",
    "type": "Accessories",
    "image": atlasMedia("instruments/pomona_5934_610_black.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "pomona_5934_610_red",
    "name": "Pomona 5934-2 red 4 mm banana lead",
    "type": "Accessories",
    "image": atlasMedia("instruments/pomona_5934_610_red.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "siglent_spd1305x",
    "name": "SIGLENT SPD1305X programmable DC power supply",
    "type": "Equipment",
    "image": atlasMedia("instruments/siglent_spd1305x.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "ammonia_fountain_apparatus",
    "name": "Ammonia fountain apparatus",
    "type": "Equipment",
    "image": atlasMedia("instruments/ammonia_fountain_apparatus.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_029",
    "name": "Materials development and storage lab",
    "type": "Lab Scene",
    "discipline": "Materials science",
    "image": atlasMedia("labs/lab_029.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_030",
    "name": "Atmospheric optics platform room",
    "type": "Lab Scene",
    "discipline": "Physics",
    "image": atlasMedia("labs/lab_030.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_031",
    "name": "Metallographic sample preparation lab",
    "type": "Lab Scene",
    "discipline": "Materials science",
    "image": atlasMedia("labs/lab_031.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_032",
    "name": "Electronics rework and measurement lab",
    "type": "Lab Scene",
    "discipline": "Engineering",
    "image": atlasMedia("labs/lab_032.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_033",
    "name": "Desktop fused-filament 3D printing workshop",
    "type": "Lab Scene",
    "discipline": "Engineering",
    "image": atlasMedia("labs/lab_033.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_034",
    "name": "Acoustic reverberation measurement room",
    "type": "Lab Scene",
    "discipline": "Physics",
    "image": atlasMedia("labs/lab_034.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_035",
    "name": "Scanning electron microscope lab",
    "type": "Lab Scene",
    "discipline": "Materials science",
    "image": atlasMedia("labs/lab_035.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_036",
    "name": "Cell culture lab",
    "type": "Lab Scene",
    "discipline": "Biology",
    "image": atlasMedia("labs/lab_036.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_037",
    "name": "Biology workbench and consumables lab",
    "type": "Lab Scene",
    "discipline": "Biology",
    "image": atlasMedia("labs/lab_037.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_038",
    "name": "Jacobsen organic chemistry wet lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_038.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_039",
    "name": "Chemistry teaching lab, analytical instruments",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_039.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_040",
    "name": "Window-side fume hoods",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_040.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_041",
    "name": "Resnick undergraduate chemistry lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_041.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_042",
    "name": "Sample preparation room",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_042.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_043",
    "name": "NMR spectroscopy room",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_043.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_044",
    "name": "Modular teaching wet lab",
    "type": "Lab Scene",
    "discipline": "General",
    "image": atlasMedia("labs/lab_044.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_045",
    "name": "Confocal microscopy room",
    "type": "Lab Scene",
    "discipline": "Biology",
    "image": atlasMedia("labs/lab_045.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_046",
    "name": "Flow cytometry room",
    "type": "Lab Scene",
    "discipline": "Biology",
    "image": atlasMedia("labs/lab_046.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_047",
    "name": "Genetics teaching lab",
    "type": "Lab Scene",
    "discipline": "Biology",
    "image": atlasMedia("labs/lab_047.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_048",
    "name": "Molecular biology lab",
    "type": "Lab Scene",
    "discipline": "Biology",
    "image": atlasMedia("labs/lab_048.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_049",
    "name": "Hydrologic instrumentation wet lab",
    "type": "Lab Scene",
    "discipline": "Environmental science",
    "image": atlasMedia("labs/lab_049.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  },
  {
    "id": "lab_050",
    "name": "Rotary evaporation lab",
    "type": "Lab Scene",
    "discipline": "Chemistry",
    "image": atlasMedia("labs/lab_050.webp"),
    "mediaWidth": 1400,
    "mediaHeight": 1400
  }
];
window.LAB_FEATURED_TASKS = [
  "acid_base_titration",
  "maxwell_wheel",
  "bell_jar_lung_ventilation",
  "jar_test_floc_settling"
];
window.LAB_FEATURED_ASSETS = [
  "lab_005",
  "060_velp_jlt6_f105a0109",
  "055_maxwell_wheel_phywe_02425",
  "061_autopol_ii"
];
window.LAB_AMBIENT = {
  "src": atlasMedia("ambient/background-reel-diverse.mp4"),
  "poster": atlasMedia("ambient/background-reel-diverse.jpg"),
  "columns": 9,
  "rows": 6,
  "tileWidth": 320,
  "tileHeight": 240,
  "clips": [
    "luminol_two_color_chemiluminescence__closeup",
    "bell_jar_lung_ventilation",
    "jartest_topdown",
    "stereo_microscope_anther_stigma",
    "p105_flame_test",
    "long_optical_bench",
    "p036_silicic_acid_metered",
    "standing_waves_string",
    "sodium_chloride_solution",
    "peristaltic_pump",
    "uvvis_standard_curve",
    "projection_spectroscope_filter_transmission",
    "ammonia_fountain__closeup",
    "culture_plate_incubation_retrieval",
    "wheatstone_bridge_unknown_resistance",
    "buffer_ph_adjustment",
    "floating_body_stability",
    "salt_dissolution",
    "centrifugal_separation",
    "helmholtz_compass",
    "volumetric_saline_100ml",
    "ramp_car_distance",
    "gas_syringe_volume",
    "boyle_isothermal",
    "molybdenum_blue_mo154__closeup",
    "illuminance_distance",
    "pcr_microplate",
    "wheatstone_gauge",
    "jar_test_floc_settling",
    "culture_dish_arm",
    "communicating_vessels",
    "p107_iron_ion_test",
    "maxwell_wheel",
    "starch_iodine",
    "luminol_two_color_chemiluminescence",
    "ammonia_fountain",
    "p115_zinc_copper_cell",
    "hydraulic_piston_displacement",
    "rotational_viscometer_glycerol",
    "flame_cobalt",
    "pcr_thermal_cycle",
    "acid_base_titration",
    "hookes_law",
    "polarimeter_water_sucrose",
    "pendulum_length_period",
    "p098_copper_aqua_complex",
    "lever_balance",
    "sugar_water_bath",
    "solid_density",
    "solar_incidence",
    "molybdenum_blue_mo154",
    "spectro_rainbow",
    "bubble_potometer_wind",
    "barton_pendulum"
  ]
};
