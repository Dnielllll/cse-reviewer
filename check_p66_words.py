import fitz
doc = fitz.open(r'C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf')
p = doc[65]
words = p.get_text('words')
words.sort(key=lambda w: (round(w[1]/5)*5, w[0]))
for w in words[:45]:
    print(f"x={w[0]:5.1f}..{w[2]:5.1f} y={w[1]:5.1f} txt={w[4]}")
