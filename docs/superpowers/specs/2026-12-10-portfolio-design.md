# New Portfolio — Design Brief

*Draft 2 · 2026-12-10*

Items marked **(my call)** are decisions I made because you left the "how" to me. You can change any of them.

---

## 1. Why this exists

The site gets sent with internship applications to competitive aerospace companies such as Canada Rocket Company and Kepler Communications. A recruiter will spend **a few seconds** on it, and in that time needs to see:

1. **Who you are:** a Space Engineering student at York who builds avionics, control, and DAQ electronics.
2. **Proof:** real photos of hardware you built, including hardware that ran hotfires.
3. **How to follow up:** your resume and contact links, one click away.

The old site read as mechanical/propulsion. The CAD video took over the page, and you had to click and scroll to find the circuit boards.

## 2. Target roles

Avionics, PCB design, and electrical/embedded hardware internships. Not mechanical.

## 3. Goals

- **All four projects visible on the first laptop screen.** On a phone, the first project photo is visible without scrolling.
- **Very little scrolling** anywhere.
- **Works on a phone:** one column, no zooming or sideways scrolling.
- **Fast:** the first screen appears in about a second, including on mobile data.
- **Plain and showcase-first:** the work is the decoration.
- **Same feel as the old site:** black, plain, SpaceX-like. Thin lines, small monospace labels, white text.

## 4. Anti-goals

- Flashy: no full-screen background video, scroll animations, or "stick around and watch."
- Reading as a mechanical engineer at first glance.
- Making a recruiter click or scroll to see a circuit board.
- A blank or half-loaded first screen.
- Long paragraphs before any picture.
- Any personal or off-topic content (e.g. Discord chat). Engineering only.

---

## 5. How the work is organized

Your work looks scattered as seven separate things. It's really **two threads**:

- **Ground systems for Moose 1:** feed system plumbing → DAQ/control panel v1 → v2 (ran hotfires).
- **Circuit boards:** Goose 4 flight computer → SMT practice boards → DAQ PCB (the control panel shrunk onto boards for the rocket).

Those threads become **4 projects**. Each project page shows its own progression internally, which reads as growth instead of clutter.

| # | Project | What it covers | Status label |
|---|---|---|---|
| 1 | **Engine Control & DAQ Panel** | v1: fast, low-budget box (Teensy, LoRa, ADC dev board, breakouts, protoboards), not finished. v2: months of work, LabJack T7, PLC, industrial DIN-rail parts. Mostly working; ran the Elk hotfire campaign (one nominal fire; PTs caught leaks and a flipped tank). Actuation tubing and sensor connectors still to install. | Hotfire-tested |
| 2 | **Circuit Boards** | Goose 4 two-stage solid rocket flight computer: double-sided, round, stacked PCBs with Teensy, BMP280, and BNO055 breakouts; several iterations, built while you were still in IT. Then the Flight Computer PCB (Jun–Aug 2025): STM32, BNO055, BME280, RFM95W LoRa, servo outputs, power regulation; designed in Altium through layout, not fabricated. Now the DAQ PCB in Altium: converting the control panel into two boards for the rocket. | Built / In design |
| 3 | **Moose 1 Feed System** | Arbalest's first liquid engine: 12 kN, ethanol/LOX. Mostly a 2-person project. You did the plumbing: P&ID, pressure-drop analysis, line sizing, component selection, assembly, leak and proof testing. Your partner did the structure, engine, and nozzle. | Built, cold-flow tested |
| 4 | **Thrust Vector Control** | Simulink plant + cascade controller; details come from the `fp_tvc_model_rocket` repo. A small side project. | Simulation |
| 5 | **SAR Radar Simulation** (research with Sebastian) | Python + Simulink synthetic aperture radar sim: 10 GHz carrier, 100 MHz LFM chirp, 200 MS/s sampling, matched filtering, peak detection, and target localization from multiple antenna positions. Next step: an **ASIC** the professor can get fabricated at TSMC. | Research, ongoing |

**Homepage placement:** TVC and SAR share the slim bottom row as two small tiles ("Simulation & research").

