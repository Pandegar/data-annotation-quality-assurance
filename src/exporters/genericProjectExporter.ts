import ExcelJS from 'exceljs';
import {
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import PptxGenJS from 'pptxgenjs';
import type { ProjectId, ProjectSummaryInfo } from '../data/allProjectsTypes';
import { PROJECT_02_INFO, PROJECT_02_NER_RECORDS } from '../data/project02Ner';
import { PROJECT_03_EVAL_RECORDS, PROJECT_03_INFO } from '../data/project03AiEval';
import { PROJECT_04_INFO, PROJECT_04_QA_RECORDS } from '../data/project04Qa';
import { PROJECT_05_FACT_RECORDS, PROJECT_05_INFO } from '../data/project05FactCheck';
import { PROJECT_06_INDO_RECORDS, PROJECT_06_INFO } from '../data/project06IndoNlp';

const NAVY = '0F172A';
const COBALT = '1D4ED8';
const SLATE_BG = 'F1F5F9';
const SOFT_BLUE = 'EFF6FF';
const BORDER_HEX = 'CBD5E1';
const GREEN_BG = 'DCFCE7';
const GREEN_TEXT = '166534';
const AMBER_BG = 'FEF3C7';
const AMBER_TEXT = '92400E';
const RED_BG = 'FEE2E2';
const RED_TEXT = '991B1B';

const thinBorder: Partial<ExcelJS.Borders> = {
  top: { style: 'thin', color: { argb: BORDER_HEX } },
  left: { style: 'thin', color: { argb: BORDER_HEX } },
  bottom: { style: 'thin', color: { argb: BORDER_HEX } },
  right: { style: 'thin', color: { argb: BORDER_HEX } },
};

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function styleHeaderRow(row: ExcelJS.Row, fillHex = NAVY) {
  row.eachCell((cell) => {
    cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fillHex } };
    cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
    cell.border = thinBorder;
  });
  row.height = 28;
}

export function getProjectInfo(id: Exclude<ProjectId, 'p01'>): ProjectSummaryInfo {
  switch (id) {
    case 'p02':
      return PROJECT_02_INFO;
    case 'p03':
      return PROJECT_03_INFO;
    case 'p04':
      return PROJECT_04_INFO;
    case 'p05':
      return PROJECT_05_INFO;
    case 'p06':
      return PROJECT_06_INFO;
  }
}

interface RawAndAnnPayload {
  rawHeaders: string[];
  rawRows: (string | number)[][];
  annHeaders: string[];
  annRows: (string | number)[][];
  summaryTitle: string;
  summaryRows: [string, number][];
}

