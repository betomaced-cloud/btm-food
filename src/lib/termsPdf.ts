import {
  BTMFOOD_TERMO_CLIENTE,
  BTMFOOD_TERMO_ENTREGADOR,
  BTMFOOD_TERMO_LOJA,
  resolveTermsClauses,
} from '../types/btm.ts';

export type TermsPdfType = 'LOJA' | 'ENTREGADOR' | 'CLIENTE';

export interface TermsPdfParams {
  type: TermsPdfType;
  nome?: string;
  proprietarioNome?: string;
  documento?: string;
  email?: string;
  telefone?: string;
  tipoVeiculo?: string;
  customTermsText?: string;
  emissionDate?: Date;
}

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const PAGE_MARGIN_X = 48;
const PAGE_TOP_MARGIN = 42;
const PAGE_BOTTOM_MARGIN = 44;
const FOOTER_Y = 24;
const CONTENT_WIDTH = A4_WIDTH - PAGE_MARGIN_X * 2;
const AVAILABLE_PAGE_HEIGHT = A4_HEIGHT - PAGE_TOP_MARGIN - PAGE_BOTTOM_MARGIN;

// Standard PDF Type1 Helvetica / Helvetica-Bold glyph widths (1/1000 em) for WinAnsi
const HELVETICA_WIDTHS: Record<string, number> = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556,
  '@': 1015, 'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
  'H': 722, 'I': 278, 'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778,
  'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
  'X': 667, 'Y': 667, 'Z': 611, '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556,
  '`': 333, 'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556,
  'h': 556, 'i': 222, 'j': 222, 'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556,
  'p': 556, 'q': 556, 'r': 333, 's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722,
  'x': 500, 'y': 500, 'z': 500, '{': 334, '|': 260, '}': 334, '~': 584,
  'ª': 370, 'º': 365, '°': 400, '§': 556,
  'À': 667, 'Á': 667, 'Â': 667, 'Ã': 667, 'Ä': 667, 'Ç': 722,
  'È': 667, 'É': 667, 'Ê': 667, 'Ë': 667, 'Ì': 278, 'Í': 278, 'Î': 278, 'Ï': 278,
  'Ñ': 722, 'Ò': 778, 'Ó': 778, 'Ô': 778, 'Õ': 778, 'Ö': 778,
  'Ù': 722, 'Ú': 722, 'Û': 722, 'Ü': 722,
  'à': 556, 'á': 556, 'â': 556, 'ã': 556, 'ä': 556, 'ç': 500,
  'è': 556, 'é': 556, 'ê': 556, 'ë': 556, 'ì': 222, 'í': 222, 'î': 222, 'ï': 222,
  'ñ': 556, 'ò': 556, 'ó': 556, 'ô': 556, 'õ': 556, 'ö': 556,
  'ù': 556, 'ú': 556, 'û': 556, 'ü': 556,
};

