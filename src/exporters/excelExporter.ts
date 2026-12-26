import ExcelJS from 'exceljs';
import {
  ALLOWED_VALUES,
  EDGE_CASE_RULES,
  PROJECT_01_RECORDS,
  QA_ERROR_LOG,
  TAXONOMY_DEFINITIONS,
} from '../data/project01Dataset';
import { EXCEL_SHEET_SPECS } from '../data/project01Content';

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

function styleHeaderRow(row: ExcelJS.Row, fillHex = NAVY) {
  row.eachCell((cell) => {
    cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fillHex } };
    cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
    cell.border = thinBorder;
  });
  row.height = 28;
}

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

export async function exportProject01Excel(): Promise<void> {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Annotation Portfolio: Pandegar Auda';
  wb.created = new Date('2026-02-05T09:00:00Z');
  wb.modified = new Date('2026-02-05T09:00:00Z');

  // ---------------------------------------------------------------------------
  // 1. README
  // ---------------------------------------------------------------------------
  const readme = wb.addWorksheet('README', { views: [{ showGridLines: true }] });
  readme.columns = [
    { width: 6 },
    { width: 24 },
    { width: 54 },
    { width: 34 },
  ];

  readme.mergeCells('B2:D2');
  const titleCell = readme.getCell('B2');
  titleCell.value = 'PROJECT 01: BILINGUAL TEXT CLASSIFICATION (EN / ID)';
  titleCell.font = { name: 'Calibri', size: 18, bold: true, color: { argb: 'FFFFFF' } };
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } };
  titleCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
  readme.getRow(2).height = 38;

  readme.mergeCells('B3:D3');
  const subCell = readme.getCell('B3');
  subCell.value = 'Independent Practice / Portfolio Project  |  Synthetic Dataset (60 Records)  |  Microsoft Excel Implementation';
  subCell.font = { name: 'Calibri', size: 11, italic: true, color: { argb: COBALT } };
  subCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SOFT_BLUE } };
  subCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
  readme.getRow(3).height = 24;

  const metaRows = [
    ['Project Classification', 'Independent Practice / Portfolio Project (NOT real client or employer data).'],
    ['Dataset Provenance', '60 completely synthetic English (32) and Indonesian (28) customer-style messages.'],
    ['Privacy Compliance', 'Zero real personal, financial, or confidential data. Placeholder names/IDs only.'],
    ['Evaluation Disclaimer', 'Single-annotator synthetic dataset: Accuracy, Precision, Recall, F1, and IAA are intentionally NOT fabricated.'],
    ['Tools & Compatibility', 'Microsoft Excel 365 / 2021+ (uses IF, IFS, COUNTIF, COUNTIFS, SUMIF, INDEX/MATCH, XLOOKUP-ready formulas, IFERROR, Data Validation, Conditional Formatting).'],
  ];

  metaRows.forEach(([label, val], idx) => {
    const r = readme.getRow(5 + idx);
    r.getCell(2).value = label;
    r.getCell(2).font = { bold: true, size: 10.5, color: { argb: NAVY } };
    r.getCell(2).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SLATE_BG } };
    r.getCell(2).border = thinBorder;
    readme.mergeCells(`C${5 + idx}:D${5 + idx}`);
    r.getCell(3).value = val;
    r.getCell(3).font = { size: 10.5, color: { argb: '1E293B' } };
    r.getCell(3).alignment = { wrapText: true, vertical: 'middle' };
    r.getCell(3).border = thinBorder;
    r.getCell(4).border = thinBorder;
    r.height = 26;
  });

  readme.getCell('B12').value = 'WORKBOOK NAVIGATION INDEX';
  readme.getCell('B12').font = { bold: true, size: 12, color: { argb: NAVY } };
  const idxHeader = readme.getRow(13);
  idxHeader.getCell(1).value = '#';
  idxHeader.getCell(2).value = 'Worksheet';
  idxHeader.getCell(3).value = 'Purpose';
  idxHeader.getCell(4).value = 'Excel Techniques Used';
  styleHeaderRow(idxHeader, COBALT);

  EXCEL_SHEET_SPECS.forEach((spec, i) => {
    const r = readme.getRow(14 + i);
    r.getCell(1).value = spec.order;
    r.getCell(1).alignment = { horizontal: 'center', vertical: 'middle' };
    r.getCell(2).value = spec.name;
    r.getCell(2).font = { bold: true, color: { argb: COBALT } };
    r.getCell(3).value = spec.purpose;
    r.getCell(4).value = spec.keyFeatures.join(' · ');
    [1, 2, 3, 4].forEach((c) => {
      r.getCell(c).border = thinBorder;
      r.getCell(c).alignment = { ...r.getCell(c).alignment, vertical: 'middle', wrapText: true };
      if (i % 2 === 1) {
        r.getCell(c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'F8FAFC' } };
      }
    });
    r.height = 28;
  });

  // ---------------------------------------------------------------------------
  // 2. Guidelines (Taxonomy + Data Validation Sources + Edge Cases)
  // ---------------------------------------------------------------------------
  const guide = wb.addWorksheet('Guidelines');
  guide.columns = [
    { width: 16 },
    { width: 22 },
    { width: 38 },
    { width: 34 },
    { width: 34 },
    { width: 34 },
    { width: 4 },
    { width: 18 }, // H: Sentiment list
    { width: 22 }, // I: Intent list
    { width: 22 }, // J: Topic list
    { width: 22 }, // K: Category list
    { width: 20 }, // L: Contextual list
    { width: 18 }, // M: Difficulty list
    { width: 22 }, // N: QC Status list
  ];

  const gHead = guide.getRow(1);
  gHead.values = [
    'Dimension',
    'Label',
    'Definition',
    'Inclusion Rule',
    'Exclusion Rule',
    'Example',
    '',
    'LIST_Sentiment',
    'LIST_Intent',
    'LIST_Topic',
    'LIST_Category',
    'LIST_Contextual',
    'LIST_Difficulty',
    'LIST_QC_Status',
  ];
  styleHeaderRow(gHead);

  TAXONOMY_DEFINITIONS.forEach((t, i) => {
    const r = guide.getRow(2 + i);
    r.getCell(1).value = t.dimension;
    r.getCell(2).value = t.label;
    r.getCell(2).font = { bold: true, color: { argb: NAVY } };
    r.getCell(3).value = t.definition;
    r.getCell(4).value = t.inclusionRule;
    r.getCell(5).value = t.exclusionRule;
    r.getCell(6).value = t.example;
    [1, 2, 3, 4, 5, 6].forEach((c) => {
      r.getCell(c).border = thinBorder;
      r.getCell(c).alignment = { wrapText: true, vertical: 'top' };
    });
    r.height = 38;
  });

  ALLOWED_VALUES.sentiment.forEach((v, i) => (guide.getCell(2 + i, 8).value = v));
  ALLOWED_VALUES.intent.forEach((v, i) => (guide.getCell(2 + i, 9).value = v));
  ALLOWED_VALUES.topic.forEach((v, i) => (guide.getCell(2 + i, 10).value = v));
  ALLOWED_VALUES.category.forEach((v, i) => (guide.getCell(2 + i, 11).value = v));
  ALLOWED_VALUES.contextual.forEach((v, i) => (guide.getCell(2 + i, 12).value = v));
  ALLOWED_VALUES.difficulty.forEach((v, i) => (guide.getCell(2 + i, 13).value = v));
  ALLOWED_VALUES.qcStatus.forEach((v, i) => (guide.getCell(2 + i, 14).value = v));

  const ecStart = TAXONOMY_DEFINITIONS.length + 4;
  guide.getCell(ecStart, 1).value = 'EDGE CASE RULES & EXAMPLES';
  guide.getCell(ecStart, 1).font = { bold: true, size: 12, color: { argb: NAVY } };

  const ecHead = guide.getRow(ecStart + 1);
  ecHead.values = ['Case ID', 'Title', 'Decision Rule', 'Example Text', 'Correct Label', 'Incorrect Label'];
  styleHeaderRow(ecHead, COBALT);

  EDGE_CASE_RULES.forEach((ec, i) => {
    const r = guide.getRow(ecStart + 2 + i);
    r.values = [ec.caseId, ec.title, ec.rule, ec.exampleText, ec.correctLabel, ec.incorrectLabel];
    [1, 2, 3, 4, 5, 6].forEach((c) => {
      r.getCell(c).border = thinBorder;
      r.getCell(c).alignment = { wrapText: true, vertical: 'top' };
    });
    r.getCell(5).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_BG } };
    r.getCell(5).font = { color: { argb: GREEN_TEXT }, bold: true };
    r.getCell(6).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: RED_BG } };
    r.getCell(6).font = { color: { argb: RED_TEXT } };
    r.height = 44;
  });

  // ---------------------------------------------------------------------------
  // 3. Raw_Data
  // ---------------------------------------------------------------------------
  const raw = wb.addWorksheet('Raw_Data');
  raw.columns = [
    { header: 'Record_ID', key: 'id', width: 12 },
    { header: 'Received_Date', key: 'receivedDate', width: 15 },
    { header: 'Source_Channel', key: 'sourceChannel', width: 20 },
    { header: 'Language', key: 'language', width: 12 },
    { header: 'Raw_Text', key: 'rawText', width: 72 },
    { header: 'Batch_Tag', key: 'batchTag', width: 18 },
  ];
  styleHeaderRow(raw.getRow(1));

  PROJECT_01_RECORDS.forEach((rec, i) => {
    const r = raw.addRow({
      id: rec.id,
      receivedDate: rec.receivedDate,
      sourceChannel: rec.sourceChannel,
      language: rec.language,
      rawText: rec.rawText,
      batchTag: 'SYNTHETIC_B01',
    });
    r.eachCell((cell) => {
      cell.border = thinBorder;
      cell.alignment = { vertical: 'middle', wrapText: true };
      if (i % 2 === 1) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'F8FAFC' } };
      }
    });
    r.height = 30;
  });
  raw.autoFilter = 'A1:F61';
  raw.views = [{ state: 'frozen', ySplit: 1 }];

  // ---------------------------------------------------------------------------
  // 4. Annotation (formulas referencing Raw_Data + Data Validation dropdowns)
  // ---------------------------------------------------------------------------
  const ann = wb.addWorksheet('Annotation');
  ann.columns = [
    { header: 'Record_ID', width: 12 },
    { header: 'Language', width: 10 },
    { header: 'Raw_Text_Ref', width: 52 },
    { header: 'Sentiment', width: 13 },
    { header: 'Intent', width: 19 },
    { header: 'Topic', width: 20 },
    { header: 'Category', width: 19 },
    { header: 'Contextual', width: 18 },
    { header: 'Difficulty', width: 16 },
    { header: 'Annotator_Reasoning', width: 46 },
    { header: 'Validation_Status', width: 18 },
    { header: 'QC_Status', width: 21 },
    { header: 'Final_Label_Code', width: 34 },
  ];
  styleHeaderRow(ann.getRow(1));

  PROJECT_01_RECORDS.forEach((rec, idx) => {
    const rowNum = idx + 2;
    const r = ann.getRow(rowNum);
    r.getCell(1).value = rec.id;
    // Standard INDEX/MATCH works cleanly in Excel + Google Sheets + LibreOffice (plus avoids _xlfn.XLOOKUP compatibility issues)
    r.getCell(2).value = {
      formula: `IFERROR(INDEX(Raw_Data!$D$2:$D$61,MATCH(A${rowNum},Raw_Data!$A$2:$A$61,0)),"MISSING")`,
      result: rec.language,
    };
    r.getCell(3).value = {
      formula: `IFERROR(INDEX(Raw_Data!$E$2:$E$61,MATCH(A${rowNum},Raw_Data!$A$2:$A$61,0)),"ID NOT FOUND")`,
      result: rec.rawText,
    };
    r.getCell(4).value = rec.sentiment;
    r.getCell(5).value = rec.intent;
    r.getCell(6).value = rec.topic;
    r.getCell(7).value = rec.category;
    r.getCell(8).value = rec.contextual;
    r.getCell(9).value = rec.difficulty;
    r.getCell(10).value = rec.annotatorReasoning;
    r.getCell(11).value = {
      formula: `IF(Validation!H${rowNum}="PASS","Valid","Review_Needed")`,
      result: rec.validationStatus,
    };
    r.getCell(12).value = rec.qcStatus;
    r.getCell(13).value = {
      formula: `CONCAT(D${rowNum},"|",E${rowNum},"|",F${rowNum},"|",H${rowNum})`,
      result: `${rec.sentiment}|${rec.intent}|${rec.topic}|${rec.contextual}`,
    };

    // Data Validation dropdown lists linked to Guidelines
    r.getCell(4).dataValidation = { type: 'list', allowBlank: false, formulae: ['=Guidelines!$H$2:$H$5'] };
    r.getCell(5).dataValidation = { type: 'list', allowBlank: false, formulae: ['=Guidelines!$I$2:$I$9'] };
    r.getCell(6).dataValidation = { type: 'list', allowBlank: false, formulae: ['=Guidelines!$J$2:$J$7'] };
    r.getCell(7).dataValidation = { type: 'list', allowBlank: false, formulae: ['=Guidelines!$K$2:$K$6'] };
    r.getCell(8).dataValidation = { type: 'list', allowBlank: false, formulae: ['=Guidelines!$L$2:$L$8'] };
    r.getCell(9).dataValidation = { type: 'list', allowBlank: false, formulae: ['=Guidelines!$M$2:$M$5'] };
    r.getCell(12).dataValidation = { type: 'list', allowBlank: false, formulae: ['=Guidelines!$N$2:$N$4'] };

    r.eachCell((cell) => {
      cell.border = thinBorder;
      cell.alignment = { vertical: 'middle', wrapText: true };
      cell.font = { size: 10 };
    });

    if (rec.sentiment === 'Positive') {
      r.getCell(4).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_BG } };
      r.getCell(4).font = { size: 10, bold: true, color: { argb: GREEN_TEXT } };
    } else if (rec.sentiment === 'Negative') {
      r.getCell(4).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: RED_BG } };
      r.getCell(4).font = { size: 10, bold: true, color: { argb: RED_TEXT } };
    } else if (rec.sentiment === 'Mixed') {
      r.getCell(4).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: AMBER_BG } };
      r.getCell(4).font = { size: 10, bold: true, color: { argb: AMBER_TEXT } };
    }

    if (rec.qcStatus === 'Corrected_After_QA') {
      r.getCell(12).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: AMBER_BG } };
      r.getCell(12).font = { size: 10, bold: true, color: { argb: AMBER_TEXT } };
    } else if (rec.qcStatus === 'Approved') {
      r.getCell(12).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_BG } };
      r.getCell(12).font = { size: 10, color: { argb: GREEN_TEXT } };
    }
    r.height = 36;
  });

  ann.addConditionalFormatting({
    ref: 'K2:K61',
    rules: [
      {
        type: 'containsText',
        operator: 'containsText',
        text: 'Review_Needed',
        priority: 1,
        style: {
          fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: RED_BG } },
          font: { bold: true, color: { argb: RED_TEXT } },
        },
      },
      {
        type: 'containsText',
        operator: 'containsText',
        text: 'Valid',
        priority: 2,
        style: {
          fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: GREEN_BG } },
          font: { color: { argb: GREEN_TEXT } },
        },
      },
    ],
  });
  ann.autoFilter = 'A1:M61';
  ann.views = [{ state: 'frozen', xSplit: 1, ySplit: 1 }];

  // ---------------------------------------------------------------------------
  // 5. Validation (Automated row-by-row formulas)
  // ---------------------------------------------------------------------------
  const val = wb.addWorksheet('Validation');
  val.columns = [
    { header: 'Record_ID', width: 12 },
    { header: 'ID_Unique_Check', width: 16 },
    { header: 'No_Blank_Fields', width: 16 },
    { header: 'Sentiment_Valid', width: 16 },
    { header: 'Intent_Valid', width: 14 },
    { header: 'Topic_Valid', width: 14 },
    { header: 'Context_Valid', width: 14 },
    { header: 'Overall_Result', width: 15 },
    { header: 'Diagnostic_Note', width: 34 },
  ];
  styleHeaderRow(val.getRow(1), COBALT);

  PROJECT_01_RECORDS.forEach((rec, idx) => {
    const rIdx = idx + 2;
    const r = val.getRow(rIdx);
    r.getCell(1).value = { formula: `Annotation!A${rIdx}`, result: rec.id };
    r.getCell(2).value = {
      formula: `IF(COUNTIF(Annotation!$A$2:$A$61,A${rIdx})=1,"OK","DUPLICATE")`,
      result: 'OK',
    };
    r.getCell(3).value = {
      formula: `IF(COUNTA(Annotation!D${rIdx}:J${rIdx})=7,"OK","BLANK")`,
      result: 'OK',
    };
    r.getCell(4).value = {
      formula: `IF(COUNTIF(Guidelines!$H$2:$H$5,Annotation!D${rIdx})>0,"OK","INVALID")`,
      result: 'OK',
    };
    r.getCell(5).value = {
      formula: `IF(COUNTIF(Guidelines!$I$2:$I$9,Annotation!E${rIdx})>0,"OK","INVALID")`,
      result: 'OK',
    };
    r.getCell(6).value = {
      formula: `IF(COUNTIF(Guidelines!$J$2:$J$7,Annotation!F${rIdx})>0,"OK","INVALID")`,
      result: 'OK',
    };
    r.getCell(7).value = {
      formula: `IF(COUNTIF(Guidelines!$L$2:$L$8,Annotation!H${rIdx})>0,"OK","INVALID")`,
      result: 'OK',
    };
    r.getCell(8).value = {
      formula: `IF(COUNTIF(B${rIdx}:G${rIdx},"OK")=6,"PASS","FAIL")`,
      result: 'PASS',
    };
    r.getCell(9).value = {
      formula: `IF(H${rIdx}="PASS","All schema checks passed","Review flagged columns")`,
      result: 'All schema checks passed',
    };
    r.eachCell((cell) => {
      cell.border = thinBorder;
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
      cell.font = { size: 10 };
    });
    r.getCell(9).alignment = { vertical: 'middle', horizontal: 'left' };
    r.getCell(8).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_BG } };
    r.getCell(8).font = { bold: true, color: { argb: GREEN_TEXT }, size: 10 };
    r.height = 22;
  });
  val.views = [{ state: 'frozen', ySplit: 1 }];

  // ---------------------------------------------------------------------------
  // 6. Error_Log
  // ---------------------------------------------------------------------------
  const err = wb.addWorksheet('Error_Log');
  err.columns = [
    { header: 'Error_ID', width: 12 },
    { header: 'Record_ID', width: 12 },
    { header: 'Field_Affected', width: 15 },
    { header: 'Error_Classification', width: 25 },
    { header: 'Severity', width: 12 },
    { header: 'Original_Value', width: 20 },
    { header: 'Corrected_Value', width: 20 },
    { header: 'Detected_By', width: 22 },
    { header: 'Resolution_Note', width: 52 },
    { header: 'Status', width: 13 },
  ];
  styleHeaderRow(err.getRow(1));

  QA_ERROR_LOG.forEach((e) => {
    const r = err.addRow([
      e.errorId,
      e.recordId,
      e.fieldAffected,
      e.errorType,
      e.severity,
      e.originalValue,
      e.correctedValue,
      e.detectedBy,
      e.resolutionNote,
      e.status,
    ]);
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { vertical: 'middle', wrapText: true };
      c.font = { size: 10 };
    });
    if (e.severity === 'Major') {
      r.getCell(5).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: RED_BG } };
      r.getCell(5).font = { bold: true, color: { argb: RED_TEXT }, size: 10 };
    } else if (e.severity === 'Moderate') {
      r.getCell(5).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: AMBER_BG } };
      r.getCell(5).font = { bold: true, color: { argb: AMBER_TEXT }, size: 10 };
    }
    r.getCell(10).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_BG } };
    r.getCell(10).font = { bold: true, color: { argb: GREEN_TEXT }, size: 10 };
    r.height = 36;
  });

  // ---------------------------------------------------------------------------
  // 7. QA_Summary (Dynamic COUNTIF / COUNTIFS aggregations)
  // ---------------------------------------------------------------------------
  const qa = wb.addWorksheet('QA_Summary');
  qa.columns = [{ width: 28 }, { width: 14 }, { width: 14 }, { width: 14 }, { width: 32 }];

  qa.mergeCells('A1:E1');
  qa.getCell('A1').value = 'QA & DATASET DISTRIBUTION SUMMARY (FORMULA-DRIVEN)';
  qa.getCell('A1').font = { bold: true, size: 14, color: { argb: 'FFFFFF' } };
  qa.getCell('A1').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } };
  qa.getCell('A1').alignment = { vertical: 'middle', indent: 1 };
  qa.getRow(1).height = 32;

  qa.mergeCells('A2:E2');
  qa.getCell('A2').value = 'Transparency Note: Single-annotator synthetic dataset. No accuracy, F1, or inter-annotator agreement (IAA) scores are fabricated.';
  qa.getCell('A2').font = { italic: true, size: 10, color: { argb: COBALT } };
  qa.getCell('A2').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SOFT_BLUE } };
  qa.getRow(2).height = 22;

  const sHead = qa.getRow(4);
  sHead.values = ['Sentiment Label', 'Total', 'EN Count', 'ID Count', 'Share of Dataset'];
  styleHeaderRow(sHead, COBALT);
  ALLOWED_VALUES.sentiment.forEach((s, i) => {
    const rn = 5 + i;
    const enCount = PROJECT_01_RECORDS.filter((x) => x.sentiment === s && x.language === 'EN').length;
    const idCount = PROJECT_01_RECORDS.filter((x) => x.sentiment === s && x.language === 'ID').length;
    const r = qa.getRow(rn);
    r.getCell(1).value = s;
    r.getCell(2).value = { formula: `COUNTIF(Annotation!$D$2:$D$61,A${rn})`, result: enCount + idCount };
    r.getCell(3).value = { formula: `COUNTIFS(Annotation!$D$2:$D$61,A${rn},Annotation!$B$2:$B$61,"EN")`, result: enCount };
    r.getCell(4).value = { formula: `COUNTIFS(Annotation!$D$2:$D$61,A${rn},Annotation!$B$2:$B$61,"ID")`, result: idCount };
    r.getCell(5).value = { formula: `IFERROR(B${rn}/COUNTA(Annotation!$A$2:$A$61),0)`, result: (enCount + idCount) / 60 };
    r.getCell(5).numFmt = '0.0%';
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { vertical: 'middle', horizontal: 'center' };
    });
    r.getCell(1).alignment = { vertical: 'middle', horizontal: 'left' };
  });

  const tHead = qa.getRow(11);
  tHead.values = ['Topic Label', 'Total', 'EN Count', 'ID Count', 'Share of Dataset'];
  styleHeaderRow(tHead, COBALT);
  ALLOWED_VALUES.topic.forEach((t, i) => {
    const rn = 12 + i;
    const enCount = PROJECT_01_RECORDS.filter((x) => x.topic === t && x.language === 'EN').length;
    const idCount = PROJECT_01_RECORDS.filter((x) => x.topic === t && x.language === 'ID').length;
    const r = qa.getRow(rn);
    r.getCell(1).value = t;
    r.getCell(2).value = { formula: `COUNTIF(Annotation!$F$2:$F$61,A${rn})`, result: enCount + idCount };
    r.getCell(3).value = { formula: `COUNTIFS(Annotation!$F$2:$F$61,A${rn},Annotation!$B$2:$B$61,"EN")`, result: enCount };
    r.getCell(4).value = { formula: `COUNTIFS(Annotation!$F$2:$F$61,A${rn},Annotation!$B$2:$B$61,"ID")`, result: idCount };
    r.getCell(5).value = { formula: `IFERROR(B${rn}/COUNTA(Annotation!$A$2:$A$61),0)`, result: (enCount + idCount) / 60 };
    r.getCell(5).numFmt = '0.0%';
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { vertical: 'middle', horizontal: 'center' };
    });
    r.getCell(1).alignment = { vertical: 'middle', horizontal: 'left' };
  });

  const eHead = qa.getRow(20);
  eHead.values = ['Error Severity (QA Log)', 'Logged', 'Resolved', 'Open', 'Notes'];
  styleHeaderRow(eHead, NAVY);
  (['Major', 'Moderate', 'Minor'] as const).forEach((sev, i) => {
    const rn = 21 + i;
    const logged = QA_ERROR_LOG.filter((x) => x.severity === sev).length;
    const r = qa.getRow(rn);
    r.getCell(1).value = sev;
    r.getCell(2).value = { formula: `COUNTIF(Error_Log!$E$2:$E$11,A${rn})`, result: logged };
    r.getCell(3).value = { formula: `COUNTIFS(Error_Log!$E$2:$E$11,A${rn},Error_Log!$J$2:$J$11,"Resolved")`, result: logged };
    r.getCell(4).value = { formula: `B${rn}-C${rn}`, result: 0 };
    r.getCell(5).value = sev === 'Major' ? 'Missed sarcasm impacting Sentiment' : sev === 'Moderate' ? 'Domain/intent/boundary refinement' : 'Formatting & minor nuance';
    r.eachCell((c) => {
      c.border = thinBorder;
      c.alignment = { vertical: 'middle', horizontal: 'center' };
    });
    r.getCell(1).alignment = { vertical: 'middle', horizontal: 'left' };
    r.getCell(5).alignment = { vertical: 'middle', horizontal: 'left' };
  });

  // ---------------------------------------------------------------------------
  // 8. Dashboard
  // ---------------------------------------------------------------------------
  const dash = wb.addWorksheet('Dashboard', { views: [{ showGridLines: false }] });
  dash.columns = [{ width: 4 }, { width: 24 }, { width: 22 }, { width: 22 }, { width: 22 }, { width: 24 }, { width: 4 }];

  dash.mergeCells('B2:F2');
  dash.getCell('B2').value = 'TEXT CLASSIFICATION PORTFOLIO DASHBOARD';
  dash.getCell('B2').font = { size: 18, bold: true, color: { argb: 'FFFFFF' } };
  dash.getCell('B2').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } };
  dash.getCell('B2').alignment = { vertical: 'middle', indent: 1 };
  dash.getRow(2).height = 40;

  dash.mergeCells('B3:F3');
  dash.getCell('B3').value = 'Project 01 · Independent Practice / Synthetic Bilingual Dataset · Live Excel Formulas';
  dash.getCell('B3').font = { size: 11, color: { argb: COBALT } };
  dash.getCell('B3').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SOFT_BLUE } };
  dash.getCell('B3').alignment = { vertical: 'middle', indent: 1 };
  dash.getRow(3).height = 24;

  const kpis = [
    { col: 'B', label: 'TOTAL RECORDS', formula: 'COUNTA(Raw_Data!A2:A61)', result: 60 },
    { col: 'C', label: 'ENGLISH (EN)', formula: 'COUNTIF(Raw_Data!D2:D61,"EN")', result: 32 },
    { col: 'D', label: 'INDONESIAN (ID)', formula: 'COUNTIF(Raw_Data!D2:D61,"ID")', result: 28 },
    { col: 'E', label: 'VALIDATION PASS', formula: 'COUNTIF(Validation!H2:H61,"PASS")', result: 60 },
    { col: 'F', label: 'QA ISSUES RESOLVED', formula: 'COUNTIF(Error_Log!J2:J11,"Resolved")', result: 10 },
  ];

  kpis.forEach((k) => {
    const lblCell = dash.getCell(`${k.col}5`);
    lblCell.value = k.label;
    lblCell.font = { size: 9.5, bold: true, color: { argb: '64748B' } };
    lblCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SLATE_BG } };
    lblCell.alignment = { horizontal: 'center', vertical: 'middle' };
    lblCell.border = thinBorder;

    const valCell = dash.getCell(`${k.col}6`);
    valCell.value = { formula: k.formula, result: k.result };
    valCell.font = { size: 22, bold: true, color: { argb: NAVY } };
    valCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFF' } };
    valCell.alignment = { horizontal: 'center', vertical: 'middle' };
    valCell.border = thinBorder;
  });
  dash.getRow(5).height = 24;
  dash.getRow(6).height = 42;

  dash.mergeCells('B8:F8');
  dash.getCell('B8').value = 'DIFFICULTY TIER DISTRIBUTION (LINKED TO ANNOTATION WORKSHEET)';
  dash.getCell('B8').font = { size: 11, bold: true, color: { argb: NAVY } };
  dash.getRow(8).height = 24;

  const diffHead = dash.getRow(9);
  diffHead.getCell(2).value = 'Difficulty Tier';
  diffHead.getCell(3).value = 'Records';
  diffHead.getCell(4).value = 'Share';
  dash.mergeCells('E9:F9');
  diffHead.getCell(5).value = 'Inline Distribution Bar (REPT)';
  [2, 3, 4, 5, 6].forEach((c) => {
    diffHead.getCell(c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COBALT } };
    diffHead.getCell(c).font = { bold: true, color: { argb: 'FFFFFF' }, size: 10 };
    diffHead.getCell(c).alignment = { vertical: 'middle', horizontal: 'left' };
    diffHead.getCell(c).border = thinBorder;
  });
  diffHead.height = 26;

  ALLOWED_VALUES.difficulty.forEach((d, idx) => {
    const rn = 10 + idx;
    const cnt = PROJECT_01_RECORDS.filter((x) => x.difficulty === d).length;
    const r = dash.getRow(rn);
    r.getCell(2).value = d;
    r.getCell(3).value = { formula: `COUNTIF(Annotation!$I$2:$I$61,B${rn})`, result: cnt };
    r.getCell(4).value = { formula: `IFERROR(C${rn}/B6,0)`, result: cnt / 60 };
    r.getCell(4).numFmt = '0.0%';
    dash.mergeCells(`E${rn}:F${rn}`);
    r.getCell(5).value = { formula: `REPT("█",ROUND(C${rn},0))`, result: '█'.repeat(cnt) };
    r.getCell(5).font = { color: { argb: COBALT }, size: 10 };
    [2, 3, 4, 5, 6].forEach((c) => {
      r.getCell(c).border = thinBorder;
      r.getCell(c).alignment = { vertical: 'middle', horizontal: c === 3 || c === 4 ? 'center' : 'left' };
    });
    r.height = 24;
  });

  dash.mergeCells('B16:F16');
  dash.getCell('B16').value = 'PIVOTTABLE & PIVOTCHART INSTRUCTIONS FOR REVIEWERS';
  dash.getCell('B16').font = { bold: true, size: 11, color: { argb: NAVY } };
  dash.mergeCells('B17:F19');
  const noteCell = dash.getCell('B17');
  noteCell.value =
    '1. Select Annotation!A1:M61 and choose Insert → PivotTable → Place on this sheet or a new tab.\n' +
    '2. Recommended view: Rows = Topic, Columns = Sentiment, Values = Count of Record_ID, Filter = Language (EN/ID).\n' +
    '3. Add a Clustered Bar PivotChart to visualize domain-by-sentiment balance alongside the QA Error Log summary.';
  noteCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SLATE_BG } };
  noteCell.border = thinBorder;
  noteCell.alignment = { wrapText: true, vertical: 'middle' };
  noteCell.font = { size: 10, color: { argb: '334155' } };

  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  triggerDownload(blob, 'Project_01_Text_Classification_Portfolio.xlsx');
}
