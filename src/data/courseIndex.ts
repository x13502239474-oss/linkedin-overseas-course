import { CHAPTERS } from './chapters';
import { STAGES } from './stages';
import { GLOSSARY_TERMS } from './glossary';
import { ENGLISH_TEMPLATES } from './templates';
import { CHECKLIST_ITEMS } from './checklist';
import { CASE_STUDIES } from './cases';
import { DIAGNOSTIC_MATRIX, METRICS_GUIDE } from './metrics';

export const COURSE_STATS = {
  stageCount: STAGES.length,
  chapterCount: CHAPTERS.length,
  sectionCount: CHAPTERS.reduce((sum, ch) => sum + ch.sections.length, 0),
  glossaryCount: GLOSSARY_TERMS.length,
  templateCount: ENGLISH_TEMPLATES.length,
  checklistCount: CHECKLIST_ITEMS.length,
  caseCount: CASE_STUDIES.length,
  metricCount: METRICS_GUIDE.length,
  diagnosticCount: DIAGNOSTIC_MATRIX.length,
  totalReadMinutes: CHAPTERS.reduce((sum, ch) => sum + ch.readMinutes, 0),
};