const HELVETICA_BOLD_WIDTHS: Record<string, number> = {
  ' ': 278, '!': 333, '"': 474, '#': 556, '$': 556, '%': 889, '&': 722, "'": 238,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 333, ';': 333, '<': 584, '=': 584, '>': 584, '?': 611,
  '@': 975, 'A': 722, 'B': 722, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
  'H': 722, 'I': 278, 'J': 556, 'K': 722, 'L': 611, 'M': 833, 'N': 722, 'O': 778,
  'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
  'X': 667, 'Y': 667, 'Z': 611, '[': 333, '\\': 278, ']': 333, '^': 584, '_': 556,
  '`': 333, 'a': 556, 'b': 611, 'c': 556, 'd': 611, 'e': 556, 'f': 333, 'g': 611,
  'h': 611, 'i': 278, 'j': 278, 'k': 556, 'l': 278, 'm': 889, 'n': 611, 'o': 611,
  'p': 611, 'q': 611, 'r': 389, 's': 556, 't': 333, 'u': 611, 'v': 556, 'w': 778,
  'x': 556, 'y': 556, 'z': 500, '{': 389, '|': 280, '}': 389, '~': 584,
  'ª': 370, 'º': 365, '°': 400, '§': 556,
  'À': 722, 'Á': 722, 'Â': 722, 'Ã': 722, 'Ä': 722, 'Ç': 722,
  'È': 667, 'É': 667, 'Ê': 667, 'Ë': 667, 'Ì': 278, 'Í': 278, 'Î': 278, 'Ï': 278,
  'Ñ': 722, 'Ò': 778, 'Ó': 778, 'Ô': 778, 'Õ': 778, 'Ö': 778,
  'Ù': 722, 'Ú': 722, 'Û': 722, 'Ü': 722,
  'à': 556, 'á': 556, 'â': 556, 'ã': 556, 'ä': 556, 'ç': 556,
  'è': 556, 'é': 556, 'ê': 556, 'ë': 556, 'ì': 278, 'í': 278, 'î': 278, 'ï': 278,
  'ñ': 611, 'ò': 611, 'ó': 611, 'ô': 611, 'õ': 611, 'ö': 611,
  'ù': 611, 'ú': 611, 'û': 611, 'ü': 611,
};

function normalizePdfText(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code >= 0x20 && code <= 0x7e) {
      out += text[i];
    } else if (code >= 0xa0 && code <= 0xff) {
      out += text[i];
    } else if (code === 0x2013 || code === 0x2014) {
      out += '-';
    } else if (code === 0x201c || code === 0x201d) {
      out += '"';
    } else if (code === 0x2018 || code === 0x2019) {
      out += "'";
    } else if (code === 0x2022) {
      out += '-';
    } else if (code === 0x2192) {
      out += '->';
    } else {
      out += ' ';
    }
  }
  return out;
}

function encodePdfWinAnsi(text: string): string {
  const normalized = normalizePdfText(text);
  let out = '';
  for (let i = 0; i < normalized.length; i += 1) {
    const code = normalized.charCodeAt(i);
    if (code === 0x5c) {
      out += '\\\\';
    } else if (code === 0x28) {
      out += '\\(';
    } else if (code === 0x29) {
      out += '\\)';
    } else if (code >= 0x20 && code <= 0x7e) {
      out += normalized[i];
    } else if (code >= 0xa0 && code <= 0xff) {
      out += `\\${code.toString(8).padStart(3, '0')}`;
    } else {
      out += ' ';
    }
  }
  return out;
}

function measureTextWidth(text: string, size: number, bold = false): number {
  const normalized = normalizePdfText(text);
  const table = bold ? HELVETICA_BOLD_WIDTHS : HELVETICA_WIDTHS;
  const fallback = bold ? 611 : 556;
  let units = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    units += table[normalized[i]] ?? fallback;
  }
  // 3% safety margin accounts for viewer font substitution variance
  return (units / 1000) * size * 1.03;
}

function breakLongWord(
  word: string,
  maxWidth: number,
  size: number,
  bold: boolean
): string[] {
  if (measureTextWidth(word, size, bold) <= maxWidth) return [word];
  const parts: string[] = [];
  let current = '';
  for (let i = 0; i < word.length; i += 1) {
    const next = current + word[i];
    if (current && measureTextWidth(next, size, bold) > maxWidth) {
      parts.push(current);
      current = word[i];
    } else {
      current = next;
    }
  }
  if (current) parts.push(current);
  return parts;
}

