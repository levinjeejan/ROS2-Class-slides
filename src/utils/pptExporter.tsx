import PptxGenJS from 'pptxgenjs';
import { renderToStaticMarkup } from 'react-dom/server';
import { TheoryDiagram } from '../components/TheoryDiagrams';
import {
  ArmKinematicsSlide,
  ChallengeSlide,
  CodeSlide,
  DemoSlide,
  ExamSlide,
  ExitTicketSlide,
  FusionStepSlide,
  LabSafetySlide,
  MessageFlowSlide,
  MindMapSlide,
  Module,
  MoveItDebugSlide,
  NodeGraphSlide,
  NoteSlide,
  PidSimSlide,
  PlannerSimSlide,
  Session,
  ShipSlide,
  Slide,
  TeachbackSlide,
  TeachingLevel,
  TerminalReplaySlide,
  TheoryDiagramId,
  TheorySlide,
  ToolSlide,
  TurtleSimSlide,
  UrdfTfSlide,
} from '../types/course';
import { loadImageUrl } from './idbMediaStore';

const COLORS = {
  bg: 'E4E5E7',
  card: 'EFF0F2',
  cardSubtle: 'DCDDE0',
  border: 'D1D3D6',
  dark: '1E2024',
  darkBar: '25282E',
  darkBorder: '33363E',
  charcoal: '262626',
  muted: '54575F',
  silver: '9EA3A8',
  orange: 'F2541B',
  lime: 'A4C639',
  limeDark: '6B8A14',
  lightText: 'F1F2F4',
  offWhite: 'EAEBEC',
  comment: '8B949E',
  accentBarText: 'A5AAB5',
};

const FONT_SANS = 'Arial';
const FONT_MONO = 'Consolas';

interface ExportOptions {
  paperTitle: string;
  level: TeachingLevel;
}

interface RenderedAsset {
  data: string;
  w: number;
  h: number;
}

function sanitizeFilename(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read blob as data URL.'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

async function renderDiagramToPng(
  diagramId: TheoryDiagramId,
  cache: Map<TheoryDiagramId, RenderedAsset | null>
): Promise<RenderedAsset | null> {
  if (cache.has(diagramId)) {
    return cache.get(diagramId) ?? null;
  }

  try {
    let markup = renderToStaticMarkup(<TheoryDiagram diagramId={diagramId} />);
    const vbMatch = markup.match(/viewBox=["']\s*0\s+0\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s*["']/i);
    const vbW = vbMatch ? Number(vbMatch[1]) : 340;
    const vbH = vbMatch ? Number(vbMatch[2]) : 175;
    const scale = 3;
    const pxW = Math.round(vbW * scale);
    const pxH = Math.round(vbH * scale);

    if (!markup.includes('xmlns=')) {
      markup = markup.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    markup = markup.replace(/<svg\b([^>]*)>/i, (_full, attrs: string) => {
      const cleaned = attrs
        .replace(/\swidth=["'][^"']*["']/gi, '')
        .replace(/\sheight=["'][^"']*["']/gi, '')
        .replace(/\sclass=["'][^"']*["']/gi, '');
      return `<svg${cleaned} width="${pxW}" height="${pxH}">`;
    });

    const svgBlob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
    const objUrl = URL.createObjectURL(svgBlob);

    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error(`Failed to decode SVG for ${diagramId}`));
        el.src = objUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = pxW;
      canvas.height = pxH;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas 2D context unavailable');
      ctx.drawImage(img, 0, 0, pxW, pxH);
      const dataUrl = canvas.toDataURL('image/png');
      const asset: RenderedAsset = {
        data: dataUrl.replace(/^data:/, ''),
        w: vbW,
        h: vbH,
      };
      cache.set(diagramId, asset);
      return asset;
    } finally {
      URL.revokeObjectURL(objUrl);
    }
  } catch {
    cache.set(diagramId, null);
    return null;
  }
}

async function resolveImageData(url: string): Promise<string | null> {
  try {
    if (url.startsWith('data:image/')) {
      return url.replace(/^data:/, '');
    }
    const resolvedUrl = await loadImageUrl(url);
    try {
      const resp = await fetch(resolvedUrl);
      if (!resp.ok) return null;
      const blob = await resp.blob();
      if (!blob.type.startsWith('image/')) return null;
      const dataUrl = await blobToDataUrl(blob);
      return dataUrl.replace(/^data:/, '');
    } finally {
      if (resolvedUrl.startsWith('blob:')) {
        URL.revokeObjectURL(resolvedUrl);
      }
    }
  } catch {
    return null;
  }
}

function addSpeakerNotes(pptSlide: PptxGenJS.Slide, slide: Slide, extraNotes?: string) {
  const parts: string[] = [];
  if (slide.presenterNotes?.say) {
    parts.push(`SAY:\n${slide.presenterNotes.say}`);
  }
  if (slide.presenterNotes?.ask) {
    parts.push(`ASK:\n${slide.presenterNotes.ask}`);
  }
  if (slide.embeds && slide.embeds.length > 0) {
    const lines = slide.embeds.map((item) => {
      const label = item.type.toUpperCase();
      return `- [${label}] ${item.title}: ${item.url}`;
    });
    parts.push(`ATTACHED LINKS & MEDIA:\n${lines.join('\n')}`);
  }
  if (extraNotes) {
    parts.push(extraNotes);
  }
  if (parts.length > 0) {
    pptSlide.addNotes(parts.join('\n\n'));
  }
}

function addChrome(
  pptSlide: PptxGenJS.Slide,
  mod: Module,
  sess: Session,
  paperTitle: string,
  slideKindLabel: string
) {
  pptSlide.background = { color: COLORS.bg };

  pptSlide.addText(
    [
      { text: `${mod.code} `, options: { bold: true, color: COLORS.orange } },
      { text: `${mod.title}  /  S${sess.number}: ${sess.title}`, options: { color: COLORS.muted } },
    ],
    {
      x: 0.55,
      y: 0.24,
      w: 6.8,
      h: 0.28,
      fontFace: FONT_SANS,
      fontSize: 10,
      margin: 0,
    }
  );

  pptSlide.addText(slideKindLabel, {
    x: 7.45,
    y: 0.24,
    w: 2.0,
    h: 0.28,
    align: 'right',
    fontFace: FONT_SANS,
    fontSize: 10,
    bold: true,
    color: COLORS.muted,
    margin: 0,
  });

  pptSlide.addText(paperTitle, {
    x: 0.55,
    y: 5.26,
    w: 4.5,
    h: 0.24,
    fontFace: FONT_SANS,
    fontSize: 9,
    color: COLORS.silver,
    margin: 0,
  });

  if (mod.sourceCredit) {
    pptSlide.addText(mod.sourceCredit, {
      x: 5.45,
      y: 5.26,
      w: 4.0,
      h: 0.24,
      align: 'right',
      fontFace: FONT_SANS,
      fontSize: 9,
      color: COLORS.silver,
      margin: 0,
    });
  }
}

function addSlideTitle(pptSlide: PptxGenJS.Slide, title: string, y = 0.54, fontSize = 26) {
  pptSlide.addText(title, {
    x: 0.55,
    y,
    w: 8.9,
    h: 0.56,
    fontFace: FONT_SANS,
    fontSize,
    bold: true,
    color: COLORS.charcoal,
    margin: 0,
    valign: 'top',
  });
}

function buildCodeRuns(code: string, fontSize: number): PptxGenJS.TextProps[] {
  const lines = code.split('\n');
  const runs: PptxGenJS.TextProps[] = [];

  lines.forEach((line, idx) => {
    let commentIdx = -1;
    let inSingle = false;
    let inDouble = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "'" && !inDouble && line[i - 1] !== '\\') inSingle = !inSingle;
      else if (ch === '"' && !inSingle && line[i - 1] !== '\\') inDouble = !inDouble;
      else if (ch === '#' && !inSingle && !inDouble) {
        commentIdx = i;
        break;
      }
    }

    const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
    const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';
    const isLast = idx === lines.length - 1;

    if (codePart) {
      runs.push({
        text: codePart,
        options: {
          fontFace: FONT_MONO,
          fontSize,
          color: COLORS.lightText,
          breakLine: !commentPart && !isLast,
        },
      });
    }

    if (commentPart) {
      runs.push({
        text: commentPart,
        options: {
          fontFace: FONT_MONO,
          fontSize,
          italic: true,
          color: COLORS.comment,
          breakLine: !isLast,
        },
      });
    }

    if (!codePart && !commentPart && !isLast) {
      runs.push({
        text: ' ',
        options: {
          fontFace: FONT_MONO,
          fontSize,
          color: COLORS.lightText,
          breakLine: true,
        },
      });
    }
  });

  return runs;
}

