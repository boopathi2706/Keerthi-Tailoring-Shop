import { naturalCompare } from '../utils/imageLoader';

export interface DesignVariant {
  id: string;
  label: string;
  src: string;
}

export interface BlouseDesign {
  id: string;
  index: number;
  title: string;
  code: string;
  coverSrc: string;
  variants: DesignVariant[];
}

const rawDesignModules = import.meta.glob<string>('/design/*.png', {
  eager: true,
  import: 'default',
});

interface ParsedFile {
  groupKey: string;
  displayCode: string;
  title: string;
  variantNum: string;
  src: string;
}

function parseDesignFile(filePath: string): ParsedFile {
  const fileName = filePath.split('/').pop() ?? 'Design.png';
  const baseName = fileName.replace(/\.[^/.]+$/, '');

  // Match codes like "DE001-1 (1)" or "DE003 (2)"
  const codeMatch = baseName.match(/^(DE\d+(?:-\d+)?)\s*(?:\((\d+)\))?$/i);
  if (codeMatch) {
    const code = codeMatch[1].toUpperCase();
    const num = codeMatch[2] ? codeMatch[2].padStart(2, '0') : '01';
    return {
      groupKey: code,
      displayCode: code,
      title: `Design ${code}`,
      variantNum: num,
      src: rawDesignModules[filePath],
    };
  }

  // Match Gemini_Generated_Image_<hash> or Gemini_Generated_Image_<hash> (1)
  const geminiMatch = baseName.match(/^(Gemini_Generated_Image_[a-z0-9]+)\s*(?:\((\d+)\))?$/i);
  if (geminiMatch) {
    const hash = geminiMatch[1];
    const num = geminiMatch[2] ? geminiMatch[2].padStart(2, '0') : '01';
    return {
      groupKey: hash,
      displayCode: hash,
      title: 'Signature Design',
      variantNum: num,
      src: rawDesignModules[filePath],
    };
  }

  return {
    groupKey: baseName,
    displayCode: baseName,
    title: baseName,
    variantNum: '01',
    src: rawDesignModules[filePath],
  };
}

function buildGroupedDesigns(): BlouseDesign[] {
  const sortedPaths = Object.keys(rawDesignModules).sort(naturalCompare);
  const groupMap = new Map<string, ParsedFile[]>();

  for (const path of sortedPaths) {
    const parsed = parseDesignFile(path);
    const existing = groupMap.get(parsed.groupKey);
    if (existing) {
      existing.push(parsed);
    } else {
      groupMap.set(parsed.groupKey, [parsed]);
    }
  }

  let signatureCounter = 1;
  const groups: BlouseDesign[] = [];
  let index = 1;

  for (const [groupKey, items] of groupMap.entries()) {
    const isGemini = groupKey.startsWith('Gemini_Generated_Image_');
    const code = isGemini
      ? `SIG-${String(signatureCounter++).padStart(2, '0')}`
      : items[0].displayCode;
    const title = isGemini ? `Signature ${code}` : `Design ${code}`;

    const variants: DesignVariant[] = items.map((item, vIdx) => ({
      id: `${groupKey}-${vIdx + 1}`,
      label: `${code} ${String(vIdx + 1).padStart(2, '0')}`,
      src: item.src,
    }));

    groups.push({
      id: `group-${index}`,
      index,
      title,
      code,
      coverSrc: variants[0].src,
      variants,
    });
    index += 1;
  }

  return groups;
}

export const ALL_DESIGNS: BlouseDesign[] = buildGroupedDesigns();

// Select 6 featured unique designs across the collection
export const FEATURED_DESIGNS: BlouseDesign[] = ALL_DESIGNS.slice(0, 6);

// Curated hero & brand story visuals
export const HERO_DESIGN =
  ALL_DESIGNS.find((d) => d.code.startsWith('SIG-')) ?? ALL_DESIGNS[0];
export const STORY_DESIGN_PRIMARY = ALL_DESIGNS[0];
export const STORY_DESIGN_SECONDARY = ALL_DESIGNS[2] ?? ALL_DESIGNS[1] ?? ALL_DESIGNS[0];
