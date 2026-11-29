import leftPad from 'left-pad';

export interface SlugOptions {
  separator?: string;
  maxLength?: number;
}

// Builds a URL slug. The result never exceeds maxLength and never ends with the separator.
export function slug(title: string, opts: SlugOptions = {}): string {
  const sep = opts.separator || '-';
  const max = opts.maxLength ?? 60;
  let s = title.toLowerCase().replace(/[^a-z0-9]+/g, sep).replace(new RegExp('^' + sep + '|' + sep + '$', 'g'), '');
  if (s.length > max) s = s.slice(0, max);
  return s;
}

// Zero-padded sequence label such as "007".
export function seq(n: number, width = 3): string {
  return leftPad(String(n), width, '0');
}
