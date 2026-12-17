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
    (D / "000_daq_2026-12-05_IMG_0508.jpg", "daq-panel/gui-live-data.jpg", 1600, {}),
    (D / "010_daq_2026-10-28_IMG_0307.jpg", "daq-panel/v2-wired.jpg", 1600, {}),
    (D / "014_daq_2026-10-13_IMG_0244.jpg", "daq-panel/v2-din-rail-build.jpg", 1600, {}),
    (PIC / "DAQ_moose1/thankyou_email/IMG_3478.jpg", "daq-panel/v2-din-closeup.jpg", 1400, {}),
    (PIC / "DAQ_moose1/thankyou_email/IMG_0401.jpg", "daq-panel/field-setup.jpg", 1600, {}),
    (PIC / "DAQ_moose1/thankyou_email/20260910_193524.jpg", "daq-panel/labjack-t7.jpg", 1400, {}),
    (M / "hotfire-data/2026-11-21_george_IMG_3560.png", "daq-panel/connector-plate.jpg", 1400, {}),
    (D / "018_daq_2026-11-11_IMG_0353.png", "daq-panel/sensor-map.png", 1200, {}),
    (D / "048_daq_2026-06-21_image.png", "daq-panel/block-diagram.png", 1200, {}),
    (D / "035_daq_2026-09-15_image.png", "daq-panel/panel-layout.png", 1800, {}),
    (PIC / "DAQ_moose1/DAQ_hardware_development.jpg", "daq-panel/v1-box.jpg", 1400, {}),
    (D / "041_daq_2026-08-13_IMG_5901.jpg", "daq-panel/v1-bench.jpg", 1400, {}),
    (D / "044_daq_2026-07-08_image.png", "daq-panel/v1-enclosure-cad.jpg", 1200, {}),
    (D / "055_daq_2026-03-19_IMG_5458.jpg", "daq-panel/v1-breadboard.jpg", 1200, {}),
    (PIC / "launchCanada2026/IMG_5726.jpg", "daq-panel/v1-launch-canada.jpg", 1400, {}),
    # Circuit boards
    (PIC / "PCB/1748823964368.jpeg", "circuit-boards/goose4-board.jpg", 1200, {}),
    (PIC / "PCB/1748823977946.jpeg", "circuit-boards/goose4-schematic.png", 1200, {}),
    (PIC / "PCB/20250613_133709.jpg", "circuit-boards/goose4-avionics-bay.jpg", 1400, {}),
    (PIC / "PCB/IMG_4821.jpg", "circuit-boards/goose4-bay-assembly.jpg", 1400, {}),
    (PIC / "PCB/Screenshot_2025-06-25_134356.png", "circuit-boards/saber-lite-layout.png", 1200, {}),
    (PIC / "PCB/Screenshot_2025-06-25_134409.png", "circuit-boards/saber-lite-3d.png", 1200, {}),
    (PIC / "PCB/Screenshot 2026-01-16 at 18-41-22 • Discord @tompham2112.png", "circuit-boards/tvc-fc-3d.png", 1200, {}),
    (PIC / "PCB/Screenshot 2026-01-16 at 18-41-06 • Discord @tompham2112.png", "circuit-boards/tvc-fc-layout.png", 1200, {}),
    (M / "user" / "daq-pcb-3d-2026-12-17-cropped.png", "circuit-boards/daq-pcb-3d.png", 1200, {}),  # render sent by Iltebir, 2026-12-17; Altium axis marker painted out
    (D / "120_rocketdaq_2026-11-26_image.png", "circuit-boards/daq-pcb-mcu.png", 1200, {}),
    (D / "114_rocketdaq_2026-11-30_image.png", "circuit-boards/daq-pcb-outline.png", 1200, {}),
    # Moose 1 feed system
    (PIC / "moose1/20260901_205951.jpg", "feed-system/stand-built.jpg", 1600, {}),
    (D / "157_prop_2026-08-12_IMG_5894.jpg", "feed-system/plumbing-manifold.jpg", 1600, {}),
    (D / "156_prop_2026-08-12_IMG_5895.jpg", "feed-system/stand-plumbing.jpg", 1600, {}),
    (D / "147_prop_2026-09-06_image.png", "feed-system/plumbing-closeup.jpg", 1200, {}),
    (D / "150_prop_2026-08-13_IMG_5910.jpg", "feed-system/braided-lines.jpg", 1400, {}),
    (PIC / "moose1/20260717_175956.jpg", "feed-system/components.jpg", 1400, {}),
    (D / "094_feed_2026-01-27_PID1.png", "feed-system/pid.png", 2000, {}),
    (D / "071_feed_2026-03-04_shot3.png", "feed-system/routing-cad.jpg", 1500, {}),
    (D / "088_feed_2026-02-11_image.png", "feed-system/pressure-drop-table.png", 900, {}),
    (PIC / "moose1/Moose_Render_Front_6-19-2026.png", "feed-system/stand-render.jpg", 1600, {}),
    # Thrust vector control (Simulink screenshots)
    (M / "tvc/diagram.png", "tvc/control-loop.png", 1600, {}),
    (M / "tvc/simulink.png", "tvc/simulink-model.png", 1600, {}),
    (M / "tvc/swingtwist.png", "tvc/swing-twist.png", 1600, {}),
    (M / "tvc/controller.png", "tvc/cascade-controller.png", 1600, {}),
    # SAR radar simulation (dark-theme renders from the sim)
    (M / "sar/fig5.png", "sar-radar/object-map.png", 1400, {}),
    (M / "sar/fig3.png", "sar-radar/matched-filter.png", 1400, {}),
    (M / "sar/fig4.png", "sar-radar/range-circles.png", 1400, {}),
    (M / "sar/fig2.png", "sar-radar/pulse-echo.png", 1400, {}),
]


def flatten(im):
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (0, 0, 0))
        bg.paste(im, mask=im.split()[-1])
        return bg
    return im.convert("RGB")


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
    if opts.get("invert"):
        im = ImageOps.invert(flatten(im))
    else:
        im = flatten(im)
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
