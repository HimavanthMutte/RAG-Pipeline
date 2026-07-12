# pyrefly: ignore [missing-import]
from fastapi import FastAPI, Request
# pyrefly: ignore [missing-import]
import fitz

# pyrefly: ignore [missing-import]
from docx import Document

app = FastAPI()


@app.get("/")
def health():
    return {
        "status": "Parser Service Running"
    }

@app.post("/parse-pdf")
async def parse_pdf(request: Request):
    try:
        data = await request.json()
        filepath = data["filepath"]
        filepath = "../../" + filepath
        doc = fitz.open(filepath)
        text = []
        for page in doc:
            text.append(page.get_text())
        text = "".join(text)
        metadata = doc.metadata
        return {
            "metadata": metadata,
            "pages": len(doc),
            "text": text
        }

    except Exception as e:
        return {
            "error": str(e)
    }

@app.post("/parse-docx")
async def parse_docx(request: Request):
    try:
        data = await request.json()
        filepath = data["filepath"]
        filepath = "../../" + filepath
        doc = Document(filepath)
        text = []
        for para in doc.paragraphs:
            text.append(para.text + "\n")
        text = "".join(text)
        metadata = doc.core_properties
        return {
            "metadata": {
            "author": metadata.author,
            "title": metadata.title,
            "subject": metadata.subject,
            "keywords": metadata.keywords,
            "created": str(metadata.created),
            "modified": str(metadata.modified),
            "last_modified_by": metadata.last_modified_by
            },
            "text": text
        }
    except Exception as e:
        return {
            "error": str(e)
    }