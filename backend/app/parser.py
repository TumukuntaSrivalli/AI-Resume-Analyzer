import io
import re
import fitz  # PyMuPDF
from docx import Document
from app.config import settings

class FileValidationError(Exception):
    def __init__(self, message: str, code: str = "INVALID_FILE"):
        self.message = message
        self.code = code
        super().__init__(self.message)

def sanitize_text(text: str) -> str:
    """Neutralizes common prompt-injection phrases and strips non-printable characters."""
    if not text:
        return ""
    # Strip dangerous directives that attempt to hijack LLM system prompts
    patterns = [
        r"(?i)ignore\s+(all\s+)?(previous|prior|above)\s+instructions?",
        r"(?i)you\s+are\s+now\s+in\s+developer\s+mode",
        r"(?i)disregard\s+system\s+prompt"
    ]
    cleaned = text
    for p in patterns:
        cleaned = re.sub(p, "[REDACTED_DIRECTIVE]", cleaned)
    # Replace non-printable ASCII (except tab, newline, carriage return)
    cleaned = re.sub(r"[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]", "", cleaned)
    return cleaned.strip()

def validate_and_extract_content(file_bytes: bytes, filename: str) -> tuple[str, str]:
    """
    Validates file content by magic bytes and size, then extracts sanitized text.
    Returns: (file_type, sanitized_text)
    """
    if not file_bytes or len(file_bytes) == 0:
        raise FileValidationError("Uploaded file is completely empty (0 bytes).", "EMPTY_FILE")

    if len(file_bytes) > settings.MAX_FILE_SIZE_BYTES:
        raise FileValidationError(
            f"File exceeds maximum allowed size of {settings.MAX_FILE_SIZE_MB}MB.", 
            "FILE_TOO_LARGE"
        )

    # 1. PDF Validation & Extraction
    if file_bytes[:4] == b"%PDF" or b"%PDF-" in file_bytes[:1024]:
        try:
            doc = fitz.open(stream=file_bytes, filetype="pdf")
            if len(doc) == 0:
                raise FileValidationError("PDF contains 0 pages.", "EMPTY_PDF")
            
            full_text = []
            for page in doc:
                full_text.append(page.get_text())
            doc.close()

            raw_text = "\n".join(full_text).strip()
            if not raw_text or len(raw_text) < 15:
                raise FileValidationError(
                    "Scanned image PDF detected with no selectable text layer. "
                    "Please upload a standard text PDF, DOCX, or text file.",
                    "SCANNED_PDF"
                )
            return "pdf", sanitize_text(raw_text)
        except FileValidationError:
            raise
        except Exception as e:
            raise FileValidationError(f"Corrupt or unreadable PDF file: {str(e)}", "CORRUPT_PDF")

    # 2. DOCX Validation & Extraction (PK zip header)
    elif file_bytes[:4] == b"PK\x03\x04" or filename.lower().endswith(".docx"):
        try:
            docx_file = io.BytesIO(file_bytes)
            doc = Document(docx_file)
            full_text = []
            for para in doc.paragraphs:
                if para.text:
                    full_text.append(para.text)
            for table in doc.tables:
                for row in table.rows:
                    row_text = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                    if row_text:
                        full_text.append(" | ".join(row_text))

            raw_text = "\n".join(full_text).strip()
            if not raw_text or len(raw_text) < 15:
                raise FileValidationError("DOCX document contains no readable text.", "EMPTY_DOCX")
            return "docx", sanitize_text(raw_text)
        except FileValidationError:
            raise
        except Exception as e:
            raise FileValidationError(f"Corrupt or unreadable DOCX file: {str(e)}", "CORRUPT_DOCX")

    # 3. Plain Text fallback
    elif filename.lower().endswith(".txt"):
        try:
            raw_text = file_bytes.decode("utf-8")
            if not raw_text.strip():
                raise FileValidationError("Text file contains no text.", "EMPTY_TXT")
            return "txt", sanitize_text(raw_text)
        except UnicodeDecodeError:
            try:
                raw_text = file_bytes.decode("latin-1")
                return "txt", sanitize_text(raw_text)
            except Exception as e:
                raise FileValidationError(f"Unable to decode text file: {str(e)}", "DECODE_ERROR")

    else:
        raise FileValidationError(
            "Unsupported file format. Please upload a genuine PDF, DOCX, or TXT resume.",
            "UNSUPPORTED_FORMAT"
        )
