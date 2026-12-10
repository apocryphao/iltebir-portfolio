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
gallery:
  - src: ../../assets/tvc/simulink-model.png
    alt: Top-level Simulink model with the controller, actuator, forces and moments, and 6-DOF plant blocks.
    caption: Top-level Simulink model.
  - src: ../../assets/tvc/swing-twist.png
    alt: Simulink subsystem that splits the attitude-error quaternion into swing and twist components.
    caption: Swing–twist decomposition, which drops the roll the gimbal can't control.
  - src: ../../assets/tvc/cascade-controller.png
    alt: Simulink subsystem of the cascaded controller, where a P gain turns angle error into rate error that feeds PID blocks.
    caption: Cascaded angle → rate controller.
---

## What I did

- Built an **underactuated 6-DOF, variable-mass** rocket model in MATLAB/Simulink. The goal: launch a model rocket a few degrees off vertical and have a two-axis engine gimbal straighten it out.
- Computed attitude error with **quaternions and swing–twist decomposition**, so the controller ignores roll. Two servos can't control it.
- Wrote a **cascaded attitude → rate controller**, with PID on the rate error and an actuator model that has angle limits, rate limits and delay.
- Modeled mass and inertia that change as the motor burns.

## Next

Moving the model into ROS 2 + Gazebo for software-in-the-loop testing, then onto the [TVC flight computer board](/projects/circuit-boards/).