function wrapTextToWidth(
  text: string,
  maxWidth: number,
  size: number,
  bold = false
): string[] {
  const cleaned = normalizePdfText(text).trim();
  if (!cleaned) return [''];
  const rawWords = cleaned.split(/\s+/).filter(Boolean);
  const words: string[] = [];
  for (const w of rawWords) {
    words.push(...breakLongWord(w, maxWidth, size, bold));
  }

  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else {
      const candidate = `${current} ${word}`;
      if (measureTextWidth(candidate, size, bold) <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = word;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PdfLine {
  kind?: 'text' | 'rule';
  text: string;
  size: number;
  bold?: boolean;
  lineHeight: number;
  spacingAfter?: number;
  ruleWidth?: number;
}

interface PdfBlock {
  id: string;
  role: 'header' | 'clause' | 'signature';
  lines: PdfLine[];
}

interface LayoutPreset {
  titleSize: number;
  metaSize: number;
  sectionSize: number;
  bodySize: number;
  captionSize: number;
  lineHeightRatio: number;
  metaGap: number;
  sectionTopGap: number;
  sectionBottomGap: number;
  clauseGap: number;
  signatureTopGap: number;
  declarationBottomGap: number;
  signatureRuleGap: number;
}

const SINGLE_PAGE_PRESETS: LayoutPreset[] = [
  {
    titleSize: 13,
    metaSize: 9.2,
    sectionSize: 10,
    bodySize: 9.5,
    captionSize: 8.5,
    lineHeightRatio: 1.32,
    metaGap: 2.5,
    sectionTopGap: 9,
    sectionBottomGap: 5,
    clauseGap: 4.5,
    signatureTopGap: 14,
    declarationBottomGap: 24,
    signatureRuleGap: 10,
  },
  {
    titleSize: 12.5,
    metaSize: 8.8,
    sectionSize: 9.5,
    bodySize: 9.0,
    captionSize: 8.2,
    lineHeightRatio: 1.28,
    metaGap: 2,
    sectionTopGap: 8,
    sectionBottomGap: 4.5,
    clauseGap: 3.8,
    signatureTopGap: 12,
    declarationBottomGap: 20,
    signatureRuleGap: 9,
  },
  {
    titleSize: 12,
    metaSize: 8.4,
    sectionSize: 9.0,
    bodySize: 8.5,
    captionSize: 8.0,
    lineHeightRatio: 1.25,
    metaGap: 1.8,
    sectionTopGap: 7,
    sectionBottomGap: 4,
    clauseGap: 3.2,
    signatureTopGap: 10,
    declarationBottomGap: 18,
    signatureRuleGap: 8,
  },
  {
    titleSize: 11.5,
    metaSize: 8.0,
    sectionSize: 8.5,
    bodySize: 8.0,
    captionSize: 7.5,
    lineHeightRatio: 1.22,
    metaGap: 1.5,
    sectionTopGap: 6,
    sectionBottomGap: 3.5,
    clauseGap: 2.6,
    signatureTopGap: 9,
    declarationBottomGap: 16,
    signatureRuleGap: 7,
  },
  {
    titleSize: 11,
    metaSize: 7.6,
    sectionSize: 8.2,
    bodySize: 7.5,
    captionSize: 7.2,
    lineHeightRatio: 1.19,
    metaGap: 1.2,
    sectionTopGap: 5,
    sectionBottomGap: 3,
    clauseGap: 2.1,
    signatureTopGap: 8,
    declarationBottomGap: 15,
    signatureRuleGap: 6,
  },
  {
    titleSize: 10.5,
    metaSize: 7.2,
    sectionSize: 7.8,
    bodySize: 7.0,
    captionSize: 6.8,
    lineHeightRatio: 1.16,
    metaGap: 1,
    sectionTopGap: 4.5,
    sectionBottomGap: 2.5,
    clauseGap: 1.7,
    signatureTopGap: 7,
    declarationBottomGap: 14,
    signatureRuleGap: 5,
  },
];

// Comfortable preset used ONLY when a custom term has too many clauses to fit on 1 page even at 7pt
const MULTI_PAGE_FALLBACK_PRESET: LayoutPreset = SINGLE_PAGE_PRESETS[1];

function blockHeight(block: PdfBlock): number {
  let total = 0;
  for (const line of block.lines) {
    total += line.lineHeight + (line.spacingAfter ?? 0);
  }
  return total;
}

function buildWrappedLines(
  text: string,
  size: number,
  bold: boolean,
  lineHeightRatio: number,
  spacingAfterLast: number
): PdfLine[] {
  const wrapped = wrapTextToWidth(text, CONTENT_WIDTH, size, bold);
  const lineHeight = Number((size * lineHeightRatio).toFixed(2));
  return wrapped.map((line, idx) => ({
    kind: 'text',
    text: line,
    size,
    bold,
    lineHeight,
    spacingAfter: idx === wrapped.length - 1 ? spacingAfterLast : 0,
  }));
}

function buildDocumentBlocks(
  params: TermsPdfParams,
  preset: LayoutPreset
): PdfBlock[] {
  const isLoja = params.type === 'LOJA';
  const isEntregador = params.type === 'ENTREGADOR';
  const fallbackClauses = isLoja
    ? BTMFOOD_TERMO_LOJA
    : isEntregador
    ? BTMFOOD_TERMO_ENTREGADOR
    : BTMFOOD_TERMO_CLIENTE;
  const clauses = resolveTermsClauses(params.customTermsText, fallbackClauses);
  const todayStr = (params.emissionDate ?? new Date()).toLocaleDateString('pt-BR');

  const titleText = isLoja
    ? 'BTMFOOD - TERMO DE PARCERIA E ADESÃO DA LOJA'
    : isEntregador
    ? 'BTMFOOD - TERMO DE ADESÃO DO ENTREGADOR PARCEIRO'
    : 'BTMFOOD - TERMO DE USO E ADESÃO DO CLIENTE';

  const headerLines: PdfLine[] = [
    ...buildWrappedLines(
      titleText,
      preset.titleSize,
      true,
      1.22,
      preset.metaGap + 2
    ),
    ...buildWrappedLines(
      `Data de emissão: ${todayStr}`,
      preset.metaSize,
      false,
      preset.lineHeightRatio,
      preset.metaGap + 2
    ),
    ...buildWrappedLines(
      isLoja
        ? `Loja: ${params.nome?.trim() || '________________________________________'}`
        : isEntregador
        ? `Entregador: ${params.nome?.trim() || '________________________________________'}`
        : `Cliente: ${params.nome?.trim() || '________________________________________'}`,
      preset.metaSize,
      true,
      preset.lineHeightRatio,
      preset.metaGap
    ),
  ];

  if (isLoja) {
    headerLines.push(
      ...buildWrappedLines(
        `Proprietário / Representante: ${
          params.proprietarioNome?.trim() || '__________________________________'
        }`,
        preset.metaSize,
        false,
        preset.lineHeightRatio,
        preset.metaGap
      )
    );
  } else if (isEntregador && params.tipoVeiculo) {
    headerLines.push(
      ...buildWrappedLines(
        `Meio de entrega: ${params.tipoVeiculo}`,
        preset.metaSize,
        false,
        preset.lineHeightRatio,
        preset.metaGap
      )
    );
  }

  headerLines.push(
    ...buildWrappedLines(
      `${isLoja ? 'CPF / CNPJ' : 'CPF'}: ${
        params.documento?.trim() || '______________________'
      }   |   Telefone: ${params.telefone?.trim() || '__________________'}`,
      preset.metaSize,
      false,
      preset.lineHeightRatio,
      preset.metaGap
    ),
    ...buildWrappedLines(
      `E-mail: ${params.email?.trim() || '________________________________________'}`,
      preset.metaSize,
      false,
      preset.lineHeightRatio,
      preset.sectionTopGap
    ),
    {
      kind: 'rule',
      text: '',
      size: preset.metaSize,
      lineHeight: 2,
      spacingAfter: preset.sectionTopGap,
      ruleWidth: CONTENT_WIDTH,
    },
    ...buildWrappedLines(
      'CLÁUSULAS E COMPROMISSOS:',
      preset.sectionSize,
      true,
      preset.lineHeightRatio,
      preset.sectionBottomGap
    )
  );

  const blocks: PdfBlock[] = [
    {
      id: 'header',
      role: 'header',
      lines: headerLines,
    },
  ];

  clauses.forEach((clause, idx) => {
    blocks.push({
      id: `clause-${idx + 1}`,
      role: 'clause',
      lines: buildWrappedLines(
        `${idx + 1}. ${clause}`,
        preset.bodySize,
        false,
        preset.lineHeightRatio,
        preset.clauseGap
      ),
    });
  });

  const signatureCaption = isLoja
    ? 'Assinatura do Proprietário ou Representante Legal (igual ao RG/Identidade)'
    : isEntregador
    ? 'Assinatura do Entregador Parceiro'
    : 'Assinatura do Cliente';

  const signatureLines: PdfLine[] = [
    {
      kind: 'text',
      text: '',
      size: preset.bodySize,
      lineHeight: preset.signatureTopGap,
      spacingAfter: 0,
    },
    ...buildWrappedLines(
      'Declaro que li, compreendi e concordo integralmente com todas as cláusulas acima, comprometendo-me a cumprir as regras do aplicativo BTMFood.',
      preset.bodySize,
      true,
      preset.lineHeightRatio,
      preset.declarationBottomGap
    ),
    {
      kind: 'rule',
      text: '',
      size: preset.bodySize,
      lineHeight: 2,
      spacingAfter: 4,
      ruleWidth: Math.min(320, CONTENT_WIDTH),
    },
    ...buildWrappedLines(
      signatureCaption,
      preset.captionSize,
      true,
      preset.lineHeightRatio,
      preset.signatureRuleGap
    ),
    ...buildWrappedLines(
      `Local e data: ____________________________, ${todayStr}`,
      preset.metaSize,
      false,
      preset.lineHeightRatio,
      0
    ),
  ];

  blocks.push({
    id: 'signature',
    role: 'signature',
    lines: signatureLines,
  });

  return blocks;
}

function paginateBlocks(blocks: PdfBlock[]): PdfBlock[][] {
  const pages: PdfBlock[][] = [];
  let currentPage: PdfBlock[] = [];
  let usedHeight = 0;

  const pushPage = () => {
    if (currentPage.length > 0) {
      pages.push(currentPage);
      currentPage = [];
      usedHeight = 0;
    }
  };

  for (const block of blocks) {
    const h = blockHeight(block);
    // Keep entire block together on a page when it fits in a fresh page
    if (currentPage.length > 0 && usedHeight + h > AVAILABLE_PAGE_HEIGHT) {
      pushPage();
    }

    if (h <= AVAILABLE_PAGE_HEIGHT) {
      currentPage.push(block);
      usedHeight += h;
    } else {
      // Extremely long single block (e.g. a giant single clause): split line-by-line safely
      let chunk: PdfLine[] = [];
      let chunkH = 0;
      for (const line of block.lines) {
        const lh = line.lineHeight + (line.spacingAfter ?? 0);
        if (usedHeight + chunkH + lh > AVAILABLE_PAGE_HEIGHT && (currentPage.length > 0 || chunk.length > 0)) {
          if (chunk.length > 0) {
            currentPage.push({ ...block, lines: chunk });
            chunk = [];
            chunkH = 0;
          }
          pushPage();
        }
        chunk.push(line);
        chunkH += lh;
      }
      if (chunk.length > 0) {
        currentPage.push({ ...block, lines: chunk });
        usedHeight += chunkH;
      }
    }
  }
  pushPage();

  // Anti-orphan balancing: if multi-page and the last page only holds the signature block
  // (or just 1 lonely clause), pull up to 2 clauses from the previous page so page 2 is balanced.
  if (pages.length >= 2) {
    const lastPage = pages[pages.length - 1];
    const prevPage = pages[pages.length - 2];
    const lastPageClauses = lastPage.filter((b) => b.role === 'clause').length;
    if (lastPageClauses < 2) {
      let lastH = lastPage.reduce((sum, b) => sum + blockHeight(b), 0);
      for (let moveCount = 0; moveCount < 2; moveCount += 1) {
        const prevClauses = prevPage.filter((b) => b.role === 'clause');
        if (prevClauses.length <= 2) break;
        const candidate = prevPage[prevPage.length - 1];
        if (!candidate || candidate.role !== 'clause') break;
        const candH = blockHeight(candidate);
        if (lastH + candH > AVAILABLE_PAGE_HEIGHT) break;
        prevPage.pop();
        lastPage.unshift(candidate);
        lastH += candH;
      }
    }
  }

  return pages;
}

function renderPagesToPdfBytes(pages: PdfBlock[][]): Uint8Array {
  const pagesContent: string[] = [];

  for (const pageBlocks of pages) {
    let stream = '';
    let y = A4_HEIGHT - PAGE_TOP_MARGIN;

    for (const block of pageBlocks) {
      for (const item of block.lines) {
        if (item.kind === 'rule') {
          const ruleY = y - 1;
          const endX = PAGE_MARGIN_X + (item.ruleWidth ?? CONTENT_WIDTH);
          stream += `0.6 w 0.65 0.65 0.65 RG ${PAGE_MARGIN_X.toFixed(2)} ${ruleY.toFixed(
            2
          )} m ${endX.toFixed(2)} ${ruleY.toFixed(2)} l S 0 0 0 RG\n`;
          y -= item.lineHeight + (item.spacingAfter ?? 0);
          continue;
        }
        const baselineY = y - item.size;
        if (item.text) {
          const fontKey = item.bold ? 'F2' : 'F1';
          const encoded = encodePdfWinAnsi(item.text);
          stream += `BT /${fontKey} ${item.size} Tf 1 0 0 1 ${PAGE_MARGIN_X.toFixed(
            2
          )} ${baselineY.toFixed(2)} Tm (${encoded}) Tj ET\n`;
        }
        y -= item.lineHeight + (item.spacingAfter ?? 0);
      }
    }

    pagesContent.push(stream);
  }

  if (pagesContent.length === 0) {
    pagesContent.push('');
  }

  // Build PDF objects:
  // 1: Catalog, 2: Pages, 3: Helvetica (WinAnsiEncoding), 4: Helvetica-Bold (WinAnsiEncoding)
  // For each page i: (5 + 2*i) = Page, (6 + 2*i) = Content stream
  const objects: string[] = [];
  const pageObjNums: number[] = [];

  for (let i = 0; i < pagesContent.length; i += 1) {
    pageObjNums.push(5 + i * 2);
  }

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjNums
      .map((n) => `${n} 0 R`)
      .join(' ')}] /Count ${pageObjNums.length} >>\nendobj\n`
  );
  objects.push(
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
  );
  objects.push(
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
  );

  for (let i = 0; i < pagesContent.length; i += 1) {
    const pageNum = 5 + i * 2;
    const contentNum = 6 + i * 2;
    const stream = pagesContent[i];
    const footerText = `BTMFood - Bora Tá na Mesa | Documento oficial de adesão | Página ${
      i + 1
    } de ${pagesContent.length}`;
    const footer = `BT /F1 8 Tf 0.4 0.4 0.4 rg 1 0 0 1 ${PAGE_MARGIN_X.toFixed(
      2
    )} ${FOOTER_Y.toFixed(2)} Tm (${encodePdfWinAnsi(footerText)}) Tj 0 0 0 rg ET\n`;
    const fullStream = stream + footer;
    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4_WIDTH} ${A4_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentNum} 0 obj\n<< /Length ${fullStream.length} >>\nstream\n${fullStream}endstream\nendobj\n`
    );
  }

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i += 1) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return bytes;
}

