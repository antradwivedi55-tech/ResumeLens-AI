import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import type {
  HistoryRecord,
  JobMatchResult,
  MatchHistoryRecord,
  ResumeAnalysisResult,
} from '../shared/types.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'resumelens.db');
const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize relational schema (stores structured analysis metadata, NOT raw uploaded files)
db.exec(`
  CREATE TABLE IF NOT EXISTS analyses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    candidate_label TEXT NOT NULL,
    masked_email TEXT,
    source_file_name TEXT NOT NULL,
    file_type TEXT NOT NULL,
    completeness_score INTEGER NOT NULL,
    technical_skill_count INTEGER NOT NULL,
    soft_skill_count INTEGER NOT NULL,
    top_role TEXT NOT NULL,
    top_role_score INTEGER NOT NULL,
    extracted_skills_json TEXT NOT NULL,
    summary_payload_json TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    analysis_id INTEGER NOT NULL,
    role_id TEXT NOT NULL,
    role_title TEXT NOT NULL,
    fit_score INTEGER NOT NULL,
    cosine_similarity INTEGER NOT NULL,
    naive_bayes_probability INTEGER NOT NULL,
    skill_coverage INTEGER NOT NULL,
    matched_skills_json TEXT NOT NULL,
    missing_skills_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (analysis_id) REFERENCES analyses(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS job_matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    analysis_id INTEGER,
    job_title TEXT NOT NULL,
    company_name TEXT NOT NULL,
    overall_match_score INTEGER NOT NULL,
    tfidf_cosine_score INTEGER NOT NULL,
    skill_match_score INTEGER NOT NULL,
    verdict TEXT NOT NULL,
    matched_skills_json TEXT NOT NULL,
    missing_skills_json TEXT NOT NULL,
    payload_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (analysis_id) REFERENCES analyses(id) ON DELETE SET NULL
  );
`);

export function maskEmail(email: string | null): string | null {
  if (!email) return null;
  const parts = email.split('@');
  if (parts.length !== 2) return null;
  const [local, domain] = parts;
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
}

export function maskPhone(phone: string | null): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return '***';
  return `••••••${digits.slice(-4)}`;
}

