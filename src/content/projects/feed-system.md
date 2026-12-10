---
title: Moose 1 Feed System
tagline: Plumbing for Arbalest's first liquid engine test stand. 12 kN, ethanol / LOX, pressure-fed.
status: Built · leak & proof tested
statusKind: ok
order: 3
tile: medium
hero: ../../assets/feed-system/stand-built.jpg
heroAlt: The finished Moose 1 test stand, with aluminium framing, propellant tanks, regulators and stainless plumbing.
video: /video/cad-loop.mp4
poster: ../../assets/feed-system/cad-poster.jpg
role: Fluid & DAQ Systems Lead (Feed System / DAQ Lead in the Final Design Review)
dates: Aug 2025 – Aug 2026
team: Two-person core team. I did the fluid system; my partner did the structure, engine and nozzle.
tools: [SolidWorks, NASA GFSSP, P&ID, Line sizing, Leak / proof testing]
gallery:
  - src: ../../assets/feed-system/stand-built.jpg
    alt: The finished Moose 1 test stand with tanks, regulators and plumbing mounted.
    caption: Built stand, Sep 2026.
  - src: ../../assets/feed-system/plumbing-manifold.jpg
    alt: Stainless steel manifold with ball valves and red-capped fittings, mounted against a green wall.
    caption: Valve manifold during assembly.
  - src: ../../assets/feed-system/stand-plumbing.jpg
    alt: Front of the test stand showing regulators, gauges and plumbing runs.
    caption: Regulators and plumbing on the stand.
  - src: ../../assets/feed-system/plumbing-closeup.jpg
    alt: Close-up of stainless fittings and valves on the stand.
    caption: Fittings close-up.
  - src: ../../assets/feed-system/braided-lines.jpg
    alt: Braided stainless flex lines laid out on a workbench.
    caption: Braided flex lines.
  - src: ../../assets/feed-system/components.jpg
    alt: Regulators, valves, gauges and fittings laid out on a wall before assembly.
    caption: Components before assembly.
  - src: ../../assets/feed-system/pid.png
    alt: Piping and instrumentation diagram of the ethanol and LOX feed system with tanks, regulators, valves and sensors.
    caption: P&ID.
  - src: ../../assets/feed-system/routing-cad.jpg
    alt: SolidWorks model of the plumbing routing on the stand.
    caption: Plumbing routing in SolidWorks.
  - src: ../../assets/feed-system/pressure-drop-table.png
    alt: Spreadsheet table of pressure drop through each feed-line component for LOX and ethanol.
    caption: Pressure-drop budget by component.
  - src: ../../assets/feed-system/stand-render.jpg
    alt: Render of the full Moose 1 test stand with sponsor logos.
    caption: Full stand render.
---

## Key numbers

| | |
|---|---|
| Thrust target | 12 kN |
| Chamber pressure | 4 MPa, O/F 1.1 |
| Mass flow | 5.63 kg/s total (2.67 kg/s LOX) |
| Tank pressure | ~5.6 MPa ethanol, ~5.0 MPa LOX |
| Lines | ¾" × 0.035" wall stainless |
| Feed-line ΔP | ~0.35 MPa ethanol, ~0.21 MPa LOX |

## What I did

- **P&ID.** Drew and revised it: tanks, pressurant, regulators, solenoid and manual valves, vents, dumps and instrumentation.
- **Pressure drop.** Modeled it in NASA GFSSP and iterated tank pressure, injector ΔP and engine conditions until they converged.
- **Component selection and routing.** Picked the regulators (sized by Cv), valves, fittings and PT2400 pressure transducers, then routed the plumbing in SolidWorks.
- **Assembly and testing.** Assembled the plumbing on the stand and ran leak and proof tests.

## Result

- The stand is built and plumbed, and it's documented in the team's Launch Canada 2026 Final Design Review.
- This work fed straight into the [control and DAQ panel](/projects/daq-panel/) that instruments and actuates it.