function addCodeBox(
  ppt: PptxGenJS,
  pptSlide: PptxGenJS.Slide,
  opts: {
    x: number;
    y: number;
    w: number;
    h: number;
    header: string;
    code: string;
    accentColor?: string;
    maxFontSize?: number;
  }
) {
  const { x, y, w, h, header, code, accentColor = COLORS.accentBarText, maxFontSize = 14 } = opts;

  pptSlide.addShape(ppt.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: COLORS.dark },
    line: { color: COLORS.darkBorder, width: 1 },
  });

  pptSlide.addShape(ppt.ShapeType.rect, {
    x: x + 0.02,
    y: y + 0.02,
    w: w - 0.04,
    h: 0.34,
    fill: { color: COLORS.darkBar },
    line: { color: COLORS.darkBar, width: 0 },
  });

  pptSlide.addText(header, {
    x: x + 0.16,
    y: y + 0.04,
    w: w - 0.32,
    h: 0.3,
    fontFace: FONT_SANS,
    fontSize: 10,
    bold: true,
    color: accentColor,
    margin: 0,
    valign: 'middle',
  });

  const lineCount = Math.max(code.split('\n').length, 1);
  const availH = h - 0.5;
  const computedSize = Math.min(maxFontSize, Math.max(9.5, Math.floor((availH * 72) / (lineCount * 1.45))));

  pptSlide.addText(buildCodeRuns(code, computedSize), {
    x: x + 0.18,
    y: y + 0.44,
    w: w - 0.36,
    h: availH,
    valign: 'top',
    margin: 0,
    paraSpaceAfter: 2,
  });
}

function addModuleCoverSlide(ppt: PptxGenJS, mod: Module, paperTitle: string) {
  const s = ppt.addSlide();
  s.background = { color: COLORS.bg };

  s.addText(paperTitle, {
    x: 0.7,
    y: 0.65,
    w: 8.6,
    h: 0.35,
    fontFace: FONT_SANS,
    fontSize: 13,
    bold: true,
    color: COLORS.muted,
    margin: 0,
  });

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.7,
    y: 1.2,
    w: 0.95,
    h: 0.42,
    rectRadius: 0.2,
    fill: { color: COLORS.orange },
    line: { color: COLORS.orange, width: 0 },
  });

  s.addText(mod.code, {
    x: 0.7,
    y: 1.2,
    w: 0.95,
    h: 0.42,
    align: 'center',
    valign: 'middle',
    fontFace: FONT_MONO,
    fontSize: 14,
    bold: true,
    color: COLORS.offWhite,
    margin: 0,
  });

  s.addText(mod.title, {
    x: 0.7,
    y: 1.75,
    w: 8.6,
    h: 1.0,
    fontFace: FONT_SANS,
    fontSize: 34,
    bold: true,
    color: COLORS.charcoal,
    margin: 0,
    valign: 'top',
  });

  s.addText(mod.sessionCountLabel, {
    x: 0.7,
    y: 2.7,
    w: 8.6,
    h: 0.35,
    fontFace: FONT_SANS,
    fontSize: 15,
    color: COLORS.muted,
    margin: 0,
  });

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.7,
    y: 3.2,
    w: 8.6,
    h: 1.85,
    rectRadius: 0.1,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const sessionLines = mod.sessions.slice(0, 5).map((sess) => ({
    text: `S${sess.number}  ${sess.title}  (${sess.slides.length} slides)`,
    options: {
      fontFace: FONT_SANS,
      fontSize: 13,
      color: COLORS.charcoal,
      breakLine: true,
    },
  }));

  s.addText(sessionLines, {
    x: 0.95,
    y: 3.38,
    w: 8.1,
    h: 1.5,
    valign: 'top',
    paraSpaceAfter: 6,
    margin: 0,
  });

  if (mod.sourceCredit) {
    s.addText(mod.sourceCredit, {
      x: 0.7,
      y: 5.2,
      w: 8.6,
      h: 0.25,
      align: 'right',
      fontFace: FONT_SANS,
      fontSize: 10,
      color: COLORS.silver,
      margin: 0,
    });
  }
}

