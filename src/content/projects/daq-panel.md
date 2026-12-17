---
title: Engine Control & DAQ Panel
tagline: Sensor and valve-control panel for liquid engine tests. Ran the Elk hotfire campaign and logged tank pressure up to 599 psi.
status: Hotfire-tested
statusKind: ok
order: 1
tile: large
hero: ../../assets/daq-panel/hero-night-hotfire.jpg
heroAlt: Grey control panel open in the field at night during the Elk hotfire, with the LabJack, PLC, terminal blocks and wiring on DIN rails.
role: Electrical Ground Station Equipment Lead · Arbalest Rocketry
dates: Mar 2026 – present
tools: [LabJack, Actuation, PLC, C++, Python, Teensy, LoRa, DIN rail, 24 V protection]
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
    caption: First Elk attempt, Nov 2026. Tank pressure reached ~599 psi, right at the 600 psi target, but the tanks had been flipped, so the run didn't go to plan. PT2400 transducer, logged by the LabJack at ~9 Hz.
  - src: ../../assets/charts/hotfire-1922.svg
    alt: Line chart of tank pressure against time. Pressure rises to a 543 psi peak, then drops sharply to zero.
    caption: Second attempt the same day. Pressure only reached 543 psi because of leaks, which this trace made obvious.
gallery:
  - src: ../../assets/daq-panel/at-test-site.jpg
    alt: Me leaning into the open v2 panel on the ground at the test site, working on the wiring around the red LabJack T7, with the test stand beside it.
    caption: Working on the panel at the test site.
  - src: ../../assets/daq-panel/field-setup.jpg
    alt: Control panel set up on the ground at the test site, with cables running out to the stand.
    caption: Set up at the test site.
  - src: ../../assets/daq-panel/v2-din-rail-build.jpg
    alt: Empty enclosure with DIN rails and the first modules mounted.
    caption: v2 build, before wiring.
  - src: ../../assets/daq-panel/v2-din-closeup.jpg
    alt: Close-up of DIN-rail modules and terminal blocks with Ethernet and sensor wiring.
    caption: DIN-rail modules and terminal blocks.
  - src: ../../assets/daq-panel/labjack-t7.jpg
    alt: LabJack T7 data acquisition unit and accessories laid out on a bench.
    caption: LabJack T7. LabJack and AutomationDirect sponsored the v2 hardware.
  - src: ../../assets/daq-panel/panel-layout.png
    alt: Layout drawing of the components and wire runs inside the v2 panel.
    caption: v2 panel layout drawing.
  - src: ../../assets/daq-panel/v1-bench.jpg
    alt: Bench covered with relay modules, protoboards and red and black wiring for the first panel.
    caption: v1 on the bench.
  - src: ../../assets/daq-panel/v1-top.jpg
    alt: The v1 panel from above, with a bank of eight white solenoid valves, a red relay board, blue ADC breakouts on green protoboards, terminal blocks and red power wiring.
    caption: v1 wired up, from above. Solenoid valves, relay board and ADC boards.
  - src: ../../assets/daq-panel/v1-launch-canada.jpg
    alt: The open v1 control box, wired with relays and terminal blocks, held next to the Moose 1 test stand at Launch Canada.
    caption: The v1 box at Launch Canada 2026.
---

## What I did

- **Architecture.** Defined the whole system. Pressure transducers, load cells and thermocouples feed a LabJack T7. Solenoid valves run off a PLC. Both talk over Ethernet to a laptop ground station.
- **v1, hands-on.** Built the first panel myself on a tight budget: a Teensy, ADC dev boards, relay breakouts and a LoRa radio. I wrote the C++ ADC drivers and the LoRa packet packing and unpacking.
- **v2, industrial.** Rebuilt it with DIN-rail parts, terminal blocks, and circuit and overcurrent protection, using hardware sponsored by LabJack and AutomationDirect.
- **Sponsorship.** Secured about $4,000 in sponsorship from LabJack and AutomationDirect, covering the LabJack T7, PLC hardware, connectors and wiring.
- **Mentored the software team.** I didn't write the v2 software. I mentored the two teammates who did. I walked them through the architecture, what each valve and sensor does, what to watch out for, and how the GUI should look. They built it, first in C++ on low-cost PLCs programmed with the Arduino IDE, then in Python, and we met regularly for reviews along the way.
- **Wired, tested and ran it** at the test site.

## Result

- Ran the **Elk hotfire campaign** in Nov 2026 (a small blowdown liquid engine). There were several attempts and **one nominal fire**.
- The pressure transducers tracked tank pressure on every attempt and **caught real problems between attempts**, including a leak and a tank mounted upside down.
- The load cells didn't give usable thrust data because of how they were mounted. That's being fixed for the next test.
- Still to add on v2: actuation tubing and quick-disconnect sensor connectors.
- The DAQ design (sensors, ADCs, master/slave boards and the LoRa link) is section 7 of the team's [Moose 1 Final Design Report](/docs/moose1-final-design-report.pdf#page=47), which I co-authored.