function getPayload(id: Exclude<ProjectId, 'p01'>): RawAndAnnPayload {
  if (id === 'p02') {
    const counts = new Map<string, number>();
    PROJECT_02_NER_RECORDS.forEach((r) =>
      r.entities.forEach((e) => counts.set(e.type, (counts.get(e.type) ?? 0) + 1))
    );
    return {
      rawHeaders: ['Record_ID', 'Language', 'Domain', 'Raw_Sentence'],
      rawRows: PROJECT_02_NER_RECORDS.map((r) => [r.id, r.language, r.sourceDomain, r.rawText]),
      annHeaders: ['Record_ID', 'Language', 'Tagged_Output', 'Entity_Count', 'Difficulty', 'Reasoning', 'QC_Status'],
      annRows: PROJECT_02_NER_RECORDS.map((r) => [
        r.id,
        r.language,
        r.taggedText,
        r.entities.length,
        r.difficulty,
        r.reasoning,
        r.qcStatus,
      ]),
      summaryTitle: 'Entity Type Frequency',
      summaryRows: Array.from(counts.entries()),
    };
  }
  if (id === 'p03') {
    const counts = new Map<string, number>();
    PROJECT_03_EVAL_RECORDS.forEach((r) => counts.set(r.winner, (counts.get(r.winner) ?? 0) + 1));
    return {
      rawHeaders: ['Record_ID', 'Language', 'Category', 'Prompt', 'Response_A', 'Response_B'],
      rawRows: PROJECT_03_EVAL_RECORDS.map((r) => [r.id, r.language, r.category, r.prompt, r.responseA, r.responseB]),
      annHeaders: [
        'Record_ID',
        'Factual_A',
        'Factual_B',
        'Relevance_A',
        'Relevance_B',
        'Complete_A',
        'Complete_B',
        'Clarity_A',
        'Clarity_B',
        'Instr_A',
        'Instr_B',
        'Winner',
        'Reasoning',
        'QC_Status',
      ],
      annRows: PROJECT_03_EVAL_RECORDS.map((r) => [
        r.id,
        r.factualA,
        r.factualB,
        r.relevanceA,
        r.relevanceB,
        r.completenessA,
        r.completenessB,
        r.clarityA,
        r.clarityB,
        r.instructionA,
        r.instructionB,
        r.winner,
        r.reasoning,
        r.qcStatus,
      ]),
      summaryTitle: 'Pairwise Winner Breakdown',
      summaryRows: Array.from(counts.entries()),
    };
  }
  if (id === 'p04') {
    const counts = new Map<string, number>();
    PROJECT_04_QA_RECORDS.forEach((r) =>
      counts.set(r.defectType, (counts.get(r.defectType) ?? 0) + 1)
    );
    return {
      rawHeaders: ['Record_ID', 'Batch_Date', 'Channel', 'Language', 'Raw_Text', 'Original_Label'],
      rawRows: PROJECT_04_QA_RECORDS.map((r) => [
        r.id,
        r.batchDate,
        r.channel,
        r.language,
        r.rawText,
        r.originalLabel,
      ]),
      annHeaders: ['Record_ID', 'Original_Label', 'Defect_Type', 'Severity', 'Corrected_Label', 'Resolution_Action', 'QC_Status'],
      annRows: PROJECT_04_QA_RECORDS.map((r) => [
        r.id,
        r.originalLabel,
        r.defectType,
        r.severity,
        r.correctedLabel,
        r.resolutionAction,
        r.qcStatus,
      ]),
      summaryTitle: 'Defect Classification Breakdown',
      summaryRows: Array.from(counts.entries()),
    };
  }
  if (id === 'p05') {
    const counts = new Map<string, number>();
    PROJECT_05_FACT_RECORDS.forEach((r) => counts.set(r.verdict, (counts.get(r.verdict) ?? 0) + 1));
    return {
      rawHeaders: ['Record_ID', 'Language', 'Domain', 'Claim_Text'],
      rawRows: PROJECT_05_FACT_RECORDS.map((r) => [r.id, r.language, r.domain, r.claimText]),
      annHeaders: ['Record_ID', 'Sub_Claims', 'Source_Reference', 'Evidence_Summary', 'Verdict', 'Source_Reliability', 'Reasoning', 'QC_Status'],
      annRows: PROJECT_05_FACT_RECORDS.map((r) => [
        r.id,
        r.subClaims,
        r.sourceReference,
        r.evidenceSummary,
        r.verdict,
        r.sourceReliability,
        r.reasoning,
        r.qcStatus,
      ]),
      summaryTitle: 'Verification Verdict Distribution',
      summaryRows: Array.from(counts.entries()),
    };
  }
  const counts = new Map<string, number>();
  PROJECT_06_INDO_RECORDS.forEach((r) => counts.set(r.register, (counts.get(r.register) ?? 0) + 1));
  return {
    rawHeaders: ['Record_ID', 'Channel', 'Register', 'Raw_Text'],
    rawRows: PROJECT_06_INDO_RECORDS.map((r) => [r.id, r.sourceChannel, r.register, r.rawText]),
    annHeaders: ['Record_ID', 'Register', 'Sentiment', 'Emotion', 'Sarcasm', 'Toxicity', 'Spam', 'Contextual_Meaning', 'Difficulty', 'QC_Status'],
    annRows: PROJECT_06_INDO_RECORDS.map((r) => [
      r.id,
      r.register,
      r.sentiment,
      r.emotion,
      r.isSarcasm,
      r.toxicity,
      r.isSpam,
      r.contextualMeaning,
      r.difficulty,
      r.qcStatus,
    ]),
    summaryTitle: 'Indonesian Register Distribution',
    summaryRows: Array.from(counts.entries()),
  };
}

