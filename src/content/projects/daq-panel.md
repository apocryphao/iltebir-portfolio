---
title: Engine Control & DAQ Panel
tagline: Sensor and valve-control panel for liquid engine tests. Ran the Elk hotfire campaign and logged tank pressure up to 599 psi.
status: Hotfire-tested
statusKind: ok
order: 1
tile: large
hero: ../../assets/daq-panel/hero-night-hotfire.jpg
heroAlt: Grey control panel open in the field at night during the Elk hotfire, with the LabJack, PLC, terminal blocks and wiring on DIN rails.
role: Fluid & DAQ Systems Lead, then Vehicle Integration Lead · Arbalest Rocketry
dates: Mar 2026 – present
tools: [LabJack T7, PLC, C++, Python, Teensy, LoRa, DIN rail, 24 V protection]
clip:
  src: /video/hotfire.mp4
  poster: ../../assets/daq-panel/hotfire-poster.jpg
  alt: Night video of the Elk engine static fire. A white plume vents from the nozzle, then the engine lights with a large fireball and keeps burning on the test stand.
  caption: Elk static fire, Nov 2026, the small liquid engine this panel controlled and instrumented. Unmute for sound.
timelapse:
  src: /video/daq-build-timelapse.mp4
  preview: /video/daq-build-preview.mp4
  poster: ../../assets/daq-panel/build-timelapse-poster.jpg
  alt: Timelapse of me wiring and crimping the v2 panel. The grey enclosure is open with the DIN rails, red LabJack and terminal blocks inside, and wires are cut, crimped and landed.
  caption: Wiring and crimping the v2 panel, as a timelapse.
progression:
  - src: ../../assets/daq-panel/v1-box.jpg
    alt: First control box with a Teensy, relay modules and protoboards wired inside a grey enclosure.
    caption: v1 · Teensy, ADC dev boards, relays, LoRa. Built fast on a small budget.
  - src: ../../assets/daq-panel/v2-wired.jpg
    alt: Second control panel fully wired, with DIN rails holding the LabJack, PLC, relays and terminal blocks.
    caption: v2 · LabJack T7, PLC and industrial DIN-rail parts, with circuit and overcurrent protection.
data:
  - src: ../../assets/charts/hotfire-1655.svg
    alt: Line chart of tank pressure against time. Pressure rises to a 599 psi peak, holds for about a minute, then falls to zero.
    caption: Elk hotfire attempt, Nov 2026. Tank pressure from the PT2400 transducer, logged by the LabJack at ~9 Hz.
  - src: ../../assets/charts/hotfire-1922.svg
    alt: Line chart of tank pressure against time. Pressure rises to a 543 psi peak, then drops sharply to zero.
    caption: Second attempt the same day, peaking at 543 psi.
gallery:
  - src: ../../assets/daq-panel/gui-live-data.jpg
    alt: Laptop screen showing live sensor plots from the panel.
    caption: Live sensor plots at the ground station.
  - src: ../../assets/daq-panel/field-setup.jpg
    alt: Control panel set up on the ground at the test site, with cables running out to the stand.
    caption: Set up at the test site.
  - src: ../../assets/daq-panel/v2-din-rail-build.jpg
    alt: Empty enclosure with DIN rails and the first modules mounted.
    caption: v2 build, before wiring.
  - src: ../../assets/daq-panel/v2-din-closeup.jpg
    alt: Close-up of DIN-rail modules and terminal blocks with Ethernet and sensor wiring.
    caption: DIN-rail modules and terminal blocks.
  - src: ../../assets/daq-panel/connector-plate.jpg
    alt: Panel side plate with six circular sensor connectors, two Ethernet jacks and an IEC power inlet.
    caption: New connector plate for the sensors, Ethernet and power.
  - src: ../../assets/daq-panel/labjack-t7.jpg
    alt: LabJack T7 data acquisition unit and accessories laid out on a bench.
    caption: LabJack T7. LabJack and AutomationDirect sponsored the v2 hardware.
  - src: ../../assets/daq-panel/sensor-map.png
    alt: Diagram of the Elk test stand showing where each pressure transducer, load cell and valve sits.
    caption: Elk sensor and valve map.
  - src: ../../assets/daq-panel/block-diagram.png
    alt: Block diagram of the control system linking the laptop, controllers, DAQ, sensors and valves.
    caption: System block diagram.
  - src: ../../assets/daq-panel/panel-layout.png
    alt: Layout drawing of the components and wire runs inside the v2 panel.
    caption: v2 panel layout drawing.
  - src: ../../assets/daq-panel/v1-bench.jpg
    alt: Bench covered with relay modules, protoboards and red and black wiring for the first panel.
    caption: v1 on the bench.
  - src: ../../assets/daq-panel/v1-enclosure-cad.jpg
    alt: CAD model of the v1 enclosure lid with toggle switches, an arm switch and status lights.
    caption: v1 enclosure CAD.
  - src: ../../assets/daq-panel/v1-breadboard.jpg
    alt: Breadboard prototype with a microcontroller and an ADC breakout reading a sensor.
    caption: First breadboard tests, Mar 2026.
  - src: ../../assets/daq-panel/v1-launch-canada.jpg
    alt: Iltebir holding the open v1 control box next to the Moose 1 test stand at Launch Canada.
    caption: With the v1 box at Launch Canada 2026.
---

## What I did

- **Architecture.** Defined the whole system. Pressure transducers, load cells and thermocouples feed a LabJack T7. Solenoid valves run off a PLC. Both talk over Ethernet to a laptop ground station.
- **v1, hands-on.** Built the first panel myself on a tight budget: a Teensy, ADC dev boards, relay breakouts and a LoRa radio. I wrote the C++ ADC drivers and the LoRa packet packing and unpacking.
- **v2, industrial.** Rebuilt it with DIN-rail parts, terminal blocks, and circuit and overcurrent protection, using hardware sponsored by LabJack and AutomationDirect.
- **Led the v2 software.** I architected it and split the work. The team wrote it, first in C++ on low-cost PLCs programmed with the Arduino IDE, then in Python.
- **Wired, tested and ran it** at the test site.

## Result

- Ran the **Elk hotfire campaign** in Nov 2026 (a small blowdown liquid engine). There were several attempts and **one nominal fire**.
- The pressure transducers tracked tank pressure on every attempt and **caught real problems between attempts**, including a leak and a tank mounted upside down.
- The load cells didn't give usable thrust data because of how they were mounted. That's being fixed for the next test.
- Still to add on v2: actuation tubing and quick-disconnect sensor connectors.
- The DAQ design (sensors, ADCs, master/slave boards and the LoRa link) is section 7 of the team's [Moose 1 Final Design Report](/docs/moose1-final-design-report.pdf#page=47), which I co-authored.
