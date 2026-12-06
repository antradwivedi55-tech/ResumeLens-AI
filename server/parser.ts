import mammoth from 'mammoth';
import { extractText, getDocumentProxy } from 'unpdf';

export interface ParsedDocument {
  text: string;
  fileType: 'pdf' | 'docx';
  fileName: string;
  characterCount: number;
}

export class DocumentParseError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = 'DocumentParseError';
    this.statusCode = statusCode;
  }
}

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

function normalizeExtractedText(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\u0000/g, '')
    .trim();
}

function hasPdfMagicBytes(buffer: Buffer): boolean {
  if (buffer.length < 5) return false;
  const header = buffer.subarray(0, 1024).toString('latin1');
  return header.includes('%PDF-');
}

function hasZipMagicBytes(buffer: Buffer): boolean {
  if (buffer.length < 4) return false;
  return (
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    (buffer[2] === 0x03 || buffer[2] === 0x05 || buffer[2] === 0x07)
  );
}

export async function parseResumeBuffer(
  buffer: Buffer,
  originalName: string
): Promise<ParsedDocument> {
  if (!buffer || buffer.length === 0) {
    throw new DocumentParseError('The uploaded file is empty. Please upload a valid PDF or DOCX resume.');
  }

  if (buffer.length > MAX_FILE_BYTES) {
    throw new DocumentParseError('File size exceeds the 5 MB limit. Please upload a smaller PDF or DOCX file.', 413);
  }

  const safeName = originalName.replace(/[^a-zA-Z0-9._\- ]/g, '_').slice(0, 140);
  const lower = safeName.toLowerCase();

  if (lower.endsWith('.pdf')) {
    if (!hasPdfMagicBytes(buffer)) {
      throw new DocumentParseError(
        'Invalid PDF file header. The file has a .pdf extension but does not appear to be a valid PDF document.'
      );
    }

    try {
      const uint8 = new Uint8Array(buffer);
      const pdf = await getDocumentProxy(uint8);
      const result = await extractText(pdf, { mergePages: true });
      const text = normalizeExtractedText(
        Array.isArray(result.text) ? result.text.join('\n') : String(result.text ?? '')
      );

      if (text.length < 30) {
        throw new DocumentParseError(
          'No selectable text could be extracted from this PDF. It may be a scanned image-only PDF or empty document. Please upload a text-based PDF or DOCX.'
        );
      }

      return {
        text,
        fileType: 'pdf',
        fileName: safeName,
        characterCount: text.length,
      };
    } catch (err) {
      if (err instanceof DocumentParseError) throw err;
      throw new DocumentParseError(
        'Failed to read this PDF document. It may be corrupted or password-protected.'
      );
    }
  }

  if (lower.endsWith('.docx')) {
    if (!hasZipMagicBytes(buffer)) {
      throw new DocumentParseError(
        'Invalid DOCX file format. Please upload a genuine Microsoft Word .docx file (not an older .doc or renamed text file).'
      );
    }

    try {
      const result = await mammoth.extractRawText({ buffer });
      const text = normalizeExtractedText(result.value ?? '');

      if (text.length < 30) {
        throw new DocumentParseError(
          'The uploaded DOCX file does not contain enough readable text to analyze. Please verify the file is not blank or image-only.'
        );
      }

      return {
        text,
        fileType: 'docx',
        fileName: safeName,
        characterCount: text.length,
      };
    } catch (err) {
      if (err instanceof DocumentParseError) throw err;
      throw new DocumentParseError(
        'Failed to extract text from this DOCX file. Please ensure the file is uncorrupted and saved as .docx.'
      );
    }
  }

  throw new DocumentParseError(
    'Unsupported file type. Only .pdf and .docx files are accepted for resume upload.'
  );
}
