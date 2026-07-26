import pdfplumber
import sys
sys.stdout.reconfigure(encoding='utf-8')

pdf = pdfplumber.open('myData/deloitte-uk-embedded-finance.pdf')
text = ''
for p in pdf.pages:
    t = p.extract_text() or ''
    text += t + '\n---PAGE BREAK---\n'

with open('extracted/deloitte-uk-embedded-finance.txt', 'w', encoding='utf-8') as f:
    f.write(text)

print(text[:3000])
print(f'\n...({len(text)} total chars, {len(pdf.pages)} pages)')
