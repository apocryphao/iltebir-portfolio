---
title: Circuit Boards
tagline: Four flight and DAQ boards, from a hand-built breakout carrier to an STM32H7 board in Altium.
status: Built · In design
statusKind: wip
order: 2
tile: medium
hero: ../../assets/circuit-boards/daq-pcb-3d.png
heroAlt: 3D render of the rocket DAQ board in Altium, showing the STM32 microcontroller, power section, USB-C port and pin headers.
role: Electrical Team Lead, then Electrical Ground Station Equipment Lead · Arbalest Rocketry
dates: Oct 2024 – present
tools: [Altium Designer, STM32, Teensy, I²C / SPI, LoRa, Power design]
timelapse:
  title: Assembly and launch
  src: /video/goose4-assembly-timelapse.mp4
  preview: /video/goose4-assembly-preview.mp4
  poster: ../../assets/circuit-boards/goose4-assembly-poster.jpg
  alt: Video of me placing parts on a round Goose 4 board with tweezers under a digital microscope, whose screen shows each component being set onto its pads.
  caption: Placing parts on a Goose 4 board under the microscope, Feb 2025.
  launches:
    - src: /video/launch-pad.mp4
      poster: ../../assets/circuit-boards/launch-pad-poster.jpg
      alt: Pad camera view of the rocket on its launch tower under a cloudy sky, lifting off in a burst of flame and dust.
      caption: Liftoff, from the pad camera.
      label: the pad camera clip
      aspect: 1
    - src: /video/launch-ground.mp4
      poster: ../../assets/circuit-boards/launch-ground-poster.jpg
      alt: Phone video from the ground as the rocket leaves the tower, then panning up to follow it into a clear blue sky.
      caption: Leaving the tower, tracked from the ground.
      label: the ground camera clip
      aspect: 0.5625
    - src: /video/launch-onboard.mp4
      poster: ../../assets/circuit-boards/launch-onboard-poster.jpg
      alt: Onboard camera looking down the white rocket body as it climbs over forest, then tumbling under the recovery streamer.
      caption: Onboard camera, through the climb and recovery.
      label: the onboard camera clip
      aspect: 1
progression:
  - src: ../../assets/circuit-boards/goose4-board.jpg
    alt: Round blue flight computer board with a Teensy, IMU and barometer breakouts mounted on it.
    caption: Goose 4 flight computer · 2024–25 · built and integrated in the avionics bay.
  - src: ../../assets/circuit-boards/saber-lite-3d.png
    alt: 3D render of the green Saber Lite TVC board with an STM32, sensors, TVC outputs and screw terminals.
    caption: Saber Lite · Jan–Aug 2025 · TVC board, my first fully custom SMT design.
  - src: ../../assets/circuit-boards/tvc-fc-3d.png
    alt: 3D render of a rectangular flight computer with an SMA antenna connector and servo headers.
    caption: TVC flight computer · Jan 2026 · next TVC revision, adding a LoRa radio.
  - src: ../../assets/circuit-boards/daq-pcb-3d.png
    alt: 3D render of the rocket DAQ board with its STM32H7 microcontroller, power section and USB-C port.
    caption: Rocket DAQ board · Nov 2026 – now · in layout.
cad:
  title: Goose 4, breadboard to rocket
  steps:
    - src: ../../assets/circuit-boards/goose4-breadboard.jpg
      alt: Breadboard with a Teensy, BNO055 IMU, BMP280 barometer, SPI flash card and a 900 MHz LoRa radio with its antenna, wired together.
      caption: Breadboard prototype. Teensy, IMU, barometer, flash storage and LoRa radio.
    - src: ../../assets/circuit-boards/goose4-layout.png
      alt: PCB layout of the round Goose 4 board, with the Teensy footprint, breakout headers, mounting holes and the team's names on the silkscreen.
      caption: Round board laid out to fit the airframe.
    - src: ../../assets/circuit-boards/goose4-boards.jpg
      alt: Two assembled round flight computer boards on a blue mat, a green Rev A from December 2024 and a blue later revision, each with a Teensy and sensor breakouts.
      caption: Assembled. Rev A (green, Dec 2024) and the next revision (blue).
    - src: ../../assets/circuit-boards/goose4-bay-assembly.jpg
      alt: Hand holding the avionics bay with the round boards stacked on standoffs between the printed sled sections.
      caption: Boards stacked and fitted into the bay.
    - src: ../../assets/circuit-boards/goose4-avionics-bay.jpg
      alt: The finished Goose 4 avionics bay standing upright outdoors, with the stacked round boards between the printed sections.
      caption: Integrated in the avionics bay.
    - src: ../../assets/circuit-boards/goose4-bay-recovery.jpg
      alt: The Goose 4 avionics bay lying among orange recovery webbing and parachutes, with the stacked round boards, wiring and antennas visible between the black printed sections.
      caption: The bay with the rocket's recovery harness and parachutes.
  after:
    src: ../../assets/circuit-boards/goose4-booth.jpg
    alt: The red and white two-stage rocket on display at York University's booth in an arena, with the avionics bay and recovery gear laid out on the table in front of it.
    caption: The rocket on display at York's booth, with the bay laid out in front.
gallery:
  - src: ../../assets/circuit-boards/goose4-stack-cad.png
    alt: SolidWorks model of two round Goose 4 boards stacked on standoffs, with a voltage regulator, JST connectors, header pins, terminal blocks and an SMA connector.
    caption: The Goose 4 board stack in SolidWorks.
  - src: ../../assets/circuit-boards/goose4-schematic.png
    alt: Schematic sheet for the Goose 4 flight computer.
    caption: Goose 4 schematic.
  - src: ../../assets/circuit-boards/saber-lite-layout.png
    alt: Red Altium layout view of the Saber Lite board showing component placement and routing.
    caption: Saber Lite layout.
---

## The boards

1. **Goose 4 flight computer (2024–25).** For Arbalest's two-stage solid rocket: round, double-sided boards stacked in the avionics bay, carrying a Teensy with BMP280 and BNO055 breakouts. I led it from design through several revisions to assembly, testing and integration with the bay, while I was still studying IT.
2. **Saber Lite (Jan–Aug 2025).** A thrust-vector-control board and my first fully custom SMT design, in Altium: STM32, BNO055 IMU, BME280 barometer, TVC outputs and power regulation. Designed, but not finished.
3. **TVC flight computer (Jan 2026).** The next TVC revision, adding a LoRa radio (SMA antenna connector) and servo headers. Also designed but not finished.
4. **Rocket DAQ board (Nov 2026 – now).** Goes on the rocket's propulsion system. It reads the thermocouples and pressure transducers and passes that data to a separate board that drives the actuators. It uses an STM32H725 and M8 sensor connectors. The 24 V input is protected by a TVS diode and a TI TPS26632 eFuse, and the power budget is about 24 Wh. Currently in layout.

## What carried over

- Each board fixed what the last one taught me. Goose 4 showed the limits of breakout boards. Saber Lite moved everything onto one SMT design. The DAQ board adds real input protection and connectors made for vibration.
- As Electrical Team Lead I trained new members on assembly, PCB design, testing and documentation.