**Details found in Discord (engineering only):**
- **Elk hotfire:** Nov 14, 2026. The DAQ code "worked pretty well" on the Elk test. Elk is a blowdown system.
- **v2 panel:** LabJack T7 + PLC over Ethernet. LabJack and AutomationDirect supported the team as sponsors.
- **Feed system:** iterated tank pressure ↔ injector ΔP ↔ engine characteristics until they converged. GFSSP used for pressure-drop modeling. Early estimates were ~30% ΔP on ethanol and ~25% on LOX.
- **v2 software (your role = lead, not author):** you set the architecture and told the team what to build; they wrote the code. It started in C++ on low-cost Arduino-IDE-programmable PLCs, then moved to Python. Site wording: "led", "architected", "defined" — never "wrote".
- **v1 software (per resume):** you wrote the C++ ADC drivers and the LoRa packet packing/unpacking yourself.
- **Elk hotfire results:** several attempts, **one nominal**. Pressure transducers read tank pressure well and caught real problems across the attempts (leaks, a tank mounted flipped). Load cells did not give usable thrust data because of how they were mounted. This is the honest "Result" block on the DAQ page, with George's pressure plots/CSV as evidence.
- **Hotfire data pulled (`photos/hotfire-data/`):** two LabJack logs from Nov 15, 2026 (~9 Hz, PT2400 tank pressure + load cell + temperature): run at 16:55 peaks **599 psi** with a ~60 s plateau; run at 19:22 peaks **543 psi**. George's matplotlib plots of both, a Dec 2 load-cell-only log, and a photo of the panel's new M-series sensor connector plate (Nov 21). I'll re-plot the CSVs in the site's dark style instead of using screenshots.
- **DAQ PCB (#rocket-daq):** STM32H725-based. 24 V input protection with a TVS diode and a TI TPS26632 eFuse. Power budget work (~24 Wh) depends on the actuator selection.

**Role history (from resume, which you'll still edit):** Electrical Team Lead (Oct 2024 – Aug 2025) → Fluid & Data Acquisition Systems Lead (Aug 2025 – Aug 2026; FDR says "Feed System/DAQ Lead") → **Vehicle Integration Lead (Aug 2026 – now)**, moving the test-stand instrumentation and control electronics into the rocket. The header uses the current title.

**Resume is not the final reference** for wording; it's used for dates and facts only. Phone number is never on the site.

**Money figures:** don't use the spreadsheets. You'll provide totals, including sponsored and donated amounts.

## 6. Homepage layout (Layout A — chosen)

```
ILTEBIR DANWAR                 Resume · LinkedIn · GitHub · Email
Space Engineering, York University · Avionics / PCB / Embedded
Vehicle Integration Lead, Arbalest Rocketry · prev. Fluid & DAQ Lead (Moose 1)
┌───────────────────────────┬────────────────────┐
│                           │ CIRCUIT BOARDS     │
│  ENGINE CONTROL           │ [board photo]      │
│  & DAQ PANEL              ├────────────────────┤
│  [v2 panel photo, large]  │ MOOSE 1 FEED SYS   │
│  Hotfire-tested           │ [CAD video loop]   │
├───────────────────────────┴────────────────────┤
│ THRUST VECTOR CONTROL — Simulink        (slim) │
├────────────────────────────────────────────────┤
│ Skills: C/C++ · KiCad · Altium · LabJack · ... │
└────────────────────────────────────────────────┘
```

- Every tile shows a real photo, a one-line result, a status label, and tool tags.
- **CAD video:** it's the moving image inside the Feed System tile. It's muted and small, starts with a still image, loads after everything else, and doesn't play if the visitor has reduced motion turned on.
- **Phone:** tiles stack in one column in the same order.

## 7. Project page template

1. **Hero image or video** of the real hardware.
2. **Quick facts:** Role · Dates · Team size · Tools · Status.
3. **What I did:** 3–5 bullet points.
4. **Result:** what worked, what broke, and what changed.
5. **Progression:** v1 → v2 (DAQ), board 1 → 3 (PCBs), shown side by side.
6. **Details:** schematics, layouts, the P&ID, calculations, and longer text for engineers who keep reading.

Media placement:
- **Elk hotfire video:** on the DAQ page.
- **CAD walkaround video:** the Feed System tile on the homepage, and the top of the Feed System page.

### Photo picks (from your Discord posts + your Pictures folder)

Saved full-size in `photos/discord/`. Only your own engineering posts; no people, chat, or memes.

| Project | Lead image | Supporting |
|---|---|---|
| **DAQ panel** | v2 panel open at the night hotfire (Nov 16) | live sensor plots on the GUI (Dec 5) · fully wired v2 panel (Oct 28) · empty DIN-rail build (Oct 13) · panel wiring layouts (Sep) · Elk sensor map (Nov 11) · system block diagram (Jun) |
| **v1 → v2 progression** | v1 box with Teensy/relays (Sep 6) next to wired v2 | v1 relay/breakout bench (Aug 13) · v1 enclosure CAD with switches (Jul 8) · first breadboard + 4–20 mA wiring (Mar) |
| **Circuit boards** | Goose 4 round board (local) | DAQ PCB 3D renders: MCU + M8 sensor connectors (Nov 26–30) · Altium on the bench (Nov 27) · rectangular next-gen board (local) |
| **Feed system** | CAD walkaround loop | built stand plumbing (Aug 12, Sep 6) · braided lines (Aug 13) · P&ID (Jan 27) · plumbing routing CAD (Mar) · pressure-drop table (Feb) |

Left out: reference images copied from datasheets/app notes (4–20 mA loop, LabJack bridge figure, cap DC-bias curve), other people's boards, and engine/injector renders that look like your partner's work. Tell me if any of those are actually yours.

## 8. Writing style

- Results and numbers first. Bullet points over paragraphs.
- No underselling ("with 0 electrical experience" becomes what happened instead).
- Consistent proper names: Goose 4, Moose 1, Elk, Arbalest Rocketry.
- Dates written as "Oct 2024 – Sep 2025".

## 9. Technical decisions (my call)

- **Astro static site.** Pages are pre-built HTML with almost no JavaScript. Each project is a plain text (Markdown) file you can edit later without touching code.
- **Images:** automatically resized and compressed for phone vs laptop. Videos are re-encoded small (target ≤1.5 MB for the homepage loop).
- **Homepage target:** under ~1 MB before the video loads.
- **Link previews:** pasting the link into LinkedIn, email, or Slack shows your name and a hardware photo.
- **Readable:** good contrast, every photo has a text description, and the site works with keyboard only.
- **New GitHub repo** in `~/Documents`, worked on locally first. Then push it and **point your existing Vercel project at the new repo**, so `iltebir-danwar-portfolio.vercel.app` stays the same and links already sent keep working. Finally, delete the old repo.

## 10. Content still needed from you

- **Money:** Moose 1 totals, plus sponsored/donated amounts.
- **Goose 4:** Did it fly? Did staging and deployment work?
- **DAQ PCB:** I found 3D renders in #rocket-daq (Nov 26–30). Send cleaner/final Altium screenshots if you have them.
- **Hotfires:** which Nov 15 log is the nominal fire (599 psi run or 543 psi run)? Was the test day Nov 14 or 15?
- **Launch Canada Special Projects** (ESC / CAN / RS485 from your resume): include it or not?
- **Internship term** you're applying for.
