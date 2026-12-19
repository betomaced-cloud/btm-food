import {
  BTMFOOD_TERMO_ENTREGADOR,
  BTMFOOD_TERMO_LOJA,
  resolveTermsClauses,
} from '../types/btm.ts';

function encodePdfWinAnsi(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code === 0x5c) {
      out += '\\\\';
    } else if (code === 0x28) {
      out += '\\(';
    } else if (code === 0x29) {
      out += '\\)';
    } else if (code >= 0x20 && code <= 0x7e) {
      out += text[i];
    } else if (code >= 0xa0 && code <= 0xff) {
      out += `\\${code.toString(8).padStart(3, '0')}`;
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

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  spacingAfter?: number;
}

function buildMultiPagePdfBytes(lines: PdfLine[]): Uint8Array {
  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const marginX = 48;
  const topY = pageHeight - 54;
  const bottomY = 56;

  const pagesContent: string[] = [];
  let currentStream = '';
  let y = topY;

  const flushPage = () => {
    pagesContent.push(currentStream);
    currentStream = '';
    y = topY;
  };

  for (const item of lines) {
    const lineHeight = item.size * 1.42;
    if (y - lineHeight < bottomY) {
      flushPage();
    }
    const fontKey = item.bold ? 'F2' : 'F1';
    const encoded = encodePdfWinAnsi(item.text);
    currentStream += `BT /${fontKey} ${item.size} Tf 1 0 0 1 ${marginX} ${y.toFixed(
      2
    )} Tm (${encoded}) Tj ET\n`;
    y -= lineHeight + (item.spacingAfter ?? 0);
  }
  if (currentStream || pagesContent.length === 0) {
    pagesContent.push(currentStream);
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
    const footer = `BT /F1 8 Tf 1 0 0 1 ${marginX} 28 Tm (${encodePdfWinAnsi(
      `BTMFood - Bora Tá na Mesa | Documento oficial de adesão | Página ${
        i + 1
      } de ${pagesContent.length}`
    )}) Tj ET\n`;
    const fullStream = stream + footer;
    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`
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

export function downloadTermsPdf(params: {
  type: 'LOJA' | 'ENTREGADOR';
  nome?: string;
  proprietarioNome?: string;
  documento?: string;
  email?: string;
  telefone?: string;
  tipoVeiculo?: string;
  customTermsText?: string;
}): void {
  const isLoja = params.type === 'LOJA';
  const clauses = resolveTermsClauses(
    params.customTermsText,
    isLoja ? BTMFOOD_TERMO_LOJA : BTMFOOD_TERMO_ENTREGADOR
  );
  const todayStr = new Date().toLocaleDateString('pt-BR');

  const lines: PdfLine[] = [
    {
      text: isLoja
        ? 'BTMFOOD - TERMO DE PARCERIA E ADESÃO DA LOJA'
        : 'BTMFOOD - TERMO DE ADESÃO DO ENTREGADOR PARCEIRO',
      size: 14,
      bold: true,
      spacingAfter: 6,
    },
    {
      text: `Data de emissão: ${todayStr}`,
      size: 10,
      spacingAfter: 8,
    },
    {
      text: isLoja
        ? `Loja: ${params.nome?.trim() || '________________________________________'}`
        : `Entregador: ${params.nome?.trim() || '________________________________________'}`,
      size: 10,
      bold: true,
      spacingAfter: 2,
    },
  ];

  if (isLoja) {
    lines.push({
      text: `Proprietário / Representante: ${
        params.proprietarioNome?.trim() || '__________________________________'
      }`,
      size: 10,
      spacingAfter: 2,
    });
  } else if (params.tipoVeiculo) {
    lines.push({
      text: `Meio de entrega: ${params.tipoVeiculo}`,
      size: 10,
      spacingAfter: 2,
    });
  }

  lines.push(
    {
      text: `${isLoja ? 'CPF / CNPJ' : 'CPF'}: ${
        params.documento?.trim() || '__________________________'
      }   |   Telefone: ${params.telefone?.trim() || '_____________________'}`,
      size: 10,
      spacingAfter: 2,
    },
    {
      text: `E-mail: ${params.email?.trim() || '________________________________________'}`,
      size: 10,
      spacingAfter: 12,
    },
    {
      text: 'CLÁUSULAS E COMPROMISSOS:',
      size: 11,
      bold: true,
      spacingAfter: 6,
    }
  );

  clauses.forEach((clause, idx) => {
    const wrapped = wrapLine(`${idx + 1}. ${clause}`, 86);
    wrapped.forEach((line, lineIdx) => {
      lines.push({
        text: line,
        size: 10,
        spacingAfter: lineIdx === wrapped.length - 1 ? 5 : 0,
      });
    });
  });

  lines.push(
    { text: '', size: 10, spacingAfter: 14 },
    {
      text: 'Declaro que li, compreendi e concordo integralmente com todas as cláusulas acima, comprometendo-me a cumprir as regras do aplicativo BTMFood.',
      size: 10,
      bold: true,
      spacingAfter: 24,
    },
    {
      text: '____________________________________________________________',
      size: 10,
      spacingAfter: 4,
    },
    {
      text: isLoja
        ? 'Assinatura do Proprietário ou Representante Legal (igual ao RG/Identidade)'
        : 'Assinatura do Entregador Parceiro',
      size: 9,
      bold: true,
      spacingAfter: 12,
    },
    {
      text: `Local e data: ____________________________, ${todayStr}`,
      size: 10,
      spacingAfter: 4,
    }
  );

  const bytes = buildMultiPagePdfBytes(lines);
  const pdfBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(pdfBuffer).set(bytes);
  const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = isLoja
    ? 'Termo_Parceria_Loja_BTMFood.pdf'
    : 'Termo_Entregador_BTMFood.pdf';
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