export function generateTermsPdf(params: TermsPdfParams): {
  bytes: Uint8Array;
  pageCount: number;
  bodyFontSize: number;
  fileName: string;
} {
  let chosenPages: PdfBlock[][] | null = null;
  let chosenBodySize = SINGLE_PAGE_PRESETS[0].bodySize;

  for (const preset of SINGLE_PAGE_PRESETS) {
    const blocks = buildDocumentBlocks(params, preset);
    const totalH = blocks.reduce((sum, b) => sum + blockHeight(b), 0);
    if (totalH <= AVAILABLE_PAGE_HEIGHT) {
      chosenPages = [blocks];
      chosenBodySize = preset.bodySize;
      break;
    }
  }

  if (!chosenPages) {
    const blocks = buildDocumentBlocks(params, MULTI_PAGE_FALLBACK_PRESET);
    chosenPages = paginateBlocks(blocks);
    chosenBodySize = MULTI_PAGE_FALLBACK_PRESET.bodySize;
  }

  const fileName =
    params.type === 'LOJA'
      ? 'Termo_Parceria_Loja_BTMFood.pdf'
      : params.type === 'ENTREGADOR'
      ? 'Termo_Entregador_BTMFood.pdf'
      : 'Termo_Cliente_BTMFood.pdf';

  return {
    bytes: renderPagesToPdfBytes(chosenPages),
    pageCount: chosenPages.length,
    bodyFontSize: chosenBodySize,
    fileName,
  };
}

