---
title: Circuit Boards
tagline: Four flight and DAQ boards, from a hand-built breakout carrier to an STM32H7 board in Altium.
status: Built · In design
statusKind: wip
order: 2
tile: medium
hero: ../../assets/circuit-boards/daq-pcb-3d.png
heroAlt: 3D render of the rocket DAQ board in Altium, showing the STM32 microcontroller, power section, USB-C port and pin headers.
role: Electrical Team Lead, then Vehicle Integration Lead · Arbalest Rocketry
dates: Oct 2024 – present
tools: [Altium Designer, STM32, Teensy, I²C / SPI, LoRa, Power design]
progression:
  - src: ../../assets/circuit-boards/goose4-board.jpg
    alt: Round blue flight computer board with a Teensy, IMU and barometer breakouts mounted on it.
    caption: Goose 4 flight computer · 2024–25 · built and integrated in the avionics bay.
  - src: ../../assets/circuit-boards/saber-lite-3d.png
    alt: 3D render of the green Saber Lite board with an STM32, sensors, a LoRa module and screw terminals.
    caption: Saber Lite · Jun–Aug 2025 · first fully custom SMT board.
  - src: ../../assets/circuit-boards/tvc-fc-3d.png
    alt: 3D render of a rectangular flight computer with an SMA antenna connector and servo headers.
    caption: TVC flight computer · Jan 2026 · next revision.
  - src: ../../assets/circuit-boards/daq-pcb-3d.png
    alt: 3D render of the rocket DAQ board with its STM32H7 microcontroller, power section and USB-C port.
    caption: Rocket DAQ board · Nov 2026 – now · in layout.
gallery:
  - src: ../../assets/circuit-boards/goose4-avionics-bay.jpg
    alt: Goose 4 avionics bay with the stacked round boards, held upright outdoors.
    caption: Goose 4 avionics bay.
  - src: ../../assets/circuit-boards/goose4-bay-assembly.jpg
    alt: Hand holding the avionics bay sled with the round boards being fitted into the airframe.
    caption: Fitting the bay into the airframe.
  - src: ../../assets/circuit-boards/goose4-schematic.png
    alt: Schematic sheet for the Goose 4 flight computer.
    caption: Goose 4 schematic.
  - src: ../../assets/circuit-boards/saber-lite-layout.png
    alt: Red Altium layout view of the Saber Lite board showing component placement and routing.
    caption: Saber Lite layout.
  - src: ../../assets/circuit-boards/tvc-fc-layout.png
    alt: Altium layout of the TVC flight computer showing copper pours and routing.
    caption: TVC flight computer layout.
  - src: ../../assets/circuit-boards/daq-pcb-mcu.png
    alt: Close-up render of the STM32H7 on the DAQ board with decoupling capacitors, crystal and two buttons.
    caption: DAQ board MCU section.
  - src: ../../assets/circuit-boards/daq-pcb-outline.png
    alt: Board outline render of the DAQ board, shaped to fit the rocket's bulkhead.
    caption: DAQ board outline fitted to the airframe.
---

## The boards

1. **Goose 4 flight computer (2024–25).** For Arbalest's two-stage solid rocket: round, double-sided boards stacked in the avionics bay, carrying a Teensy with BMP280 and BNO055 breakouts. I led it from design through several revisions to assembly, testing and integration with the bay, while I was still studying IT.
2. **Saber Lite (Jun–Aug 2025).** My first fully custom SMT board, in Altium: STM32, BNO055 IMU, BME280 barometer, RFM95W LoRa, servo outputs and power regulation. Schematic, part selection and layout are done. Not fabricated.
3. **TVC flight computer (Jan 2026).** The next revision, for the thrust-vector-control rocket, with an SMA antenna connector and servo headers. Not fabricated.
4. **Rocket DAQ board (Nov 2026 – now).** Moves the test-stand control panel into the rocket as two boards. It uses an STM32H725 and M8 sensor connectors. The 24 V input is protected by a TVS diode and a TI TPS26632 eFuse, and the power budget is about 24 Wh. Currently in layout.

## What carried over

- Each board fixed what the last one taught me. Goose 4 showed the limits of breakout boards. Saber Lite moved everything onto one SMT design. The DAQ board adds real input protection and connectors made for vibration.
- As Electrical Team Lead I trained new members on assembly, PCB design, testing and documentation.