export async function exportProjectExcel(id: Exclude<ProjectId, 'p01'>): Promise<void> {
  const info = getProjectInfo(id);
  const payload = getPayload(id);
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Annotation Portfolio: Pandegar Auda';
  wb.created = new Date('2026-02-10T09:00:00Z');

  // 1. README
  const readme = wb.addWorksheet('README');
  readme.columns = [{ width: 4 }, { width: 24 }, { width: 64 }];
  readme.mergeCells('B2:C2');
  readme.getCell('B2').value = `PROJECT ${info.number}: ${info.title.toUpperCase()}`;
  readme.getCell('B2').font = { size: 17, bold: true, color: { argb: 'FFFFFF' } };
  readme.getCell('B2').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } };
  readme.getCell('B2').alignment = { vertical: 'middle', indent: 1 };
  readme.getRow(2).height = 36;

  readme.mergeCells('B3:C3');
  readme.getCell('B3').value = `Annotation Portfolio · 2 Years Experience · Independent Practice (${info.recordCount} ${info.recordUnit}) · Synthetic Data`;
  readme.getCell('B3').font = { size: 10.5, italic: true, color: { argb: COBALT } };
  readme.getCell('B3').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SOFT_BLUE } };
  readme.getRow(3).height = 24;

  const meta = [
    ['Author Contact', 'pandegarauda@yahoo.com | https://www.linkedin.com/in/pandegar-auda-474a75365'],
    ['Experience', '2 years in AI Data Annotation, Evaluation & Quality Assurance'],
    ['Dataset Disclosure', 'Independent practice / synthetic data. No real customer or confidential records.'],
    ['Evaluation Metrics', 'No fabricated accuracy, precision, recall, F1, or inter-annotator agreement scores.'],
    ['Languages', info.languages],
  ];
  meta.forEach(([k, v], i) => {
    const r = readme.getRow(5 + i);
    r.getCell(2).value = k;
    r.getCell(2).font = { bold: true, size: 10, color: { argb: NAVY } };
    r.getCell(2).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SLATE_BG } };
    r.getCell(2).border = thinBorder;
    r.getCell(3).value = v;
    r.getCell(3).border = thinBorder;
    r.getCell(3).alignment = { wrapText: true, vertical: 'middle' };
    r.height = 24;
  });

  const idxHead = readme.getRow(12);
  idxHead.getCell(2).value = 'Worksheet';
  idxHead.getCell(3).value = 'Purpose';
  styleHeaderRow(idxHead, COBALT);
  info.sheetNames.forEach((s, i) => {
    const r = readme.getRow(13 + i);
    r.getCell(2).value = s.name;
    r.getCell(2).font = { bold: true, color: { argb: COBALT } };
    r.getCell(3).value = s.purpose;
    r.getCell(2).border = thinBorder;
    r.getCell(3).border = thinBorder;
    r.height = 24;
  });

  // 2. Guidelines
  const guide = wb.addWorksheet('Guidelines');
  guide.columns = [{ width: 24 }, { width: 38 }, { width: 38 }, { width: 36 }];
  const gHead = guide.addRow(['Term / Class', 'Definition', 'Decision Rule', 'Example']);
  styleHeaderRow(gHead);
  info.guidelines.forEach((g) => {
    const r = guide.addRow([g.term, g.definition, g.rule, g.example]);
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { wrapText: true, vertical: 'top' };
    });
    r.height = 38;
  });

  // 3. Raw_Data
  const raw = wb.addWorksheet('Raw_Data');
  const rHead = raw.addRow(payload.rawHeaders);
  styleHeaderRow(rHead);
  payload.rawRows.forEach((vals, idx) => {
    const r = raw.addRow(vals);
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { wrapText: true, vertical: 'middle' };
      if (idx % 2 === 1) c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'F8FAFC' } };
    });
    r.height = 30;
  });
  payload.rawHeaders.forEach((_, idx) => {
    raw.getColumn(idx + 1).width = idx === 0 ? 12 : idx >= payload.rawHeaders.length - 2 ? 48 : 18;
  });
  raw.views = [{ state: 'frozen', ySplit: 1 }];

  // 4. Annotation
  const ann = wb.addWorksheet('Annotation');
  const aHead = ann.addRow(payload.annHeaders);
  styleHeaderRow(aHead);
  payload.annRows.forEach((vals, idx) => {
    const r = ann.addRow(vals);
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { wrapText: true, vertical: 'middle' };
      if (idx % 2 === 1) c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'F8FAFC' } };
    });
    r.height = 34;
  });
  payload.annHeaders.forEach((h, idx) => {
    ann.getColumn(idx + 1).width = h.includes('Text') || h.includes('Output') || h.includes('Reasoning') || h.includes('Evidence') || h.includes('Meaning') || h.includes('Action') ? 46 : 16;
  });
  ann.views = [{ state: 'frozen', xSplit: 1, ySplit: 1 }];

  // 5. Validation (live formulas)
  const val = wb.addWorksheet('Validation');
  const vHead = val.addRow(['Record_ID', 'ID_Unique', 'Output_Present', 'Overall_Status']);
  styleHeaderRow(vHead, COBALT);
  const lastRow = payload.annRows.length + 1;
  payload.annRows.forEach((rowVals, i) => {
    const rn = i + 2;
    const r = val.getRow(rn);
    r.getCell(1).value = { formula: `Annotation!A${rn}`, result: String(rowVals[0]) };
    r.getCell(2).value = {
      formula: `IF(COUNTIF(Annotation!$A$2:$A$${lastRow},A${rn})=1,"OK","DUP")`,
      result: 'OK',
    };
    r.getCell(3).value = {
      formula: `IF(COUNTA(Annotation!B${rn}:C${rn})>0,"OK","BLANK")`,
      result: 'OK',
    };
    r.getCell(4).value = {
      formula: `IF(AND(B${rn}="OK",C${rn}="OK"),"PASS","REVIEW")`,
      result: 'PASS',
    };
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { horizontal: 'center', vertical: 'middle' };
    });
    r.getCell(4).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_BG } };
    r.getCell(4).font = { bold: true, color: { argb: GREEN_TEXT } };
    r.height = 22;
  });
  val.columns = [{ width: 14 }, { width: 14 }, { width: 16 }, { width: 16 }];

  // 6. Error_Log
  const err = wb.addWorksheet('Error_Log');
  err.columns = [
    { width: 14 },
    { width: 12 },
    { width: 24 },
    { width: 12 },
    { width: 24 },
    { width: 24 },
    { width: 46 },
  ];
  const eHead = err.addRow(['Error_ID', 'Record_ID', 'Category', 'Severity', 'Before', 'After', 'Resolution_Note']);
  styleHeaderRow(eHead);
  info.qaLog.forEach((e) => {
    const r = err.addRow([e.errorId, e.recordId, e.category, e.severity, e.beforeValue, e.afterValue, e.note]);
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { wrapText: true, vertical: 'middle' };
    });
    if (e.severity === 'Major') {
      r.getCell(4).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: RED_BG } };
      r.getCell(4).font = { bold: true, color: { argb: RED_TEXT } };
    } else if (e.severity === 'Moderate') {
      r.getCell(4).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: AMBER_BG } };
      r.getCell(4).font = { bold: true, color: { argb: AMBER_TEXT } };
    }
    r.height = 34;
  });

  // 7. QA_Summary
  const qa = wb.addWorksheet('QA_Summary');
  qa.columns = [{ width: 30 }, { width: 14 }, { width: 18 }];
  const sHead = qa.addRow([payload.summaryTitle, 'Count', 'Share']);
  styleHeaderRow(sHead, COBALT);
  payload.summaryRows.forEach(([label, count], idx) => {
    const rn = idx + 2;
    const r = qa.getRow(rn);
    r.getCell(1).value = label;
    r.getCell(2).value = count;
    r.getCell(3).value = {
      formula: `IFERROR(B${rn}/COUNTA(Raw_Data!$A$2:$A$${lastRow}),0)`,
      result: count / info.recordCount,
    };
    r.getCell(3).numFmt = '0.0%';
    r.eachCell((c, colNumber) => {
      c.border = thinBorder;
      c.alignment = { vertical: 'middle', horizontal: colNumber === 1 ? 'left' : 'center' };
    });
  });

  // 8. Dashboard
  const dash = wb.addWorksheet('Dashboard', { views: [{ showGridLines: false }] });
  dash.columns = [{ width: 4 }, { width: 26 }, { width: 22 }, { width: 22 }, { width: 26 }];
  dash.mergeCells('B2:E2');
  dash.getCell('B2').value = `PROJECT ${info.number} DASHBOARD: ${info.title.toUpperCase()}`;
  dash.getCell('B2').font = { size: 15, bold: true, color: { argb: 'FFFFFF' } };
  dash.getCell('B2').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } };
  dash.getCell('B2').alignment = { vertical: 'middle', indent: 1 };
  dash.getRow(2).height = 36;

  const kpis = [
    { col: 'B', label: 'TOTAL RECORDS', formula: `COUNTA(Raw_Data!A2:A${lastRow})`, result: info.recordCount },
    { col: 'C', label: 'VALIDATION PASS', formula: `COUNTIF(Validation!D2:D${lastRow},"PASS")`, result: info.recordCount },
    { col: 'D', label: 'QA LOG ENTRIES', formula: `COUNTA(Error_Log!A2:A${info.qaLog.length + 1})`, result: info.qaLog.length },
    { col: 'E', label: 'METRIC POLICY', formula: null, result: 'No Fabricated IAA' },
  ];
  kpis.forEach((k) => {
    const lbl = dash.getCell(`${k.col}4`);
    lbl.value = k.label;
    lbl.font = { size: 9.5, bold: true, color: { argb: '64748B' } };
    lbl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SLATE_BG } };
    lbl.alignment = { horizontal: 'center', vertical: 'middle' };
    lbl.border = thinBorder;

    const valCell = dash.getCell(`${k.col}5`);
    valCell.value = k.formula ? { formula: k.formula, result: k.result } : k.result;
    valCell.font = { size: 18, bold: true, color: { argb: NAVY } };
    valCell.alignment = { horizontal: 'center', vertical: 'middle' };
    valCell.border = thinBorder;
  });
  dash.getRow(4).height = 22;
  dash.getRow(5).height = 38;

  const buffer = await wb.xlsx.writeBuffer();
  triggerDownload(
    new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
    `${info.filePrefix}.xlsx`
  );
}

