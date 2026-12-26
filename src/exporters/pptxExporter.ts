import PptxGenJS from 'pptxgenjs';
import { PRESENTATION_SLIDES } from '../data/project01Content';

const NAVY = '0F172A';
const COBALT = '1D4ED8';
const SLATE = '475569';
const PAPER = 'F8FAFC';
const LINE = 'CBD5E1';

export async function exportProject01Pptx(): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Annotation Portfolio: Pandegar Auda';
  pptx.title = 'Project 01: Bilingual Text Classification Portfolio Presentation';

  PRESENTATION_SLIDES.forEach((slideData, idx) => {
    const slide = pptx.addSlide();

    if (idx === 0) {
      slide.background = { color: NAVY };
      slide.addShape(pptx.ShapeType.rect, {
        x: 0.75,
        y: 1.5,
        w: 0.9,
        h: 0.08,
        fill: { color: '60A5FA' },
        line: { type: 'none' },
      });
      slide.addText('INDEPENDENT PRACTICE  ·  PORTFOLIO PROJECT 01', {
        x: 0.75,
        y: 1.8,
        w: 11,
        h: 0.4,
        fontSize: 12,
        bold: true,
        color: '93C5FD',
        fontFace: 'Calibri',
      });
      slide.addText(slideData.title, {
        x: 0.75,
        y: 2.3,
        w: 11.5,
        h: 1.2,
        fontSize: 40,
        bold: true,
        color: 'FFFFFF',
        fontFace: 'Calibri',
      });
      slide.addText(slideData.subtitle, {
        x: 0.75,
        y: 3.6,
        w: 10.5,
        h: 0.6,
        fontSize: 18,
        color: 'CBD5E1',
        fontFace: 'Calibri',
      });
      slide.addText(slideData.bullets.join('   |   '), {
        x: 0.75,
        y: 5.9,
        w: 11.8,
        h: 0.5,
        fontSize: 13,
        color: '94A3B8',
        fontFace: 'Calibri',
      });
    } else {
      slide.background = { color: PAPER };

      // Clean thin top hairline accent
      slide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: 13.33,
        h: 0.08,
        fill: { color: COBALT },
        line: { type: 'none' },
      });

      slide.addText(`SLIDE ${String(slideData.number).padStart(2, '0')} OF ${PRESENTATION_SLIDES.length}`, {
        x: 0.75,
        y: 0.45,
        w: 4,
        h: 0.3,
        fontSize: 10,
        bold: true,
        color: COBALT,
        fontFace: 'Calibri',
      });

      slide.addText(slideData.title, {
        x: 0.75,
        y: 0.8,
        w: 11.8,
        h: 0.75,
        fontSize: 28,
        bold: true,
        color: NAVY,
        fontFace: 'Calibri',
      });

      slide.addText(slideData.subtitle, {
        x: 0.75,
        y: 1.55,
        w: 11.2,
        h: 0.45,
        fontSize: 14,
        color: SLATE,
        fontFace: 'Calibri',
      });

      slide.addShape(pptx.ShapeType.line, {
        x: 0.75,
        y: 2.1,
        w: 11.8,
        h: 0,
        line: { color: LINE, width: 1 },
      });

      slide.addText(
        slideData.bullets.map((b) => ({
          text: b,
          options: { bullet: { indent: 18 }, breakLine: true, paraSpaceAfter: 16 },
        })),
        {
          x: 0.85,
          y: 2.45,
          w: 11.3,
          h: 4.1,
          fontSize: 18,
          color: '1E293B',
          fontFace: 'Calibri',
          valign: 'top',
        }
      );

      slide.addText('Annotation Portfolio  ·  Project 01: Text Classification (Independent Practice / Synthetic Data)', {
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

  await pptx.writeFile({ fileName: 'Project_01_Presentation.pptx' });
}
