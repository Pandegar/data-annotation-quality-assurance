import {
  AlignmentType,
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
import {
  EDGE_CASE_RULES,
  QA_ERROR_LOG,
  TAXONOMY_DEFINITIONS,
} from '../data/project01Dataset';
import { REPORT_SECTIONS } from '../data/project01Content';

const NAVY = '0F172A';
const COBALT = '1D4ED8';
const LIGHT_BG = 'F1F5F9';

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

function makeHeaderCell(text: string, widthPct: number) {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: NAVY },
    margins: { top: 100, bottom: 100, left: 120, right: 120 },
    children: [
      new Paragraph({
        children: [new TextRun({ text, bold: true, color: 'FFFFFF', size: 18, font: 'Calibri' })],
      }),
    ],
  });
}

function makeBodyCell(text: string, widthPct: number, bold = false) {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
      left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
      right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    },
    children: [
      new Paragraph({
        children: [new TextRun({ text, bold, size: 18, color: '1E293B', font: 'Calibri' })],
      }),
    ],
  });
}

export async function exportProject01GuidelinesDocx(): Promise<void> {
  const doc = new Document({
    creator: 'Annotation Portfolio: Pandegar Auda',
    title: 'Project 01: Text Classification Annotation Guidelines',
    sections: [
      {
        children: [
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: 'INDEPENDENT PRACTICE / PORTFOLIO PROJECT  ·  STANDARD OPERATING PROCEDURE',
                size: 18,
                bold: true,
                color: COBALT,
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.TITLE,
            spacing: { after: 160 },
            children: [
              new TextRun({
                text: 'Project 01: Text Classification Annotation Guidelines',
                bold: true,
                size: 40,
                color: NAVY,
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            shading: { type: ShadingType.CLEAR, color: 'auto', fill: LIGHT_BG },
            spacing: { after: 280 },
            children: [
              new TextRun({
                text: 'Scope: 60 synthetic bilingual records (32 English, 28 Indonesian). This document defines label taxonomy, decision rules, edge cases, and quality standards. No real personal or confidential data is used.',
                size: 20,
                color: '334155',
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 120 },
            children: [new TextRun({ text: '1. Project Objectives', bold: true, color: NAVY, size: 28 })],
          }),
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({
                text: 'Assign consistent, reproducible multi-dimensional labels (Sentiment, Intent, Topic, Text Category, Contextual Modifier, and Difficulty) to English and Indonesian customer-facing text records. Prioritize pragmatic meaning over literal keyword polarity.',
                size: 21,
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 120 },
            children: [new TextRun({ text: '2. Label Taxonomy & Definitions', bold: true, color: NAVY, size: 28 })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeHeaderCell('Dimension', 15),
                  makeHeaderCell('Label', 18),
                  makeHeaderCell('Definition', 27),
                  makeHeaderCell('Inclusion Rule', 20),
                  makeHeaderCell('Exclusion Rule', 20),
                ],
              }),
              ...TAXONOMY_DEFINITIONS.map(
                (t) =>
                  new TableRow({
                    children: [
                      makeBodyCell(t.dimension, 15),
                      makeBodyCell(t.label, 18, true),
                      makeBodyCell(t.definition, 27),
                      makeBodyCell(t.inclusionRule, 20),
                      makeBodyCell(t.exclusionRule, 20),
                    ],
                  })
              ),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 280, after: 120 },
            children: [new TextRun({ text: '3. Edge Cases & Correct vs. Incorrect Examples', bold: true, color: NAVY, size: 28 })],
          }),
          ...EDGE_CASE_RULES.flatMap((ec) => [
            new Paragraph({
              spacing: { before: 160, after: 60 },
              children: [
                new TextRun({ text: `${ec.caseId}: ${ec.title}`, bold: true, color: COBALT, size: 22 }),
              ],
            }),
            new Paragraph({
              spacing: { after: 60 },
              children: [new TextRun({ text: `Rule: ${ec.rule}`, size: 20 })],
            }),
            new Paragraph({
              spacing: { after: 60 },
              children: [new TextRun({ text: `Example: "${ec.exampleText}"`, italics: true, size: 20, color: '334155' })],
            }),
            new Paragraph({
              spacing: { after: 100 },
              children: [
                new TextRun({ text: `Correct: ${ec.correctLabel}   |   `, bold: true, color: '166534', size: 19 }),
                new TextRun({ text: `Incorrect: ${ec.incorrectLabel}`, bold: true, color: '991B1B', size: 19 }),
              ],
            }),
          ]),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 240, after: 100 },
            children: [new TextRun({ text: '4. Quality Requirements & Honest Metrics Policy', bold: true, color: NAVY, size: 28 })],
          }),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: 'Every annotated record must pass Excel automated checks (unique Record_ID, zero blank label fields, exact taxonomy spelling). Annotators must document plain-language reasoning for every row. Because this portfolio dataset is single-annotator synthetic practice data, accuracy, precision, recall, and inter-annotator agreement scores are intentionally omitted rather than fabricated.',
                size: 20,
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, 'Project_01_Annotation_Guidelines.docx');
}

export async function exportProject01ReportDocx(): Promise<void> {
  const doc = new Document({
    creator: 'Annotation Portfolio: Pandegar Auda',
    title: 'Project 01: Text Classification Final Report',
    sections: [
      {
        children: [
          new Paragraph({
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: 'INDEPENDENT PRACTICE / PORTFOLIO PROJECT  ·  FINAL PROJECT REPORT',
                size: 18,
                bold: true,
                color: COBALT,
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.TITLE,
            spacing: { after: 180 },
            children: [
              new TextRun({
                text: 'Project 01: Bilingual Text Classification Report',
                bold: true,
                size: 40,
                color: NAVY,
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { after: 240 },
            children: [
              new TextRun({
                text: 'Dataset: 60 Synthetic Records (32 EN · 28 ID)   |   Tools: Excel, Word, PowerPoint   |   QA Revisions Logged: 10 Resolved',
                size: 19,
                color: '475569',
              }),
            ],
          }),
          ...REPORT_SECTIONS.flatMap((section) => [
            new Paragraph({
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 220, after: 100 },
              children: [new TextRun({ text: section.heading, bold: true, color: NAVY, size: 26 })],
            }),
            ...section.body.map(
              (p) =>
                new Paragraph({
                  spacing: { after: 120 },
                  children: [new TextRun({ text: p, size: 20, color: '1E293B', font: 'Calibri' })],
                })
            ),
          ]),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 240, after: 120 },
            children: [new TextRun({ text: 'Appendix: QA Error Log Summary (10 Resolved Items)', bold: true, color: NAVY, size: 26 })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeHeaderCell('Error ID', 11),
                  makeHeaderCell('Record', 10),
                  makeHeaderCell('Classification', 21),
                  makeHeaderCell('Severity', 11),
                  makeHeaderCell('Original → Corrected', 22),
                  makeHeaderCell('Resolution', 25),
                ],
              }),
              ...QA_ERROR_LOG.map(
                (e) =>
                  new TableRow({
                    children: [
                      makeBodyCell(e.errorId, 11, true),
                      makeBodyCell(e.recordId, 10),
                      makeBodyCell(e.errorType, 21),
                      makeBodyCell(e.severity, 11),
                      makeBodyCell(`${e.originalValue} → ${e.correctedValue}`, 22),
                      makeBodyCell(e.resolutionNote, 25),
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
  triggerDownload(blob, 'Project_01_Project_Report.docx');
}