function makeDocCell(text: string, widthPct: number, isHeader = false) {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    shading: isHeader ? { type: ShadingType.CLEAR, color: 'auto', fill: NAVY } : undefined,
    margins: { top: 80, bottom: 80, left: 100, right: 100 },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
      left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
      right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    },
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: isHeader,
            size: 18,
            color: isHeader ? 'FFFFFF' : '1E293B',
            font: 'Calibri',
          }),
        ],
      }),
    ],
  });
}

export async function exportProjectDocx(id: Exclude<ProjectId, 'p01'>): Promise<void> {
  const info = getProjectInfo(id);
  const doc = new Document({
    creator: 'Annotation Portfolio: Pandegar Auda',
    title: `Project ${info.number}: ${info.title} Guidelines & Report`,
    sections: [
      {
        children: [
          new Paragraph({
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: `ANNOTATION PORTFOLIO · PROJECT ${info.number} · GUIDELINES & REPORT`,
                size: 18,
                bold: true,
                color: COBALT,
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.TITLE,
            spacing: { after: 140 },
            children: [new TextRun({ text: info.title, bold: true, size: 38, color: NAVY, font: 'Calibri' })],
          }),
          new Paragraph({
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: `Author: Pandegar Auda (2 Years Experience) · pandegarauda@yahoo.com · ${info.recordCount} ${info.recordUnit} (${info.languages}) · Synthetic independent practice dataset`,
                size: 19,
                color: '475569',
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 160, after: 100 },
            children: [new TextRun({ text: 'Annotation Guidelines & Rules', bold: true, color: NAVY, size: 26 })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeDocCell('Term / Class', 22, true),
                  makeDocCell('Definition', 28, true),
                  makeDocCell('Decision Rule', 28, true),
                  makeDocCell('Example', 22, true),
                ],
              }),
              ...info.guidelines.map(
                (g) =>
                  new TableRow({
                    children: [
                      makeDocCell(g.term, 22),
                      makeDocCell(g.definition, 28),
                      makeDocCell(g.rule, 28),
                      makeDocCell(g.example, 22),
                    ],
                  })
              ),
            ],
          }),
          ...info.reportSections.flatMap((sec) => [
            new Paragraph({
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 220, after: 80 },
              children: [new TextRun({ text: sec.heading, bold: true, color: NAVY, size: 26 })],
            }),
            ...sec.body.map(
              (p) => new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: p, size: 20 })] })
            ),
          ]),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 220, after: 100 },
            children: [new TextRun({ text: 'QA Error Log Summary', bold: true, color: NAVY, size: 26 })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeDocCell('Error ID', 14, true),
                  makeDocCell('Record', 12, true),
                  makeDocCell('Category', 22, true),
                  makeDocCell('Before → After', 24, true),
                  makeDocCell('Resolution Note', 28, true),
                ],
              }),
              ...info.qaLog.map(
                (q) =>
                  new TableRow({
                    children: [
                      makeDocCell(q.errorId, 14),
                      makeDocCell(q.recordId, 12),
                      makeDocCell(q.category, 22),
                      makeDocCell(`${q.beforeValue} → ${q.afterValue}`, 24),
                      makeDocCell(q.note, 28),
                    ],
                  })
              ),
            ],
          }),
        ],
      },
    ],
  });
  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `${info.filePrefix}_Guidelines_Report.docx`);
}

