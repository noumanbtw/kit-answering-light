"""Render the bundled original 60-second 3D sample to a silent MP4."""
import argparse,base64,shutil,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser()
parser.add_argument("--width",type=int,default=1280,choices=[640,960,1280,1920])
parser.add_argument("--out",type=Path,default=Path("Kit and the Answering Light-Demo.mp4"))
parser.add_argument("--seconds",type=int,choices=range(1,61),default=60,metavar="1-60")
args=parser.parse_args()
if args.out.exists():raise SystemExit("Choose a new --out path to preserve the existing file.")
if not shutil.which("ffmpeg"):raise SystemExit("FFmpeg is required on PATH.")
with sync_playwright() as p:
 b=p.chromium.launch(channel="chromium",headless=True,args=["--enable-gpu","--ignore-gpu-blocklist"])
 try:
  page=b.new_page(offline=True)
  page.goto((Path(__file__).resolve().parent.parent/"assets"/"demo.html").as_uri()+"?w="+str(args.width))
  page.wait_for_function("typeof window.frame==='function'",timeout=18000)
  cmd="ffmpeg -loglevel error -n -f image2pipe -framerate 24 -c:v mjpeg -i - -an -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:v libx264 -crf 17 -preset veryfast -movflags +faststart".split()
  proc=subprocess.Popen(cmd+[str(args.out)],stdin=subprocess.PIPE)
  try:
   for i in range(24*args.seconds):
    data=page.evaluate('i=>frame(i,"video")',i)
    proc.stdin.write(base64.b64decode(data.split(',')[1]))
    if i%120==0:print('Frame',i,flush=True)
  finally:
   proc.stdin.close()
   if proc.wait()!=0:raise SystemExit("FFmpeg failed")
 finally:b.close()
print(args.out.resolve())
