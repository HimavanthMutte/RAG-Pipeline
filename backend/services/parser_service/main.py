# pyrefly: ignore [missing-import]
from fastapi import FastAPI, Request
# pyrefly: ignore [missing-import]
import fitz


app = FastAPI()


@app.get("/")
def health():
    return {
        "status": "Parser Service Running"
    }

@app.post("/parse")
async def parse(request: Request):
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