function addSessionCoverSlide(ppt: PptxGenJS, mod: Module, sess: Session, paperTitle: string) {
  const s = ppt.addSlide();
  s.background = { color: COLORS.bg };

  s.addText(`${paperTitle}  ·  ${mod.code}: ${mod.title}`, {
    x: 0.75,
    y: 1.35,
    w: 8.5,
    h: 0.35,
    fontFace: FONT_SANS,
    fontSize: 13,
    bold: true,
    color: COLORS.muted,
    margin: 0,
  });

  s.addText(`SESSION ${sess.number}`, {
    x: 0.75,
    y: 1.85,
    w: 8.5,
    h: 0.35,
    fontFace: FONT_MONO,
    fontSize: 14,
    bold: true,
    color: COLORS.orange,
    margin: 0,
  });

  s.addText(sess.title, {
    x: 0.75,
    y: 2.25,
    w: 8.5,
    h: 1.2,
    fontFace: FONT_SANS,
    fontSize: 34,
    bold: true,
    color: COLORS.charcoal,
    margin: 0,
    valign: 'top',
  });

  s.addText(`${sess.durationHours} hours  ·  ${sess.slides.length} slides`, {
    x: 0.75,
    y: 3.55,
    w: 8.5,
    h: 0.35,
    fontFace: FONT_SANS,
    fontSize: 15,
    color: COLORS.muted,
    margin: 0,
  });

  if (mod.sourceCredit) {
    s.addText(mod.sourceCredit, {
      x: 0.75,
      y: 5.18,
      w: 8.5,
      h: 0.25,
      align: 'right',
      fontFace: FONT_SANS,
      fontSize: 10,
      color: COLORS.silver,
      margin: 0,
    });
  }
}

function addMindMapSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: MindMapSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(pptSlideOr(s), mod, sess, paperTitle, slide.subtitle || 'Mind-Map');
  addSlideTitle(s, slide.title, 0.54, 26);

  const cardX = 0.85;
  const cardY = 1.2;
  const cardW = 8.3;
  const cardH = 3.92;

  s.addShape(ppt.ShapeType.roundRect, {
    x: cardX,
    y: cardY,
    w: cardW,
    h: cardH,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const cx = cardX + cardW / 2;
  const cy = cardY + cardH / 2;
  const rx = 2.6;
  const ry = 1.25;
  const total = Math.max(slide.branches.length, 1);

  const positions = slide.branches.map((_, idx) => {
    const angleDeg = -145 + (360 / total) * idx;
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + rx * Math.cos(rad),
      y: cy + ry * Math.sin(rad),
    };
  });

  positions.forEach((pos) => {
    const x1 = cx;
    const y1 = cy;
    const x2 = pos.x;
    const y2 = pos.y;
    s.addShape(ppt.ShapeType.line, {
      x: Math.min(x1, x2),
      y: Math.min(y1, y2),
      w: Math.max(Math.abs(x2 - x1), 0.01),
      h: Math.max(Math.abs(y2 - y1), 0.01),
      flipH: x2 < x1,
      flipV: y2 < y1,
      line: { color: COLORS.silver, width: 1.5 },
    });
  });

  const hubW = 2.35;
  const hubH = 0.56;
  s.addShape(ppt.ShapeType.roundRect, {
    x: cx - hubW / 2,
    y: cy - hubH / 2,
    w: hubW,
    h: hubH,
    rectRadius: 0.25,
    fill: { color: COLORS.charcoal },
    line: { color: COLORS.charcoal, width: 0 },
  });

  s.addText(slide.centerLabel, {
    x: cx - hubW / 2 + 0.08,
    y: cy - hubH / 2,
    w: hubW - 0.16,
    h: hubH,
    align: 'center',
    valign: 'middle',
    fontFace: FONT_SANS,
    fontSize: 13,
    bold: true,
    color: COLORS.offWhite,
    margin: 0,
  });

  slide.branches.forEach((branch, idx) => {
    const pos = positions[idx];
    const pillW = 2.25;
    const pillH = 0.46;
    const px = pos.x - pillW / 2;
    const py = pos.y - pillH / 2;

    s.addShape(ppt.ShapeType.roundRect, {
      x: px,
      y: py,
      w: pillW,
      h: pillH,
      rectRadius: 0.22,
      fill: { color: COLORS.card },
      line: { color: slide.isRecap ? COLORS.lime : COLORS.border, width: 1.25 },
    });

    const prefix = slide.isRecap ? '✓ ' : '';
    s.addText(
      [
        ...(prefix
          ? [{ text: prefix, options: { color: COLORS.limeDark, bold: true } }]
          : []),
        { text: branch.label, options: { color: COLORS.charcoal, bold: true } },
      ],
      {
        x: px + 0.1,
        y: py,
        w: pillW - 0.2,
        h: pillH,
        align: 'center',
        valign: 'middle',
        fontFace: FONT_SANS,
        fontSize: 12,
        margin: 0,
      }
    );
  });

  addSpeakerNotes(s, slide);
}

function pptSlideOr(s: PptxGenJS.Slide): PptxGenJS.Slide {
  return s;
}

async function addDemoSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: DemoSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, 'Demo first');
  addSlideTitle(s, slide.title, 0.54, 25);

  s.addText(slide.promptLine, {
    x: 0.55,
    y: 1.12,
    w: 8.9,
    h: 0.48,
    fontFace: FONT_SANS,
    fontSize: 15,
    color: COLORS.charcoal,
    margin: 0,
    valign: 'top',
  });

  const imgData =
    slide.image && slide.image.type !== 'video' && slide.image.type !== 'link'
      ? await resolveImageData(slide.image.url)
      : null;

  const hasCode = Boolean(slide.demoCode);
  const codeW = imgData ? 5.3 : 8.9;
  const codeH = slide.demoOutput ? 2.15 : 2.8;

  if (hasCode && slide.demoCode) {
    addCodeBox(ppt, s, {
      x: 0.55,
      y: 1.66,
      w: codeW,
      h: codeH,
      header: 'Live Demo · Python 3',
      code: slide.demoCode,
      maxFontSize: 14,
    });

    if (slide.demoOutput) {
      s.addShape(ppt.ShapeType.roundRect, {
        x: 0.55,
        y: 3.9,
        w: codeW,
        h: 0.72,
        rectRadius: 0.08,
        fill: { color: '17191C' },
        line: { color: COLORS.darkBorder, width: 1 },
      });
      s.addText(`Output: ${slide.demoOutput}`, {
        x: 0.72,
        y: 3.96,
        w: codeW - 0.34,
        h: 0.6,
        fontFace: FONT_MONO,
        fontSize: 11,
        color: COLORS.lime,
        margin: 0,
        valign: 'middle',
      });
    }
  }

  if (imgData) {
    s.addImage({
      data: imgData,
      x: hasCode ? 6.05 : 0.55,
      y: 1.66,
      w: hasCode ? 3.4 : 8.9,
      h: 2.96,
      sizing: { type: 'contain', w: hasCode ? 3.4 : 8.9, h: 2.96 },
    });
  }

  s.addText(
    [
      { text: 'Question for the room: ', options: { bold: true, color: COLORS.orange } },
      { text: slide.question, options: { bold: true, color: COLORS.charcoal } },
    ],
    {
      x: 0.55,
      y: 4.72,
      w: 8.9,
      h: 0.45,
      fontFace: FONT_SANS,
      fontSize: 14,
      margin: 0,
      valign: 'middle',
    }
  );

  addSpeakerNotes(s, slide);
}

