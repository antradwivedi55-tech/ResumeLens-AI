import express from 'express';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  deleteAnalysisById,
  getAnalysisById,
  getDashboardStats,
  listAnalysisHistory,
  listMatchHistory,
  saveAnalysisRecord,
  saveJobMatchRecord,
} from './server/database.ts';
import {
  JOB_ROLE_CORPUS,
  SAMPLE_JOB_DESCRIPTIONS,
  SAMPLE_RESUMES,
  SKILL_TAXONOMY,
} from './server/datasets.ts';
import {
  analyzeResumeText,
  matchResumeToJobDescription,
  runAutomatedTestSuite,
} from './server/mlEngine.ts';
import { DocumentParseError, parseResumeBuffer } from './server/parser.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const app = express();
app.use(express.json({ limit: '512kb' }));

// Memory-only storage so uploaded resumes are NEVER written to disk
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB max
    files: 1,
  },
});

// 1. Upload & Analyze PDF / DOCX Resume
app.post('/api/resumes/upload', (req, res) => {
  upload.single('resume')(req, res, async (multerErr) => {
    if (multerErr) {
      if (multerErr instanceof multer.MulterError && multerErr.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({
          error: 'File is too large. Maximum supported resume file size is 5 MB.',
        });
      }
      return res.status(400).json({ error: 'Upload failed. Please provide a valid PDF or DOCX file.' });
    }

    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No resume file was uploaded.' });
    }

    try {
      const parsed = await parseResumeBuffer(file.buffer, file.originalname);
      const analysis = analyzeResumeText(parsed.text, parsed.fileName, parsed.fileType);
      const savedId = saveAnalysisRecord(analysis);
      return res.json({ ...analysis, id: savedId });
    } catch (err) {
      if (err instanceof DocumentParseError) {
        return res.status(err.statusCode).json({ error: err.message });
      }
      return res.status(500).json({ error: 'An unexpected error occurred while analyzing the resume.' });
    }
  });
});

// 2. Analyze Pasted Resume Text or Sample Resume
app.post('/api/resumes/analyze-text', (req, res) => {
  const { text, sourceFileName } = req.body as {
    text?: unknown;
    sourceFileName?: unknown;
  };

  if (typeof text !== 'string' || text.trim().length < 30) {
    return res.status(400).json({
      error: 'Please enter or select at least 30 characters of resume text to analyze.',
    });
  }

  if (text.length > 100_000) {
    return res.status(413).json({
      error: 'Resume text is too long. Please keep input under 100,000 characters.',
    });
  }

  const safeLabel =
    typeof sourceFileName === 'string' && sourceFileName.trim().length > 0
      ? sourceFileName.trim().slice(0, 120)
      : 'Pasted Resume Text';

  const analysis = analyzeResumeText(text.trim(), safeLabel, 'text');
  const savedId = saveAnalysisRecord(analysis);
  return res.json({ ...analysis, id: savedId });
});

// 3. Parse Uploaded Job Description File (PDF/DOCX) to Text
app.post('/api/jd/extract', (req, res) => {
  upload.single('jdFile')(req, res, async (multerErr) => {
    if (multerErr) {
      return res.status(400).json({ error: 'Failed to read job description file (max 5 MB PDF/DOCX).' });
    }
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }
    try {
      const parsed = await parseResumeBuffer(file.buffer, file.originalname);
      return res.json({ text: parsed.text, fileName: parsed.fileName });
    } catch (err) {
      if (err instanceof DocumentParseError) {
        return res.status(err.statusCode).json({ error: err.message });
      }
      return res.status(500).json({ error: 'Could not extract text from this job description file.' });
    }
  });
});

// 4. Match Resume against Job Description (TF-IDF Cosine + Skill Gap)
app.post('/api/match', (req, res) => {
  const { resumeText, jdText, jobTitle, companyName, analysisId } = req.body as {
    resumeText?: unknown;
    jdText?: unknown;
    jobTitle?: unknown;
    companyName?: unknown;
    analysisId?: unknown;
  };

  if (typeof resumeText !== 'string' || resumeText.trim().length < 30) {
    return res.status(400).json({
      error: 'Please upload or select a resume first before running job description matching.',
    });
  }

  if (typeof jdText !== 'string' || jdText.trim().length < 30) {
    return res.status(400).json({
      error: 'Please paste or upload a job description (at least 30 characters).',
    });
  }

  if (resumeText.length > 100_000 || jdText.length > 100_000) {
    return res.status(413).json({ error: 'Input text exceeds maximum length limit.' });
  }

  const parsedAnalysisId =
    typeof analysisId === 'number' && Number.isInteger(analysisId) && analysisId > 0
      ? analysisId
      : null;

  const result = matchResumeToJobDescription(
    resumeText,
    jdText,
    typeof jobTitle === 'string' ? jobTitle : undefined,
    typeof companyName === 'string' ? companyName : undefined,
    parsedAnalysisId
  );

  const savedId = saveJobMatchRecord(result);
  return res.json({ ...result, id: savedId });
});

// 5. SQLite History & Stats
app.get('/api/history', (_req, res) => {
  return res.json({
    stats: getDashboardStats(),
    analyses: listAnalysisHistory(25),
    matches: listMatchHistory(20),
  });
});

app.get('/api/history/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid analysis ID.' });
  }
  const record = getAnalysisById(id);
  if (!record) {
    return res.status(404).json({ error: 'Analysis record not found.' });
  }
  return res.json(record);
});

app.delete('/api/history/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid analysis ID.' });
  }
  const deleted = deleteAnalysisById(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Record not found.' });
  }
  return res.json({ deleted: true, id });
});

// 6. Curated Datasets, Role Benchmarks & Sample Library
app.get('/api/datasets', (_req, res) => {
  return res.json({
    totalSkillsInTaxonomy: SKILL_TAXONOMY.length,
    totalRoles: JOB_ROLE_CORPUS.length,
    totalTrainingDocs: JOB_ROLE_CORPUS.reduce((acc, r) => acc + r.trainingDocuments.length, 0),
    roles: JOB_ROLE_CORPUS.map((r) => ({
      id: r.id,
      title: r.title,
      department: r.department,
      salaryBandIndia: r.salaryBandIndia,
      description: r.description,
      coreSkills: r.coreSkills,
      bonusSkills: r.bonusSkills,
      recommendedProjects: r.recommendedProjects,
      trainingDocCount: r.trainingDocuments.length,
    })),
    sampleResumes: SAMPLE_RESUMES,
    sampleJobDescriptions: SAMPLE_JOB_DESCRIPTIONS,
  });
});

// 7. Live Verification Test Suite Endpoint
app.get('/api/tests/run', async (_req, res) => {
  const results = await runAutomatedTestSuite();
  const passed = results.filter((r) => r.status === 'PASS').length;
  return res.json({
    executedAt: new Date().toISOString(),
    total: results.length,
    passed,
    failed: results.length - passed,
    results,
  });
});

async function startServer() {
  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ResumeLens AI server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