export function saveAnalysisRecord(analysis: ResumeAnalysisResult): number {
  const topRole = analysis.recommendations[0];
  const maskedEmail = maskEmail(analysis.entities.email);

  // Store privacy-safe version (mask email/phone & cap raw preview rather than persisting raw file buffers)
  const sanitizedPayload: ResumeAnalysisResult = {
    ...analysis,
    entities: {
      ...analysis.entities,
      email: maskedEmail,
      phone: maskPhone(analysis.entities.phone),
    },
    fullText: analysis.fullText.slice(0, 8000),
  };

  const insertAnalysis = db.prepare(`
    INSERT INTO analyses (
      candidate_label, masked_email, source_file_name, file_type,
      completeness_score, technical_skill_count, soft_skill_count,
      top_role, top_role_score, extracted_skills_json, summary_payload_json, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertRec = db.prepare(`
    INSERT INTO recommendations (
      analysis_id, role_id, role_title, fit_score,
      cosine_similarity, naive_bayes_probability, skill_coverage,
      matched_skills_json, missing_skills_json, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const tx = db.transaction(() => {
    const info = insertAnalysis.run(
      analysis.entities.candidateName,
      maskedEmail,
      analysis.sourceFileName,
      analysis.fileType,
      analysis.completenessScore,
      analysis.technicalSkillCount,
      analysis.softSkillCount,
      topRole?.roleTitle ?? 'Generalist',
      topRole?.fitScore ?? 0,
      JSON.stringify(analysis.skills),
      JSON.stringify(sanitizedPayload),
      analysis.createdAt
    );

    const analysisId = Number(info.lastInsertRowid);

    for (const rec of analysis.recommendations.slice(0, 5)) {
      insertRec.run(
        analysisId,
        rec.roleId,
        rec.roleTitle,
        rec.fitScore,
        rec.cosineSimilarity,
        rec.naiveBayesProbability,
        rec.skillCoverage,
        JSON.stringify(rec.matchedCoreSkills),
        JSON.stringify(rec.missingCoreSkills),
        analysis.createdAt
      );
    }

    return analysisId;
  });

  return tx();
}

export function saveJobMatchRecord(match: JobMatchResult): number {
  const stmt = db.prepare(`
    INSERT INTO job_matches (
      analysis_id, job_title, company_name, overall_match_score,
      tfidf_cosine_score, skill_match_score, verdict,
      matched_skills_json, missing_skills_json, payload_json, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const info = stmt.run(
    match.analysisId,
    match.jobTitle,
    match.companyName,
    match.overallMatchScore,
    match.tfidfCosineScore,
    match.skillMatchScore,
    match.verdict,
    JSON.stringify(match.matchedSkills.map((s) => s.name)),
    JSON.stringify(match.missingSkills.map((s) => s.name)),
    JSON.stringify(match),
    match.createdAt
  );

  return Number(info.lastInsertRowid);
}

export function listAnalysisHistory(limit = 25): HistoryRecord[] {
  const stmt = db.prepare(`
    SELECT
      id,
      candidate_label AS candidateLabel,
      masked_email AS maskedEmail,
      source_file_name AS sourceFileName,
      file_type AS fileType,
      completeness_score AS completenessScore,
      technical_skill_count AS technicalSkillCount,
      soft_skill_count AS softSkillCount,
      top_role AS topRole,
      top_role_score AS topRoleScore,
      created_at AS createdAt
    FROM analyses
    ORDER BY id DESC
    LIMIT ?
  `);

  return stmt.all(limit) as HistoryRecord[];
}

export function getAnalysisById(id: number): ResumeAnalysisResult | null {
  const stmt = db.prepare(`SELECT id, summary_payload_json FROM analyses WHERE id = ?`);
  const row = stmt.get(id) as { id: number; summary_payload_json: string } | undefined;
  if (!row) return null;

  const parsed = JSON.parse(row.summary_payload_json) as ResumeAnalysisResult;
  return { ...parsed, id: row.id };
}

export function deleteAnalysisById(id: number): boolean {
  const stmt = db.prepare(`DELETE FROM analyses WHERE id = ?`);
  const info = stmt.run(id);
  return info.changes > 0;
}

export function listMatchHistory(limit = 20): MatchHistoryRecord[] {
  const stmt = db.prepare(`
    SELECT
      id,
      analysis_id AS analysisId,
      job_title AS jobTitle,
      company_name AS companyName,
      overall_match_score AS overallMatchScore,
      tfidf_cosine_score AS tfidfCosineScore,
      skill_match_score AS skillMatchScore,
      verdict,
      matched_skills_json AS matchedJson,
      missing_skills_json AS missingJson,
      created_at AS createdAt
    FROM job_matches
    ORDER BY id DESC
    LIMIT ?
  `);

  const rows = stmt.all(limit) as Array<{
    id: number;
    analysisId: number | null;
    jobTitle: string;
    companyName: string;
    overallMatchScore: number;
    tfidfCosineScore: number;
    skillMatchScore: number;
    verdict: string;
    matchedJson: string;
    missingJson: string;
    createdAt: string;
  }>;

  return rows.map((r) => ({
    id: r.id,
    analysisId: r.analysisId,
    jobTitle: r.jobTitle,
    companyName: r.companyName,
    overallMatchScore: r.overallMatchScore,
    tfidfCosineScore: r.tfidfCosineScore,
    skillMatchScore: r.skillMatchScore,
    verdict: r.verdict,
    matchedCount: (JSON.parse(r.matchedJson) as string[]).length,
    missingCount: (JSON.parse(r.missingJson) as string[]).length,
    createdAt: r.createdAt,
  }));
}

export function getDashboardStats(): {
  totalAnalyses: number;
  totalMatches: number;
  avgCompleteness: number;
  avgMatchScore: number;
} {
  const aStats = db
    .prepare(
      `SELECT COUNT(*) AS count, COALESCE(AVG(completeness_score), 0) AS avgScore FROM analyses`
    )
    .get() as { count: number; avgScore: number };

  const mStats = db
    .prepare(
      `SELECT COUNT(*) AS count, COALESCE(AVG(overall_match_score), 0) AS avgScore FROM job_matches`
    )
    .get() as { count: number; avgScore: number };

  return {
    totalAnalyses: aStats.count,
    totalMatches: mStats.count,
    avgCompleteness: Math.round(aStats.avgScore),
    avgMatchScore: Math.round(mStats.avgScore),
  };
}