async function addToolSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: ToolSlide,
  paperTitle: string,
  diagramCache: Map<TheoryDiagramId, RenderedAsset | null>
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, 'Tool of the day');
  addSlideTitle(s, slide.title, 0.54, 26);

  const diagramAsset = slide.diagramId
    ? await renderDiagramToPng(slide.diagramId, diagramCache)
    : null;
  const imgData =
    !diagramAsset && slide.image && slide.image.type !== 'video' && slide.image.type !== 'link'
      ? await resolveImageData(slide.image.url)
      : null;
  const hasRight = Boolean(diagramAsset || imgData);
  const cardW = hasRight ? 5.25 : 8.9;

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.24,
    w: cardW,
    h: 3.78,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  s.addText(slide.toolName, {
    x: 0.85,
    y: 1.5,
    w: cardW - 0.6,
    h: 0.55,
    fontFace: FONT_MONO,
    fontSize: 22,
    bold: true,
    color: COLORS.orange,
    margin: 0,
  });

  s.addText(slide.whatItIs, {
    x: 0.85,
    y: 2.18,
    w: cardW - 0.6,
    h: 1.15,
    fontFace: FONT_SANS,
    fontSize: 16,
    color: COLORS.charcoal,
    margin: 0,
    valign: 'top',
  });

  s.addShape(ppt.ShapeType.line, {
    x: 0.85,
    y: 3.45,
    w: cardW - 0.6,
    h: 0.01,
    line: { color: COLORS.border, width: 1 },
  });

  s.addText(slide.whyUsed, {
    x: 0.85,
    y: 3.65,
    w: cardW - 0.6,
    h: 1.15,
    fontFace: FONT_SANS,
    fontSize: 15,
    color: COLORS.muted,
    margin: 0,
    valign: 'top',
  });

  if (diagramAsset) {
    s.addShape(ppt.ShapeType.roundRect, {
      x: 6.0,
      y: 1.24,
      w: 3.45,
      h: 3.78,
      rectRadius: 0.12,
      fill: { color: COLORS.card },
      line: { color: COLORS.border, width: 1 },
    });
    s.addImage({
      data: diagramAsset.data,
      x: 6.18,
      y: 1.55,
      w: 3.1,
      h: 3.1,
      sizing: { type: 'contain', w: 3.1, h: 3.1 },
    });
  } else if (imgData) {
    s.addImage({
      data: imgData,
      x: 6.0,
      y: 1.24,
      w: 3.45,
      h: 3.78,
      sizing: { type: 'contain', w: 3.45, h: 3.78 },
    });
  }

  addSpeakerNotes(s, slide);
}

function addCodeSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: CodeSlide,
  options: ExportOptions
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, options.paperTitle, 'Build-along');
  addSlideTitle(s, slide.title, 0.54, 25);

  const langHeader =
    slide.language === 'python'
      ? slide.packages?.length
        ? `Python 3 · ${slide.packages.join(', ')}`
        : 'Python 3'
      : slide.language.toUpperCase();

  const hasStretch = options.level === 'stretch' && Boolean(slide.stretchTip);
  const boxH = hasStretch ? 3.05 : 3.35;

  addCodeBox(ppt, s, {
    x: 0.55,
    y: 1.16,
    w: 8.9,
    h: boxH,
    header: langHeader,
    code: slide.code,
    maxFontSize: 13.5,
  });

  const footerY = 1.16 + boxH + 0.14;
  s.addText(
    [
      { text: 'Try this: ', options: { bold: true, color: COLORS.orange } },
      { text: slide.tryThis, options: { color: COLORS.charcoal } },
    ],
    {
      x: 0.55,
      y: footerY,
      w: 8.9,
      h: 0.42,
      fontFace: FONT_SANS,
      fontSize: 14,
      margin: 0,
      valign: 'top',
    }
  );

  if (hasStretch && slide.stretchTip) {
    s.addText(
      [
        { text: 'Stretch ★: ', options: { bold: true, color: COLORS.limeDark } },
        { text: slide.stretchTip, options: { color: COLORS.muted } },
      ],
      {
        x: 0.55,
        y: footerY + 0.36,
        w: 8.9,
        h: 0.34,
        fontFace: FONT_SANS,
        fontSize: 12,
        margin: 0,
        valign: 'top',
      }
    );
  }

  addSpeakerNotes(
    s,
    slide,
    slide.expectedOutput ? `EXPECTED OUTPUT:\n${slide.expectedOutput}` : undefined
  );
}

async function addTheorySlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: TheorySlide,
  options: ExportOptions,
  diagramCache: Map<TheoryDiagramId, RenderedAsset | null>
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, options.paperTitle, 'Theory Card');
  addSlideTitle(s, slide.title, 0.54, 25);

  const diagramAsset = slide.diagramId
    ? await renderDiagramToPng(slide.diagramId, diagramCache)
    : null;

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.18,
    w: 8.9,
    h: 3.92,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const textW = diagramAsset ? 5.15 : 8.3;
  const rows: { label: string; value: string; labelColor: string }[] = [
    { label: 'In plain words', value: slide.inPlainWords, labelColor: COLORS.orange },
    { label: 'Think of it like', value: slide.thinkOfItLike, labelColor: COLORS.muted },
    { label: 'Robot example', value: slide.robotExample, labelColor: COLORS.muted },
  ];

  if (options.level !== 'foundation' && slide.watchOut) {
    rows.push({ label: 'Watch out', value: slide.watchOut, labelColor: COLORS.muted });
  }
  if (options.level === 'stretch' && slide.stretchNote) {
    rows.push({ label: 'Stretch ★', value: slide.stretchNote, labelColor: COLORS.limeDark });
  }

  const textRuns: PptxGenJS.TextProps[] = [];
  rows.forEach((row, idx) => {
    textRuns.push({
      text: `${row.label}\n`,
      options: {
        fontFace: FONT_SANS,
        fontSize: 10.5,
        bold: true,
        color: row.labelColor,
      },
    });
    textRuns.push({
      text: row.value,
      options: {
        fontFace: FONT_SANS,
        fontSize: rows.length >= 5 ? 12.5 : 13.5,
        color: COLORS.charcoal,
        breakLine: idx < rows.length - 1,
      },
    });
  });

  s.addText(textRuns, {
    x: 0.82,
    y: 1.35,
    w: textW,
    h: 3.58,
    valign: 'top',
    paraSpaceAfter: rows.length >= 5 ? 5 : 7,
    margin: 0,
  });

  if (diagramAsset) {
    s.addShape(ppt.ShapeType.roundRect, {
      x: 6.15,
      y: 1.42,
      w: 3.05,
      h: 3.44,
      rectRadius: 0.1,
      fill: { color: COLORS.bg },
      line: { color: COLORS.border, width: 1 },
    });
    s.addImage({
      data: diagramAsset.data,
      x: 6.28,
      y: 1.62,
      w: 2.8,
      h: 3.0,
      sizing: { type: 'contain', w: 2.8, h: 3.0 },
    });
  }

  addSpeakerNotes(s, slide);
}