export function downloadTermsPdf(params: TermsPdfParams): void {
  const { bytes, fileName } = generateTermsPdf(params);
  const pdfBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(pdfBuffer).set(bytes);
  const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function readValidatedUploadFile(
  file: File,
  options: {
    allowPdf: boolean;
    preserveTransparency?: boolean;
    maxImageDim?: number;
    maxPdfBytes?: number;
  }
): Promise<{ dataUrl: string; fileName: string }> {
  const mime = (file.type || '').toLowerCase();
  const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  if (mime === 'application/pdf') {
    if (!options.allowPdf) {
      throw new Error('Envie uma imagem JPG, PNG ou WEBP.');
    }
    const maxPdf = options.maxPdfBytes ?? 680_000;
    if (file.size > maxPdf) {
      throw new Error('O PDF deve ter no máximo 680 KB (ou envie uma foto legível do termo assinado).');
    }
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Não foi possível ler o arquivo PDF.'));
      reader.readAsDataURL(file);
    });
    if (!dataUrl.startsWith('data:application/pdf;base64,')) {
      throw new Error('Arquivo PDF inválido.');
    }
    return { dataUrl, fileName: file.name || 'documento.pdf' };
  }

  if (!allowedImageTypes.includes(mime)) {
    throw new Error(
      options.allowPdf
        ? 'Formato não aceito. Envie PDF, JPG, PNG ou WEBP.'
        : 'Formato não aceito. Envie uma imagem JPG, PNG ou WEBP.'
    );
  }

  if (file.size > 8_000_000) {
    throw new Error('A imagem deve ter no máximo 8 MB.');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
    reader.readAsDataURL(file);
  });

  const maxDim = options.maxImageDim ?? 960;
  const compressed = await new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      const outputMime =
        options.preserveTransparency && mime === 'image/png'
          ? 'image/png'
          : 'image/jpeg';
      const dataUrl =
        outputMime === 'image/png'
          ? canvas.toDataURL('image/png')
          : canvas.toDataURL('image/jpeg', 0.76);
      resolve(dataUrl);
    };
    img.onerror = () => reject(new Error('Imagem inválida ou corrompida.'));
    img.src = rawDataUrl;
  });

  return { dataUrl: compressed, fileName: file.name || 'imagem.jpg' };
}
