---
title: Thrust Vector Control
tagline: 6-DOF variable-mass rocket model in Simulink with a two-axis gimbal controller that can't control roll.
status: Simulation
statusKind: sim
order: 4
tile: slim
hero: ../../assets/tvc/control-loop.png
heroAlt: Block diagram of the TVC control loop, from reference attitude through attitude and rate controllers and the gimbal actuator to the rocket plant.
role: Personal project
dates: Jun – Aug 2026
tools: [MATLAB, Simulink, Quaternions, PID]
links:
  - label: Code and write-up on GitHub
    href: https://github.com/apocryphao/fp_tvc_model_rocket
walkthrough:
  intro: "The goal is to launch a model rocket a few degrees off vertical and have it straighten itself up by tilting (gimballing) the motor. Here's the loop one block at a time, from reading the rocket's orientation to commanding the gimbal."
  steps:
    - title: "The whole model in Simulink"
      text: "Everything runs in one Simulink model: the controller, a model of the gimbal, the forces and moments it creates, and a 6-DOF rocket whose mass and inertia change as the motor burns. Orientation is tracked with quaternions the whole way through."
      images:
        - src: ../../assets/tvc/simulink-model.png
          alt: "Top-level Simulink model with the controller, actuator, forces and moments, and 6-DOF plant blocks."
          caption: "Top-level model: controller, actuator, forces and moments, 6-DOF plant."
    - title: "Attitude error"
      text: "The IMU gives the rocket's orientation as a quaternion. Multiplying the target orientation by the conjugate of the measured one gives the error quaternion: how far off the rocket is, and around which axis. One catch: Simulink's 6-DOF block uses aircraft axes, where x points out the nose horizontally. So the rocket starts pitched up 90\u00b0, and the target quaternion includes that rotation, which is why it isn't just [1 0 0 0]."
      images:
        - src: ../../assets/tvc/attitude-chain.png
          alt: "Simulink chain from the desired and measured quaternions through the error quaternion, swing-twist decomposition and axis-angle conversion into the inner control loop."
          caption: "The attitude chain: error quaternion, swing\u2013twist, axis\u2013angle, inner loop."
        - src: ../../assets/tvc/quaternion-error.png
          alt: "Close-up of the error quaternion: the desired quaternion multiplied by the conjugate of the measured quaternion, feeding the swing-twist block."
          caption: "Error quaternion = target \u00d7 conjugate of measured."
    - title: "Dropping roll with swing\u2013twist"
      text: "The gimbal has two servos, so it can tilt the motor but it can't roll the rocket. Swing\u2013twist decomposition splits the error into the twist around the rocket's long axis (roll) and the swing (everything else). The controller only gets the swing, so it never chases a roll error it has no way to fix."
      images:
        - src: ../../assets/tvc/swing-twist.png
          alt: "Simulink subsystem that splits the attitude-error quaternion into swing and twist components."
          caption: "Swing\u2013twist decomposition subsystem."
    - title: "Quaternion to axis\u2013angle"
      text: "The swing is converted to axis\u2013angle form: a unit vector to rotate about, and an angle to rotate by. It gives the controller the same information as Euler angles with much less trigonometry."
      images:
        - src: ../../assets/tvc/axis-angle.png
          alt: "Simulink blocks converting a quaternion to axis-angle form: twice the arccos of the scalar part for the angle, and the vector part divided by the square root of one minus the scalar squared for the axis."
          caption: "Quaternion to axis\u2013angle conversion."
    - title: "Cascaded controller"
      text: "Borrowed from quadcopter flight controllers. A P gain turns the angle error into a target rotation rate. Subtracting the gyro's measured rate gives a rate error, and PID on that gives the torque to apply. Roll gets no PID because it can't be controlled. The gains are hand-tuned for now, Ziegler\u2013Nichols style, and get tuned properly once the real gimbal exists."
      images:
        - src: ../../assets/tvc/cascade-controller.png
          alt: "Simulink subsystem of the cascaded controller, where a P gain turns angle error into rate error that feeds PID blocks."
          caption: "Angle error \u2192 P gain \u2192 rate error \u2192 PID \u2192 torque."
    - title: "Actuator model"
      text: "A simple stand-in for the gimbal mount, which is still being designed. The torque request is turned into gimbal angles, clipped to the mount's angle and rate limits with a small delay, then turned back into torque for the rocket model."
      images:
        - src: ../../assets/tvc/actuator.png
          alt: "Simulink actuator model: desired torque converted to gimbal angles through the moment arm and motor thrust curve, passed through saturation, rate-limit and delay blocks, then converted back to torque."
          caption: "Gimbal angle and rate limits plus a small delay, using the motor's thrust curve."
    - title: "Forces, mass and inertia"
      text: "Motor thrust, gravity and the gimbal torque go into the 6-DOF plant. Mass drops as the propellant burns, and the inertia comes from treating the rocket as simple tubes. Later I'll swap that for values exported from OpenRocket, since inertia matters a lot when you're steering with the motor."
      images:
        - src: ../../assets/tvc/forces-moments.png
          alt: "Simulink forces and moments subsystem combining motor thrust, gravity rotated into the body frame, and gimbal torque through the moment arm."
          caption: "Thrust, gravity and gimbal torque into the plant."
        - src: ../../assets/tvc/mass-inertia.png
          alt: "Simulink mass and inertia subsystem: rocket mass decreasing with propellant burn over time, and an inertia tensor built from tube approximations."
          caption: "Mass and inertia, updated as the motor burns."
  more:
    label: Read the full write-up on GitHub
    href: https://github.com/apocryphao/fp_tvc_model_rocket
---

## What I did

- Built an **underactuated 6-DOF, variable-mass** rocket model in MATLAB/Simulink. The goal: launch a model rocket a few degrees off vertical and have a two-axis engine gimbal straighten it out.
- Computed attitude error with **quaternions and swing–twist decomposition**, so the controller ignores roll. Two servos can't control it.
- Wrote a **cascaded attitude → rate controller**, with PID on the rate error and an actuator model that has angle limits, rate limits and delay.
- Modeled mass and inertia that change as the motor burns.

## Next

Moving the model into ROS 2 + Gazebo for software-in-the-loop testing, then onto the [TVC flight computer board](/projects/circuit-boards/).