async function addChallengeSlides(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: ChallengeSlide,
  options: ExportOptions
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, options.paperTitle, 'Challenge for pairs');
  addSlideTitle(s, slide.title, 0.54, 25);

  const imgData =
    slide.image && slide.image.type !== 'video' && slide.image.type !== 'link'
      ? await resolveImageData(slide.image.url)
      : null;
  const hasStarter = Boolean(slide.starterCode);
  const splitRight = hasStarter || Boolean(imgData);
  const leftW = splitRight ? 4.65 : 8.9;

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.18,
    w: leftW,
    h: 3.9,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const bodyRuns: PptxGenJS.TextProps[] = [
    {
      text: `${slide.task}\n`,
      options: { fontFace: FONT_SANS, fontSize: 15, bold: true, color: COLORS.charcoal },
    },
    {
      text: `${slide.pairGoal}\n`,
      options: { fontFace: FONT_SANS, fontSize: 13, color: COLORS.muted },
    },
    {
      text: 'Hint: ',
      options: { fontFace: FONT_SANS, fontSize: 12.5, bold: true, color: COLORS.orange },
    },
    {
      text: slide.hint,
      options: { fontFace: FONT_MONO, fontSize: 12, color: COLORS.charcoal },
    },
  ];

  if (options.level === 'stretch' && slide.stretchTip) {
    bodyRuns.push({
      text: `\nStretch ★: ${slide.stretchTip}`,
      options: { fontFace: FONT_SANS, fontSize: 12, bold: true, color: COLORS.limeDark },
    });
  }

  s.addText(bodyRuns, {
    x: 0.8,
    y: 1.38,
    w: leftW - 0.5,
    h: 3.5,
    valign: 'top',
    paraSpaceAfter: 8,
    margin: 0,
  });

  if (hasStarter && slide.starterCode) {
    addCodeBox(ppt, s, {
      x: 5.38,
      y: 1.18,
      w: 4.07,
      h: 3.9,
      header: 'Starter Code · Python 3',
      code: slide.starterCode,
      maxFontSize: 12,
    });
  } else if (imgData) {
    s.addImage({
      data: imgData,
      x: 5.4,
      y: 1.18,
      w: 4.05,
      h: 3.9,
      sizing: { type: 'contain', w: 4.05, h: 3.9 },
    });
  }

  addSpeakerNotes(s, slide, `MODEL SOLUTION:\n${slide.modelSolution}`);

  // Dedicated Model Solution reveal slide right after so instructor can advance on click
  const sol = ppt.addSlide();
  addChrome(sol, mod, sess, options.paperTitle, 'Model Solution');
  addSlideTitle(sol, `${slide.title} — Solution`, 0.54, 25);

  addCodeBox(ppt, sol, {
    x: 0.55,
    y: 1.2,
    w: 8.9,
    h: 3.85,
    header: 'Model Solution',
    code: slide.modelSolution,
    accentColor: COLORS.lime,
    maxFontSize: 13.5,
  });

  addSpeakerNotes(sol, slide);
}

function addShipSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: ShipSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, 'Ship it');
  addSlideTitle(s, slide.title, 0.54, 25);

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.18,
    w: 8.9,
    h: 3.92,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const items = [
    { label: 'Git commit', detail: slide.commitMessage, mono: true },
    { label: 'README line', detail: slide.readmeLine, mono: false },
    { label: '15-second recording', detail: slide.recordingTip, mono: false },
    { label: 'LinkedIn draft', detail: slide.linkedinDraft, mono: false },
  ];

  items.forEach((item, idx) => {
    const rowY = 1.3 + idx * 0.94;
    if (idx > 0) {
      s.addShape(ppt.ShapeType.line, {
        x: 0.8,
        y: rowY - 0.06,
        w: 8.4,
        h: 0.01,
        line: { color: COLORS.border, width: 0.75 },
      });
    }

    s.addShape(ppt.ShapeType.ellipse, {
      x: 0.85,
      y: rowY + 0.18,
      w: 0.24,
      h: 0.24,
      fill: { color: COLORS.card },
      line: { color: COLORS.silver, width: 1.5 },
    });

    s.addText(
      [
        {
          text: `${item.label}\n`,
          options: { fontFace: FONT_SANS, fontSize: 11.5, bold: true, color: COLORS.muted },
        },
        {
          text: item.detail,
          options: {
            fontFace: item.mono ? FONT_MONO : FONT_SANS,
            fontSize: item.mono ? 12.5 : 13.5,
            color: COLORS.charcoal,
          },
        },
      ],
      {
        x: 1.25,
        y: rowY + 0.02,
        w: 7.95,
        h: 0.82,
        valign: 'middle',
        margin: 0,
      }
    );
  });

  addSpeakerNotes(s, slide);
}

function addExitTicketSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: ExitTicketSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, 'Exit ticket');
  addSlideTitle(s, slide.title, 0.54, 25);

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.22,
    w: 8.9,
    h: 2.15,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  s.addText(slide.question, {
    x: 0.9,
    y: 1.38,
    w: 8.2,
    h: 1.8,
    fontFace: FONT_SANS,
    fontSize: 22,
    bold: true,
    color: COLORS.charcoal,
    valign: 'middle',
    margin: 0,
  });

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 3.55,
    w: 8.9,
    h: 1.5,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.lime, width: 1.5 },
  });

  s.addText(
    [
      {
        text: 'Answer\n',
        options: { fontFace: FONT_SANS, fontSize: 11, bold: true, color: COLORS.limeDark },
      },
      {
        text: slide.answer,
        options: { fontFace: FONT_SANS, fontSize: 16, color: COLORS.charcoal },
      },
    ],
    {
      x: 0.9,
      y: 3.68,
      w: 8.2,
      h: 1.25,
      valign: 'middle',
      margin: 0,
    }
  );

  addSpeakerNotes(s, slide);
}

function addNoteSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: NoteSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, slide.category);
  addSlideTitle(s, slide.title, 0.54, 25);

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.22,
    w: 8.9,
    h: 3.82,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const runs: PptxGenJS.TextProps[] = [];
  slide.lines.slice(0, 4).forEach((ln, idx) => {
    runs.push({
      text: '•  ',
      options: { fontFace: FONT_SANS, fontSize: 18, bold: true, color: COLORS.orange },
    });
    runs.push({
      text: ln,
      options: {
        fontFace: FONT_SANS,
        fontSize: 17,
        color: COLORS.charcoal,
        breakLine: idx < slide.lines.length - 1,
      },
    });
  });

  s.addText(runs, {
    x: 0.9,
    y: 1.5,
    w: 8.2,
    h: 3.25,
    valign: 'top',
    paraSpaceAfter: 16,
    margin: 0,
  });

  addSpeakerNotes(s, slide);
}

function addTeachbackSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: TeachbackSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, slide.subtitle || `${slide.durationMinutes} min`);
  addSlideTitle(s, slide.title, 0.54, 25);

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.22,
    w: 5.1,
    h: 3.86,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const stepRuns: PptxGenJS.TextProps[] = [
    {
      text: `${slide.durationMinutes}-Minute Talk\n`,
      options: { fontFace: FONT_SANS, fontSize: 15, bold: true, color: COLORS.charcoal },
    },
  ];
  slide.steps.forEach((step, idx) => {
    stepRuns.push({
      text: `0${idx + 1}  `,
      options: { fontFace: FONT_MONO, fontSize: 13, bold: true, color: COLORS.orange },
    });
    stepRuns.push({
      text: step,
      options: {
        fontFace: FONT_SANS,
        fontSize: 13.5,
        color: COLORS.charcoal,
        breakLine: idx < slide.steps.length - 1,
      },
    });
  });

  s.addText(stepRuns, {
    x: 0.8,
    y: 1.4,
    w: 4.6,
    h: 3.5,
    valign: 'top',
    paraSpaceAfter: 10,
    margin: 0,
  });

  s.addShape(ppt.ShapeType.roundRect, {
    x: 5.85,
    y: 1.22,
    w: 3.6,
    h: 3.86,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const rubricRuns: PptxGenJS.TextProps[] = [
    {
      text: 'Rubric\n',
      options: { fontFace: FONT_SANS, fontSize: 15, bold: true, color: COLORS.charcoal },
    },
  ];
  slide.rubric.forEach((item, idx) => {
    rubricRuns.push({
      text: '✓  ',
      options: { fontFace: FONT_SANS, fontSize: 13.5, bold: true, color: COLORS.limeDark },
    });
    rubricRuns.push({
      text: item,
      options: {
        fontFace: FONT_SANS,
        fontSize: 13.5,
        color: COLORS.charcoal,
        breakLine: idx < slide.rubric.length - 1,
      },
    });
  });

  s.addText(rubricRuns, {
    x: 6.1,
    y: 1.4,
    w: 3.1,
    h: 3.5,
    valign: 'top',
    paraSpaceAfter: 10,
    margin: 0,
  });

  addSpeakerNotes(s, slide);
}

function addExamSlides(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: ExamSlide,
  paperTitle: string
) {
  slide.questions.forEach((q, idx) => {
    const s = ppt.addSlide();
    addChrome(
      s,
      mod,
      sess,
      paperTitle,
      `Question ${idx + 1} of ${slide.questions.length} · ${q.moduleTag}`
    );
    addSlideTitle(s, slide.title, 0.54, 23);

    s.addShape(ppt.ShapeType.roundRect, {
      x: 0.55,
      y: 1.15,
      w: 8.9,
      h: 3.92,
      rectRadius: 0.12,
      fill: { color: COLORS.card },
      line: { color: COLORS.border, width: 1 },
    });

    s.addText(q.question, {
      x: 0.85,
      y: 1.32,
      w: 8.3,
      h: 0.85,
      fontFace: FONT_SANS,
      fontSize: 16,
      bold: true,
      color: COLORS.charcoal,
      valign: 'top',
      margin: 0,
    });

    q.options.forEach((opt, oIdx) => {
      const col = oIdx % 2;
      const row = Math.floor(oIdx / 2);
      const bx = 0.85 + col * 4.25;
      const by = 2.3 + row * 1.15;
      const bw = 4.05;
      const bh = 0.95;

      s.addShape(ppt.ShapeType.roundRect, {
        x: bx,
        y: by,
        w: bw,
        h: bh,
        rectRadius: 0.1,
        fill: { color: COLORS.bg },
        line: { color: COLORS.border, width: 1 },
      });

      s.addText(`${String.fromCharCode(65 + oIdx)}.  ${opt}`, {
        x: bx + 0.18,
        y: by + 0.08,
        w: bw - 0.36,
        h: bh - 0.16,
        fontFace: FONT_SANS,
        fontSize: 13.5,
        color: COLORS.charcoal,
        valign: 'middle',
        margin: 0,
      });
    });

    const correctLetter = String.fromCharCode(65 + q.correctIndex);
    addSpeakerNotes(
      s,
      slide,
      `ANSWER: ${correctLetter}. ${q.options[q.correctIndex] ?? ''}\nEXPLANATION: ${q.explanation}`
    );
  });
}

function addTerminalSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: TerminalReplaySlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, 'Terminal Replay');
  addSlideTitle(s, slide.title, 0.54, 24);

  const linesText = slide.steps
    .map((st) => `$ ${st.command}\n${st.output ? `${st.output}\n` : ''}# -> ${st.plainMeaning}`)
    .join('\n\n');

  addCodeBox(ppt, s, {
    x: 0.55,
    y: 1.18,
    w: 8.9,
    h: 3.62,
    header: slide.note || 'Prepared output. Verify on the lab machine.',
    code: linesText,
    accentColor: COLORS.lime,
    maxFontSize: 12,
  });

  addSpeakerNotes(s, slide);
}

function addNodeGraphSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: NodeGraphSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, 'Live ROS 2 Graph');
  addSlideTitle(s, slide.title, 0.54, 24);

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.18,
    w: 8.9,
    h: 3.35,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const nodeSummary = slide.nodes.map((n) => `(${n.name})`).join('   ·   ');
  const edgeSummary = slide.edges
    .map((e) => {
      const fromName = slide.nodes.find((n) => n.id === e.from)?.name ?? e.from;
      const toName = slide.nodes.find((n) => n.id === e.to)?.name ?? e.to;
      return `${fromName}  --[${e.channel} (${e.kind})]-->  ${toName}`;
    })
    .join('\n');

  s.addText(
    [
      { text: 'Nodes\n', options: { bold: true, fontSize: 12, color: COLORS.orange } },
      { text: `${nodeSummary}\n\n`, options: { fontFace: FONT_MONO, fontSize: 14, color: COLORS.charcoal } },
      { text: 'Connections\n', options: { bold: true, fontSize: 12, color: COLORS.muted } },
      { text: edgeSummary, options: { fontFace: FONT_MONO, fontSize: 13, color: COLORS.charcoal } },
    ],
    {
      x: 0.85,
      y: 1.38,
      w: 8.3,
      h: 2.95,
      valign: 'top',
      margin: 0,
    }
  );

  s.addText(slide.caption, {
    x: 0.55,
    y: 4.65,
    w: 8.9,
    h: 0.45,
    fontFace: FONT_SANS,
    fontSize: 14,
    bold: true,
    color: COLORS.charcoal,
    margin: 0,
  });

  addSpeakerNotes(s, slide);
}

function addTurtleSimSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: TurtleSimSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, 'Mini Turtle Sim');
  addSlideTitle(s, slide.title, 0.54, 24);

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.2,
    w: 4.2,
    h: 3.4,
    rectRadius: 0.12,
    fill: { color: '4573B8' },
    line: { color: COLORS.charcoal, width: 1.5 },
  });
  s.addText('/turtlesim Canvas\n(Interactive in Live App)', {
    x: 0.75,
    y: 2.3,
    w: 3.8,
    h: 1.0,
    align: 'center',
    fontFace: FONT_SANS,
    fontSize: 16,
    bold: true,
    color: COLORS.offWhite,
    margin: 0,
  });

  addCodeBox(ppt, s, {
    x: 4.95,
    y: 1.2,
    w: 4.5,
    h: 3.4,
    header: '/turtle1/cmd_vel -> /turtle1/pose',
    code: 'linear:\n  x: 2.0  # forward m/s\nangular:\n  z: 1.5  # turn rad/s',
    maxFontSize: 13.5,
  });

  s.addText(`Try this: ${slide.tryThis}`, {
    x: 0.55,
    y: 4.72,
    w: 8.9,
    h: 0.42,
    fontFace: FONT_SANS,
    fontSize: 14,
    bold: true,
    color: COLORS.orange,
    margin: 0,
  });

  addSpeakerNotes(s, slide);
}

function addMessageFlowSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: MessageFlowSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, `Message Flow · ${slide.mode}`);
  addSlideTitle(s, slide.title, 0.54, 24);

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.18,
    w: 8.9,
    h: 3.85,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const stepRuns: PptxGenJS.TextProps[] = [
    {
      text: `${slide.senderLabel}  -->  ${slide.channelLabel}  -->  ${slide.receiverLabel}\n\n`,
      options: { fontFace: FONT_MONO, fontSize: 13.5, bold: true, color: COLORS.orange },
    },
  ];
  slide.steps.forEach((st, idx) => {
    stepRuns.push({
      text: `${idx + 1}. ${st.title}: `,
      options: { fontFace: FONT_SANS, fontSize: 13, bold: true, color: COLORS.charcoal },
    });
    stepRuns.push({
      text: st.detail,
      options: {
        fontFace: FONT_SANS,
        fontSize: 13,
        color: st.status === 'dropped' ? 'B91C1C' : COLORS.muted,
        breakLine: idx < slide.steps.length - 1,
      },
    });
  });

  s.addText(stepRuns, {
    x: 0.85,
    y: 1.38,
    w: 8.3,
    h: 3.45,
    valign: 'top',
    paraSpaceAfter: 8,
    margin: 0,
  });

  addSpeakerNotes(s, slide);
}

function addUrdfTfSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: UrdfTfSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, slide.viewMode === 'tf-tree' ? 'TF2 Tree' : 'URDF Joint');
  addSlideTitle(s, slide.title, 0.54, 24);

  const body =
    slide.viewMode === 'tf-tree'
      ? (slide.frames ?? [])
          .map((f) => `• ${f.name} [${f.linkType}]${f.xyz ? ` xyz=(${f.xyz})` : ''}`)
          .join('\n')
      : `<joint name="${slide.jointConfig?.jointName ?? 'joint'}" type="${slide.jointConfig?.jointType ?? 'revolute'}">\n  <parent link="${slide.jointConfig?.parentName ?? 'base_link'}"/>\n  <child  link="${slide.jointConfig?.childName ?? 'arm_link'}"/>\n  <origin xyz="${slide.jointConfig?.originXyz ?? '0 0 0'}" rpy="${slide.jointConfig?.originRpy ?? '0 0 0'}"/>\n  <axis   xyz="${slide.jointConfig?.axis ?? '0 0 1'}"/>\n</joint>`;

  addCodeBox(ppt, s, {
    x: 0.55,
    y: 1.2,
    w: 8.9,
    h: 3.25,
    header: slide.viewMode === 'tf-tree' ? 'TF2 Coordinate Frames' : 'URDF XML',
    code: body,
    maxFontSize: 13.5,
  });

  s.addText(slide.caption, {
    x: 0.55,
    y: 4.58,
    w: 8.9,
    h: 0.5,
    fontFace: FONT_SANS,
    fontSize: 14,
    color: COLORS.charcoal,
    margin: 0,
  });

  addSpeakerNotes(s, slide);
}

async function addFusionSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: FusionStepSlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, 'Fusion 360 Steps');
  addSlideTitle(s, slide.title, 0.54, 24);

  const imgData =
    slide.image && slide.image.type !== 'video' && slide.image.type !== 'link'
      ? await resolveImageData(slide.image.url)
      : null;
  const cardW = imgData ? 5.2 : 8.9;

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.2,
    w: cardW,
    h: 3.85,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const runs: PptxGenJS.TextProps[] = [];
  slide.steps.forEach((st, idx) => {
    runs.push({
      text: `${idx + 1}. ${st.action}\n`,
      options: { fontFace: FONT_SANS, fontSize: 13.5, bold: true, color: COLORS.orange },
    });
    runs.push({
      text: st.detail,
      options: {
        fontFace: FONT_SANS,
        fontSize: 13,
        color: COLORS.charcoal,
        breakLine: idx < slide.steps.length - 1,
      },
    });
  });

  s.addText(runs, {
    x: 0.82,
    y: 1.38,
    w: cardW - 0.54,
    h: 3.5,
    valign: 'top',
    paraSpaceAfter: 8,
    margin: 0,
  });

  if (imgData) {
    s.addImage({
      data: imgData,
      x: 5.95,
      y: 1.2,
      w: 3.5,
      h: 3.85,
      sizing: { type: 'contain', w: 3.5, h: 3.85 },
    });
  }

  addSpeakerNotes(s, slide);
}

async function addLabSlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: LabSafetySlide,
  paperTitle: string
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, `In the lab · ${slide.labCategory}`);
  addSlideTitle(s, slide.title, 0.54, 24);

  const imgData =
    slide.image && slide.image.type !== 'video' && slide.image.type !== 'link'
      ? await resolveImageData(slide.image.url)
      : null;
  const cardW = imgData ? 5.2 : 8.9;

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.2,
    w: cardW,
    h: 1.1,
    rectRadius: 0.1,
    fill: { color: COLORS.card },
    line: { color: COLORS.orange, width: 2 },
  });
  s.addText(`SAFETY RULE: ${slide.safetyRule}`, {
    x: 0.78,
    y: 1.3,
    w: cardW - 0.46,
    h: 0.9,
    fontFace: FONT_SANS,
    fontSize: 13.5,
    bold: true,
    color: COLORS.charcoal,
    valign: 'middle',
    margin: 0,
  });

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 2.45,
    w: cardW,
    h: 2.6,
    rectRadius: 0.1,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });
  s.addText(
    slide.checklist.map((c) => `✓  ${c}`).join('\n'),
    {
      x: 0.8,
      y: 2.62,
      w: cardW - 0.5,
      h: 2.25,
      fontFace: FONT_SANS,
      fontSize: 13,
      color: COLORS.charcoal,
      valign: 'top',
      margin: 0,
    }
  );

  if (imgData) {
    s.addImage({
      data: imgData,
      x: 5.95,
      y: 1.2,
      w: 3.5,
      h: 3.85,
      sizing: { type: 'contain', w: 3.5, h: 3.85 },
    });
  }

  addSpeakerNotes(s, slide);
}

