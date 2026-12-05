import asyncio,sys,base64,os,subprocess
from playwright.async_api import async_playwright
times=[float(a) for a in sys.argv[2:]] if len(sys.argv)>2 else None
out=sys.argv[1]
os.makedirs(out,exist_ok=True)
# les vraies vidéos : leurs images, une par image du montage (30 par seconde)
for n in ['bowling','dior','scintille']:
  if not os.path.exists(f'vframes/{n}/v0001.jpg'):
    os.makedirs(f'vframes/{n}',exist_ok=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',n+'.mp4','-q:v','3',f'vframes/{n}/v%04d.jpg'],check=True)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
    pg=await b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+os.path.abspath(os.environ.get('PAGE','paris-bd.html')));await pg.evaluate('ready')
    dur=await pg.evaluate('DUR');plan=await pg.evaluate('window.PLAN');print('DUR',dur,plan)
    import json;json.dump({'dur':dur,'plan':plan},open('plan.json','w'))  # pour bruitages.py
    T=times or [i/30 for i in range(int(dur*30))]
    for i,t in enumerate(T):
      await pg.evaluate(f"prep({t})")
      d=await pg.evaluate(f"(draw({t}),document.getElementById('c').toDataURL('image/png'))")
      open(f'{out}/f{i:04d}.png','wb').write(base64.b64decode(d.split(',')[1]))
    print('errs',errs[:3],len(T))
    await b.close()
asyncio.run(main())
