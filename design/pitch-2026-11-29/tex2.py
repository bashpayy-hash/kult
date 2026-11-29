# Lays the rag-paper (or gouache) scan over each slide's flat ground as a luminance detail map.
import json, numpy as np
from PIL import Image
S='/tmp/claude-0/-home-user-kult/5858bc0f-3e4d-5e77-8948-2106509399a1/scratchpad/pitch2'
def detail(f):
    a=np.asarray(Image.open(f'{S}/raw/{f}.png').convert('L').resize((1920,1080),Image.LANCZOS)).astype(float)
    return a/a.mean()
D={'rag':detail('paper1'),'gouache':detail('paper2')}
K={('rag','#f3ead6'):1.1,'rag':1.15,('gouache','#8c2a1c'):2.2,'gouache':1.8}
for v in json.load(open(S+'/grounds.json')):
    k=K.get((v['tex'],v['bg']),K[v['tex']])
    base=np.asarray(Image.open(f"{S}/bg2/{v['name']}.png").convert('RGB')).astype(float)
    out=np.clip(base*(1+k*(D[v['tex']]-1))[...,None],0,255).astype('uint8')
    Image.fromarray(out).save(f"{S}/bg2/{v['name']}.webp",quality=82,method=6)
print('ok')
