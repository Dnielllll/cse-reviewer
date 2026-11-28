import fitz
doc = fitz.open(r'C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf')
p = doc[65] # page 66
for b in p.get_text('dict')['blocks'][:10]:
    if 'lines' in b:
        for l in b['lines']:
            for s in l['spans']:
                x0, x1 = s['bbox'][0], s['bbox'][2]
                y0 = s['bbox'][1]
                fl = s['flags']
                ft = s['font']
                tx = s['text']
                c = s['color']
                print(f"x={x0:5.1f}..{x1:5.1f} y={y0:5.1f} fl={fl:2d} c=#{c:06x} txt={repr(tx)}")
