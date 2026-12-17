"""Resize, orient, strip and compress the chosen photos into src/assets/<project>/.

Run from the repo root: python3 -I scripts/prepare_media.py
Sources are either media-src/ (gitignored copies of Discord/sim images) or the
original files in ~/Pictures. Only the processed outputs are committed.
"""
import io
import sys
from pathlib import Path

from PIL import Image, ImageOps

HOME = Path.home()
M = Path("media-src")
PIC = HOME / "Pictures"
D = M / "discord"
LIMIT = 600 * 1024

# (source, destination under src/assets, longest edge, options)
PICKS = [
    # Engine control & DAQ panel
    (D / "003_daq_2026-11-16_IMG_0403.jpg", "daq-panel/hero-night-hotfire.jpg", 1600, {}),
    (M / "user" / "daq-v2-wired.jpg", "daq-panel/v2-wired.jpg", 1600, {}),  # Iltebir's replacement, upright
    (D / "014_daq_2026-10-13_IMG_0244.jpg", "daq-panel/v2-din-rail-build.jpg", 1600, {}),
    (PIC / "DAQ_moose1/thankyou_email/IMG_3478.jpg", "daq-panel/v2-din-closeup.jpg", 1400, {}),
    (PIC / "DAQ_moose1/thankyou_email/IMG_0401.jpg", "daq-panel/field-setup.jpg", 1600, {}),
    (PIC / "DAQ_moose1/thankyou_email/20260910_193524.jpg", "daq-panel/labjack-t7.jpg", 1400, {}),
    (D / "035_daq_2026-09-15_image.png", "daq-panel/panel-layout.png", 1800, {}),
    (PIC / "DAQ_moose1/DAQ_hardware_development.jpg", "daq-panel/v1-box.jpg", 1400, {}),
    (D / "041_daq_2026-08-13_IMG_5901.jpg", "daq-panel/v1-bench.jpg", 1400, {}),
    (PIC / "launchCanada2026/IMG_5726.jpg", "daq-panel/v1-launch-canada.jpg", 1400, {"crop": (0.08, 0.49, 0.80, 1.0)}),  # box + stand, not face (Iltebir)
    # Circuit boards
    (PIC / "PCB/1748823964368.jpeg", "circuit-boards/goose4-board.jpg", 1200, {}),
    (PIC / "PCB/1748823977946.jpeg", "circuit-boards/goose4-schematic.png", 1200, {}),
    (PIC / "PCB/20250613_133709.jpg", "circuit-boards/goose4-avionics-bay.jpg", 1400, {}),
    (PIC / "PCB/IMG_4821.jpg", "circuit-boards/goose4-bay-assembly.jpg", 1400, {}),
    (PIC / "PCB/Screenshot_2025-06-25_134356.png", "circuit-boards/saber-lite-layout.png", 1200, {}),
    (PIC / "PCB/Screenshot_2025-06-25_134409.png", "circuit-boards/saber-lite-3d.png", 1200, {}),
    (PIC / "PCB/Screenshot 2026-01-16 at 18-41-22 • Discord @tompham2112.png", "circuit-boards/tvc-fc-3d.png", 1200, {}),
    (M / "user" / "daq-pcb-3d-2026-12-17-cropped.png", "circuit-boards/daq-pcb-3d.png", 1200, {}),  # render sent by Iltebir, 2026-12-17; Altium axis marker painted out
    # Moose 1 feed system
    (PIC / "moose1/20260901_205951.jpg", "feed-system/stand-built.jpg", 1600, {}),
    (D / "157_prop_2026-08-12_IMG_5894.jpg", "feed-system/plumbing-manifold.jpg", 1600, {}),
    (D / "156_prop_2026-08-12_IMG_5895.jpg", "feed-system/stand-plumbing.jpg", 1600, {}),
    (PIC / "moose1/20260717_175956.jpg", "feed-system/components.jpg", 1400, {}),
    (M / "user" / "moose1-pid-legend.png", "feed-system/pid.png", 2000, {}),  # chosen by Iltebir 2026-12-17
    # Thrust vector control (Simulink screenshots)
    (M / "tvc/diagram.png", "tvc/control-loop.png", 1600, {}),
    (M / "tvc/simulink.png", "tvc/simulink-model.png", 1600, {}),
    (M / "tvc/swingtwist.png", "tvc/swing-twist.png", 1600, {}),
    (M / "tvc/controller.png", "tvc/cascade-controller.png", 1600, {}),
    (M / "tvc/attitude.png", "tvc/attitude-chain.png", 1800, {}),
    (M / "tvc/qerror.png", "tvc/quaternion-error.png", 1800, {}),
    (M / "tvc/axisangle.png", "tvc/axis-angle.png", 1800, {}),
    (M / "tvc/actuator.png", "tvc/actuator.png", 1800, {}),
    (M / "tvc/forces.png", "tvc/forces-moments.png", 1800, {}),
    (M / "tvc/inertia.png", "tvc/mass-inertia.png", 1800, {}),
    # SAR radar simulation (dark-theme renders from the sim)
    (M / "sar/fig5.png", "sar-radar/object-map.png", 1400, {}),
    (M / "sar/fig3.png", "sar-radar/matched-filter.png", 1400, {}),
    (M / "sar/fig4.png", "sar-radar/range-circles.png", 1400, {}),
    (M / "sar/fig2.png", "sar-radar/pulse-echo.png", 1400, {}),
    # sent by Iltebir 2026-12-17
    (M / "user" / "daq-box-at-test-site.jpg", "daq-panel/at-test-site.jpg", 1600, {}),
    (M / "user" / "goose4-stack-cad.png", "circuit-boards/goose4-stack-cad.png", 1600, {"crop": (310 / 1971, 0, 1, 980 / 1011)}),  # SolidWorks UI cropped off
    (M / "user" / "daq-v1-top.png", "daq-panel/v1-top.jpg", 1600, {}),  # only a 364px copy so far
    # Goose 4, breadboard to rocket (Iltebir's photos)
    (M / "user" / "goose4-breadboard.jpg", "circuit-boards/goose4-breadboard.jpg", 1600, {}),
    (M / "user" / "goose4-layout.png", "circuit-boards/goose4-layout.png", 1600, {}),  # only a 294px screenshot
    (M / "user" / "goose4-boards.jpg", "circuit-boards/goose4-boards.jpg", 1600, {"crop": (0, 0, 0.93, 1)}),  # breadboard edge cropped off
    (M / "user" / "goose4-bay-recovery.jpg", "circuit-boards/goose4-bay-recovery.jpg", 1600, {}),
    (M / "user" / "goose4-booth.jpg", "circuit-boards/goose4-booth.jpg", 1600, {"crop": (0.10, 0.38, 0.79, 0.84)}),  # wide banner: rocket and table, less crowd
    # Feed System CAD progression (Iltebir, in design order) and the three final renders
    (M / "user" / "cad" / "step-1.png", "feed-system/cad-step-1.jpg", 1600, {"bg": (255, 255, 255)}),
    (M / "user" / "cad" / "step-2.png", "feed-system/cad-step-2.jpg", 1600, {"bg": (255, 255, 255)}),
    (M / "user" / "cad" / "step-3.jpg", "feed-system/cad-step-3.jpg", 1600, {"bg": (255, 255, 255)}),
    (M / "user" / "cad" / "step-4.webp", "feed-system/cad-step-4.jpg", 1600, {"bg": (255, 255, 255)}),
    (M / "user" / "cad" / "step-5.png", "feed-system/cad-step-5.jpg", 1600, {"bg": (255, 255, 255)}),
    (M / "user" / "cad" / "render-1.webp", "feed-system/cad-render-1.jpg", 1600, {"gradient": True}),
    (M / "user" / "cad" / "render-2.webp", "feed-system/cad-render-2.jpg", 1600, {"gradient": True}),
    (M / "user" / "cad" / "render-3.webp", "feed-system/cad-render-3.jpg", 1600, {"gradient": True}),
    (M / "user" / "feed-tank-in-lab.jpg", "feed-system/tank-in-lab.jpg", 1400, {}),
]


