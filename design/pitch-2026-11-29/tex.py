# Lays a real paper (or gouache) scan over each flat ground as a luminance detail map.
import sys, numpy as np
from PIL import Image, ImageFilter
S='/tmp/claude-0/-home-user-kult/5858bc0f-3e4d-5e77-8948-2106509399a1/scratchpad/pitch2'
def detail(f):
    im=Image.open(f'{S}/raw/{f}.png').convert('L').resize((1920,1080),Image.LANCZOS)
    a=np.asarray(im).astype(float)
    return a/a.mean()
D={'rag':detail('paper1'),'gouache':detail('paper2')}
plan={'paper-band':('rag',1.15),'paper-ros':('rag',1.15),'paper-plain':('rag',1.15),'cream-band':('rag',1.1),'oxblood-band':('gouache',2.2),'gold-band':('gouache',1.8)}
for name,(t,k) in plan.items():
    base=np.asarray(Image.open(f'{S}/bg/{name}.png').convert('RGB')).astype(float)
    out=base*(1+k*(D[t]-1))[...,None]
    out=np.clip(out,0,255).astype('uint8')
    Image.fromarray(out).save(f'{S}/bg/{name}.webp',quality=82,method=6)
    print(name, 'L range', np.percentile(out.mean(2),[1,50,99]).round(1))