function addInteractiveSummarySlide(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: ArmKinematicsSlide | PidSimSlide | PlannerSimSlide | MoveItDebugSlide,
  paperTitle: string,
  badgeLabel: string,
  bulletLines: string[]
) {
  const s = ppt.addSlide();
  addChrome(s, mod, sess, paperTitle, badgeLabel);
  addSlideTitle(s, slide.title, 0.54, 24);

  s.addShape(ppt.ShapeType.roundRect, {
    x: 0.55,
    y: 1.25,
    w: 8.9,
    h: 3.7,
    rectRadius: 0.12,
    fill: { color: COLORS.card },
    line: { color: COLORS.border, width: 1 },
  });

  const bodyLines = [slide.caption, '', ...bulletLines.map((line) => `•  ${line}`)].join('\n');
  s.addText(bodyLines, {
    x: 0.85,
    y: 1.5,
    w: 8.3,
    h: 3.2,
    fontFace: FONT_SANS,
    fontSize: 14,
    color: COLORS.charcoal,
    valign: 'top',
    margin: 0,
  });

  addSpeakerNotes(s, slide);
}

async function appendSlideToDeck(
  ppt: PptxGenJS,
  mod: Module,
  sess: Session,
  slide: Slide,
  options: ExportOptions,
  diagramCache: Map<TheoryDiagramId, RenderedAsset | null>
) {
  switch (slide.kind) {
    case 'mindmap':
      addMindMapSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'demo':
      await addDemoSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'tool':
      await addToolSlide(ppt, mod, sess, slide, options.paperTitle, diagramCache);
      break;
    case 'code':
      addCodeSlide(ppt, mod, sess, slide, options);
      break;
    case 'theory':
      await addTheorySlide(ppt, mod, sess, slide, options, diagramCache);
      break;
    case 'challenge':
      await addChallengeSlides(ppt, mod, sess, slide, options);
      break;
    case 'ship':
      addShipSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'exit':
      addExitTicketSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'note':
      addNoteSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'teachback':
      addTeachbackSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'exam':
      addExamSlides(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'terminal':
      addTerminalSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'nodegraph':
      addNodeGraphSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'turtlesim':
      addTurtleSimSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'msgflow':
      addMessageFlowSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'urdf':
      addUrdfTfSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'fusion':
      await addFusionSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'lab':
      await addLabSlide(ppt, mod, sess, slide, options.paperTitle);
      break;
    case 'armviz':
      addInteractiveSummarySlide(ppt, mod, sess, slide, options.paperTitle, 'Interactive 2-Link Arm', [
        `Mode: ${slide.mode === 'fk' ? 'Forward Kinematics (q1, q2 -> x, y)' : 'Inverse Kinematics (x, y -> Elbow Up/Down)'}`,
        `Link Lengths: L1 = ${(slide.l1Meters ?? 0.4).toFixed(2)} m, L2 = ${(slide.l2Meters ?? 0.3).toFixed(2)} m`,
        'Run live in RoboPy Live to drag angles, click targets, and observe singularities.',
      ]);
      break;
    case 'pidsim':
      addInteractiveSummarySlide(ppt, mod, sess, slide, options.paperTitle, 'Interactive PID Tuner', [
        `Starter Gains: Kp = ${slide.initialKp ?? 12}, Ki = ${slide.initialKi ?? 0}, Kd = ${slide.initialKd ?? 0}`,
        'Compare P-only oscillation, PD gravity droop, and PID steady-state settling.',
        'Run live in RoboPy Live to tune sliders against simulated gravity.',
      ]);
      break;
    case 'plannersim':
      addInteractiveSummarySlide(ppt, mod, sess, slide, options.paperTitle, 'Interactive Path Planner', [
        `Default Planner: ${(slide.defaultAlgorithm ?? 'rrt').toUpperCase()}`,
        'Compare RRT tree exploration vs PRM multi-query roadmap around obstacles.',
        'Toggle Path Shortcutting live in RoboPy Live to smooth jagged zig-zags.',
      ]);
      break;
    case 'moveitviz':
      addInteractiveSummarySlide(ppt, mod, sess, slide, options.paperTitle, 'MoveIt 2 Goal & Failure Log', [
        'Compare Joint Goal vs Cartesian straight-line path execution.',
        'Inspect START_STATE_IN_COLLISION, GOAL_OUT_OF_BOUNDS, and NO_IK_SOLUTION logs.',
      ]);
      break;
  }
}

export async function exportModuleToPpt(mod: Module, options: ExportOptions): Promise<void> {
  const ppt = new PptxGenJS();
  ppt.layout = 'LAYOUT_16x9';
  ppt.title = `${mod.code} — ${mod.title}`;
  ppt.subject = options.paperTitle;
  ppt.author = mod.sourceCredit || 'RoboPy Live';

  const diagramCache = new Map<TheoryDiagramId, RenderedAsset | null>();
  addModuleCoverSlide(ppt, mod, options.paperTitle);

  for (const sess of mod.sessions) {
    addSessionCoverSlide(ppt, mod, sess, options.paperTitle);
    for (const slide of sess.slides) {
      await appendSlideToDeck(ppt, mod, sess, slide, options, diagramCache);
    }
  }

  const fileName = `${sanitizeFilename(`${mod.code}-${mod.title}`) || 'module'}.pptx`;
  await ppt.writeFile({ fileName });
}

export async function exportSessionToPpt(
  mod: Module,
  sess: Session,
  options: ExportOptions
): Promise<void> {
  const ppt = new PptxGenJS();
  ppt.layout = 'LAYOUT_16x9';
  ppt.title = `${mod.code} S${sess.number} — ${sess.title}`;
  ppt.subject = options.paperTitle;
  ppt.author = mod.sourceCredit || 'RoboPy Live';

  const diagramCache = new Map<TheoryDiagramId, RenderedAsset | null>();
  addSessionCoverSlide(ppt, mod, sess, options.paperTitle);

  for (const slide of sess.slides) {
    await appendSlideToDeck(ppt, mod, sess, slide, options, diagramCache);
  }

  const fileName = `${sanitizeFilename(`${mod.code}-s${sess.number}-${sess.title}`) || 'session'}.pptx`;
  await ppt.writeFile({ fileName });
}