def flatten(im, bg_color=(0, 0, 0)):
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, bg_color)
        bg.paste(im, mask=im.split()[-1])
        return bg
    return im.convert("RGB")


def on_dark_gradient(im, light=(0.46, 0.42), peak=(92, 96, 108)):
    """Composite a transparent render onto a soft light that falls off to pure
    black, then fade every edge to black so it melts into the page (#000)."""
    import numpy as np
    im = im.convert("RGBA")
    W, H = im.size
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    x /= W - 1
    y /= H - 1
    d = np.sqrt((x - light[0]) ** 2 + ((y - light[1]) / 0.8) ** 2)
    glow = np.clip(1 - d / 0.5, 0, 1) ** 1.6  # spotlight, gone before the edges
    bg = glow[..., None] * np.array(peak, np.float32)
    fg = np.asarray(im, np.float32)
    a = fg[..., 3:4] / 255
    out = fg[..., :3] * a + bg * (1 - a)
    # rounded-rectangle vignette: black at every edge, soft corners, wide falloff
    r = (np.abs((x - 0.5) / 0.5) ** 4 + np.abs((y - 0.5) / 0.5) ** 4) ** 0.25
    t = np.clip((1.0 - r) / 0.14, 0, 1)
    out *= (t * t * (3 - 2 * t))[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGB")


def encode(im, dst):
    buf = io.BytesIO()
    if dst.suffix == ".jpg":
        im.save(buf, "JPEG", quality=80, optimize=True, progressive=True)
    else:
        im.save(buf, "PNG", optimize=True)
        if buf.tell() > LIMIT:
            buf = io.BytesIO()
            im.quantize(256, method=Image.Quantize.FASTOCTREE).save(buf, "PNG", optimize=True)
    return buf.getvalue()


def process(src, rel, edge, opts):
    im = ImageOps.exif_transpose(Image.open(src))
    if opts.get("crop"):  # fractions of width/height: (left, top, right, bottom)
        W, H = im.size
        l, t, r, b = opts["crop"]
        im = im.crop((int(l * W), int(t * H), int(r * W), int(b * H)))
    if opts.get("gradient"):
        im = on_dark_gradient(im)
    elif opts.get("invert"):
        im = ImageOps.invert(flatten(im))
    else:
        im = flatten(im, opts.get("bg", (0, 0, 0)))
    if opts.get("rotate"):
        im = im.rotate(opts["rotate"], expand=True)
    im.thumbnail((edge, edge), Image.LANCZOS)
    dst = Path("src/assets") / rel
    dst.parent.mkdir(parents=True, exist_ok=True)
    data = encode(im, dst)
    if len(data) > LIMIT:
        sys.exit(f"{rel}: {len(data)} bytes after compression, over budget")
    dst.write_bytes(data)
    print(f"{rel:45s} {im.size[0]}x{im.size[1]} {len(data)//1024} KB")


def make_og(src=D / "003_daq_2026-11-16_IMG_0403.jpg", dst=Path("src/assets/og.jpg")):
    """1200x630 link-preview image: panel photo, darkened left side, name + focus."""
    from PIL import ImageDraw, ImageFont

    im = flatten(ImageOps.exif_transpose(Image.open(src)))
    w, h = im.size
    th = int(w * 630 / 1200)
    top = int((h - th) * 0.45)
    im = im.crop((0, top, w, top + th)).resize((1200, 630), Image.LANCZOS)
    shade = Image.new("L", (1200, 630))
    shade.putdata([min(230, max(0, 235 - x // 3, (y - 300) * 230 // 200)) for y in range(630) for x in range(1200)])
    im = Image.composite(Image.new("RGB", im.size), im, shade)
    d = ImageDraw.Draw(im)
    font = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
    d.text((64, 410), "ILTEBIR DANWAR", font=ImageFont.truetype(font, 64), fill="#ffffff")
    d.text((66, 495), "Avionics · PCB · Data acquisition", font=ImageFont.truetype(font.replace("-Bold", ""), 30), fill="#d4d4d4")
    im.save(dst, "JPEG", quality=82, optimize=True, progressive=True)
    print("og.jpg", dst.stat().st_size // 1024, "KB")



if __name__ == "__main__":
    missing = [str(s) for s, *_ in PICKS if not Path(s).exists()]
    if missing:
        sys.exit("missing sources:\n" + "\n".join(missing))
    for pick in PICKS:
        process(*pick)
    make_og()
