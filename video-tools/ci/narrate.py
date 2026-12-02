"""Offline Turkish draft voice. Segment padding keeps the 6 x 10 s edit exact."""
import json, subprocess
from pathlib import Path
out = Path('video-tools/opus-motion-library/public/sun-moon')
out.mkdir(parents=True, exist_ok=True)
segments=json.loads(Path('video-tools/ci/narration.json').read_text())
for i, text in enumerate(segments):
    raw=out/f'raw-{i}.wav'
    subprocess.run(['espeak-ng', '-v','tr','-s','165','-w',str(raw),text],check=True)
    duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(raw)]))
    speed=max(1,duration/9.5)
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(raw),'-af',f'atempo={speed},apad','-t','10','-ar','44100','-ac','1',str(out/f'{i}.wav')],check=True)
listing=out/'concat.txt'
listing.write_text(''.join(f"file '{i}.wav'\n" for i in range(len(segments))))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(listing),'-c','copy',str(out/'narration.wav')],check=True)
