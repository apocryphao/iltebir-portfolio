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
role: Fluid & DAQ Systems Lead (Feed System / DAQ Lead in the Final Design Report)
dates: Aug 2025 – Aug 2026
team: Two-person core team. I did the fluid system; my partner did the structure, engine and nozzle.
tools: [SolidWorks, NASA GFSSP, P&ID, High-pressure plumbing, Leak / proof testing]
links:
  - label: Moose 1 Final Design Report (PDF)
    href: /docs/moose1-final-design-report.pdf
hoverPhoto:
  src: ../../assets/feed-system/tank-in-lab.jpg
  label: In the lab
cad:
  steps:
    - src: ../../assets/feed-system/cad-step-1.jpg
      alt: "First CAD layout of the stand: five grey tanks behind a flat plate, simple tube runs to the valves, and the engine mounted on the front."
      caption: "Early layout: the tanks behind a flat plate, with the engine on the front face."
    - src: ../../assets/feed-system/cad-step-2.jpg
      alt: CAD of the stand on an aluminium extrusion frame, with tanks and lines colour-coded by fluid, solenoid valves on the back panel and the engine on a rail.
      caption: Aluminium extrusion frame, solenoid valves and colour-coded lines.
    - src: ../../assets/feed-system/cad-step-3.jpg
      alt: "Close-up CAD of the plumbing under two tanks: ball valves, a load cell and flexible hoses looping between fittings on the extrusion frame."
      caption: Valve and hose routing under the tanks.
    - src: ../../assets/feed-system/cad-step-4.jpg
      alt: Rendered CAD of a two-tank stand with the Arbalest Rocketry and sponsor panel, the engine on a front mount, sandbags and a ladder.
      caption: Two-tank stand with the branded front panel.
    - src: ../../assets/feed-system/cad-step-5.jpg
      alt: CAD of the stand frame from behind, with regulators at the top, two chained nitrogen bottles, sandbags and a LOX dewar beside it.
      caption: Nitrogen bottles and the LOX dewar added.
  renders:
    - src: ../../assets/feed-system/cad-render-1.jpg
      alt: "Render of the full Moose 1 stand from the side: two propellant tanks with regulators and gauges, two chained nitrogen bottles, the DAQ box and the engine on its red thrust frame."
      caption: "The full stand: tanks, regulators, nitrogen bottles and the DAQ box."
    - src: ../../assets/feed-system/cad-render-2.jpg
      alt: "Front render of the Moose 1 stand: the Moose Engine panel with Arbalest Rocketry and sponsor logos, two tanks on top and the engine on its red thrust frame."
      caption: Front, with the Moose Engine panel and sponsors.
    - src: ../../assets/feed-system/cad-render-3.jpg
      alt: Render of the engine on the stand's thrust frame, fed by a braided line and an insulated line from the panel, with sensor cables running to the chamber.
      caption: Engine on the thrust frame, fed by a braided line and an insulated line, with sensor cables to the chamber.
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
  - src: ../../assets/feed-system/components.jpg
    alt: Regulators, valves, gauges and fittings laid out on a wall before assembly.
    caption: Components before assembly.
  - src: ../../assets/feed-system/pid.png
    alt: P&ID of the Moose 1 feed system. LOX and ethanol tanks pressurised from two nitrogen bottles through regulators, with vent, fill, abort and run valves, pressure transmitters and a legend.
    caption: P&ID.
---

## Key numbers

| | |
|---|---|
| Thrust target | 12 kN |
| Chamber pressure | 4 MPa, O/F 1.1 |
| Mass flow | 5.63 kg/s total (2.67 kg/s LOX) |
| Tank pressure | ~5.6 MPa ethanol, ~5.0 MPa LOX |
| Lines | ½" for the gas (pressurant) side, ¾" × 0.035" wall stainless for the run lines |

## What I did

- **P&ID.** Drew and revised it: tanks, pressurant, regulators, solenoid and manual valves, vents, dumps and instrumentation.
- **Pressure drop.** Modeled it in NASA GFSSP and iterated tank pressure, injector ΔP and engine conditions until they converged.
- **Component selection and routing.** Picked the regulators (sized by Cv), valves, fittings and PT2400 pressure transducers, then routed the plumbing in SolidWorks.
- **Valve actuation.** The main valves are driven by custom double-acting pneumatic cylinders. A solenoid valve sends gas to one side of the cylinder and the rod pushes out to open the valve; switching the solenoid sends gas to the other side and pulls it back to close it.
- **Assembly and testing.** Assembled the plumbing on the stand and ran leak and proof tests.
- **Sponsorship.** Secured about $3,000 in sponsorship so far: the pressure regulators, plus discounts on fittings and sensors.

## Result

- The stand is built and plumbed, and it's documented in the team's Launch Canada 2026 [Final Design Report](/docs/moose1-final-design-report.pdf). I'm one of its authors, listed as Feed System/DAQ Lead ([p. 4](/docs/moose1-final-design-report.pdf#page=4)), and the feed system is section 6 ([p. 37](/docs/moose1-final-design-report.pdf#page=37)).
- The stand is run from the [control and DAQ panel](/projects/daq-panel/), which reads its sensors and fires the solenoids that actuate its valves.
