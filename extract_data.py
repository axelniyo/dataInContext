import pdfplumber
import os

data_dir = os.path.join(os.path.dirname(__file__), "myData")
output_dir = os.path.join(os.path.dirname(__file__), "extracted")
os.makedirs(output_dir, exist_ok=True)

for pdf_file in os.listdir(data_dir):
    if pdf_file.endswith(".pdf"):
        pdf_path = os.path.join(data_dir, pdf_file)
        out_path = os.path.join(output_dir, pdf_file.replace(".pdf", ".txt"))
        print(f"\n{'='*60}")
        print(f"Extracting: {pdf_file}")
        print(f"{'='*60}")
        try:
            with pdfplumber.open(pdf_path) as pdf:
                all_text = []
                for i, page in enumerate(pdf.pages):
                    text = page.extract_text()
                    if text:
                        all_text.append(f"--- PAGE {i+1} ---\n{text}")
                
                full_text = "\n\n".join(all_text)
                with open(out_path, "w", encoding="utf-8") as f:
                    f.write(full_text)
                
                # Print first 2000 chars as preview
                print(full_text[:2000])
                print(f"\n... ({len(full_text)} total chars, {len(pdf.pages)} pages)")
        except Exception as e:
            print(f"Error: {e}")
