"""Plot tank pressure from the Elk hotfire LabJack logs as dark-theme SVGs.

Usage: python3 scripts/plot_hotfire.py media-src/hotfire-data/2026-11-16_rocketdaq*.csv
Writes src/assets/charts/hotfire-<HHMM>.svg (HHMM = local start time of the log).
"""
import csv
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

FG, MUTED, GRID, LINE = "#f2f2f2", "#a3a3a3", "#262626", "#ffffff"
OUT = Path("src/assets/charts")


def load(path):
    rows = list(csv.DictReader(open(path)))
    t0 = float(rows[0]["elapsed_s"])
    t = [float(r["elapsed_s"]) - t0 for r in rows]
    p = [float(r["PT2400_AIN1_PSI"]) for r in rows]
    return rows[0]["timestamp"], t, p


def plot(path):
    stamp, t, p = load(path)
    hhmm = stamp[11:13] + stamp[14:16]
    fig, ax = plt.subplots(figsize=(7.2, 3.4))
    fig.patch.set_alpha(0)
    ax.set_facecolor("none")
    ax.plot(t, p, color=LINE, lw=1.6)
    i = max(range(len(p)), key=p.__getitem__)
    ax.annotate(f"peak {p[i]:.0f} psi", (t[i], p[i]), xytext=(10, 8), textcoords="offset points",
                color=FG, fontsize=10)
    ax.set_xlabel("time from log start (s)", color=MUTED)
    ax.set_ylabel("tank pressure (psi)", color=MUTED)
    ax.grid(color=GRID, lw=0.8)
    ax.tick_params(colors=MUTED)
    for s in ax.spines.values():
        s.set_color(GRID)
    ax.set_ylim(bottom=-20)
    fig.tight_layout()
    OUT.mkdir(parents=True, exist_ok=True)
    out = OUT / f"hotfire-{hhmm}.svg"
    fig.savefig(out, format="svg", transparent=True)
    plt.close(fig)
    print(out, f"peak {p[i]:.1f} psi at {t[i]:.1f} s, {len(p)} samples")


if __name__ == "__main__":
    for f in sys.argv[1:]:
        plot(f)
