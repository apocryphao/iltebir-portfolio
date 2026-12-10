"""Run the SAR sim headless with a dark theme and save every figure.
Usage: python3 scripts/render_sar_plots.py <path to SAR_sim> media-src/sar
"""
import numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
plt.style.use('dark_background')
plt.rcParams.update({'figure.facecolor':'#000','axes.facecolor':'#000','savefig.facecolor':'#000','grid.color':'#333'})
random.seed(7); np.random.seed(7)
out = sys.argv[2]; n = [0]
def save(*a, **k):
    for num in plt.get_fignums():
        n[0] += 1
        plt.figure(num).savefig(os.path.join(out, f'fig{n[0]}.png'), dpi=130, bbox_inches='tight')
    plt.close('all')
plt.show = save
os.chdir(sys.argv[1]); sys.path.insert(0, sys.argv[1])
runpy.run_path('main.py', run_name='__main__')
save()
