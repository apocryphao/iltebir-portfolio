---
title: SAR Radar Simulation
tagline: Synthetic aperture radar simulation that locates targets from echoes at several antenna positions. An ASIC comes next.
status: Research
statusKind: sim
order: 5
tile: slim
hero: ../../assets/sar-radar/object-map.png
heroAlt: Map of simulated targets. Red dots mark true positions and blue circles mark the positions the simulation estimated, with antenna positions along the bottom.
role: Undergraduate research, York University
dates: Nov 2026 – present
tools: [Python, NumPy, Simulink, Signal processing]
gallery:
  - src: ../../assets/sar-radar/object-map.png
    wide: true
    alt: Map combining all five antenna stops. Red dots mark the true objects, green dots the antenna positions along the bottom, and blue circles the areas where the simulation estimates each object is.
    caption: All five antenna stops combined into one map. Red dots are the real objects, green dots are the antenna stops, and the circles are where the simulation places each object, at the points that agree with every antenna's echoes.
  - src: ../../assets/sar-radar/matched-filter.png
    alt: Five stacked plots of matched-filter output against range, one per antenna position, each with sharp peaks at target ranges.
    caption: Matched-filter output at each antenna position.
  - src: ../../assets/sar-radar/range-circles.png
    alt: Range circles drawn around each antenna position, intersecting at the target locations.
    caption: Range circles from each look. Targets sit where they intersect.
  - src: ../../assets/sar-radar/pulse-echo.png
    alt: Transmitted chirp pulse overlaid with the received echo.
    caption: Transmitted chirp and received echo.
---

## What it does

- Generates a **100 MHz linear-FM chirp** on a **10 GHz carrier** (10 µs pulse, 200 MS/s sampling).
- Simulates echoes from 10 targets as the antenna steps through 5 positions, 500 m apart.
- **Matched-filters** each look, detects range peaks, and intersects range circles across looks to **locate each target**.
- The same signal chain is also modeled in Simulink.

## Next

Turning the signal chain into an **ASIC**. The professor can get it fabricated through TSMC.