export async function exportProjectPptx(id: Exclude<ProjectId, 'p01'>): Promise<void> {
  const info = getProjectInfo(id);
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Pandegar Auda: Annotation Portfolio';
  pptx.title = `Project ${info.number}: ${info.title}`;

  info.slides.forEach((s, idx) => {
    const slide = pptx.addSlide();
    if (idx === 0) {
      slide.background = { color: NAVY };
      slide.addText(`ANNOTATION PORTFOLIO  ·  PROJECT ${info.number}`, {
        x: 0.75,
        y: 1.6,
        w: 11,
        h: 0.4,
        fontSize: 12,
        bold: true,
        color: '93C5FD',
        fontFace: 'Calibri',
      });
      slide.addText(s.title, {
        x: 0.75,
        y: 2.15,
        w: 11.5,
        h: 1.1,
        fontSize: 38,
        bold: true,
        color: 'FFFFFF',
        fontFace: 'Calibri',
      });
      slide.addText(s.subtitle, {
        x: 0.75,
        y: 3.35,
        w: 10.5,
        h: 0.6,
        fontSize: 18,
        color: 'CBD5E1',
        fontFace: 'Calibri',
      });
      slide.addText(
        `Pandegar Auda · 2 Years Experience · pandegarauda@yahoo.com · ${s.bullets.join('  |  ')}`,
        {
          x: 0.75,
          y: 5.9,
          w: 11.8,
          h: 0.6,
          fontSize: 12,
          color: '94A3B8',
          fontFace: 'Calibri',
        }
      );
    } else {
      slide.background = { color: 'F8FAFC' };
      slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.08, fill: { color: COBALT }, line: { type: 'none' } });
      slide.addText(`SLIDE ${String(s.number).padStart(2, '0')} OF ${info.slides.length}`, {
        x: 0.75,
        y: 0.45,
        w: 4,
        h: 0.3,
        fontSize: 10,
        bold: true,
        color: COBALT,
        fontFace: 'Calibri',
      });
      slide.addText(s.title, {
        x: 0.75,
        y: 0.8,
        w: 11.8,
        h: 0.75,
        fontSize: 28,
        bold: true,
        color: NAVY,
        fontFace: 'Calibri',
      });
      slide.addText(s.subtitle, {
        x: 0.75,
        y: 1.55,
        w: 11.2,
        h: 0.45,
        fontSize: 14,
        color: '475569',
        fontFace: 'Calibri',
      });
      slide.addText(
        s.bullets.map((b) => ({ text: b, options: { bullet: { indent: 18 }, breakLine: true, paraSpaceAfter: 16 } })),
        { x: 0.85, y: 2.4, w: 11.2, h: 3.9, fontSize: 19, color: '1E293B', fontFace: 'Calibri' }
      );
      slide.addText(`Annotation Portfolio · Project ${info.number}: ${info.title}`, {
        x: 0.75,
        y: 6.9,
        w: 10,
        h: 0.35,
        fontSize: 10,
        color: '64748B',
        fontFace: 'Calibri',
      });
    }
  });

  await pptx.writeFile({ fileName: `${info.filePrefix}_Presentation.pptx` });
}
