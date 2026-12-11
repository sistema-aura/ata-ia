// ─── Helpers: Fraction parsing ──────────────────────────────────────────────
// Formatos suportados:
//   "0-C - R/C C"        → code "0-C", desc "R/C C"    (separador " - " com espaços)
//   "C-41 R/C Dto Tardoz" → code "C",   desc "41 R/C Dto Tardoz" (primeiro "-" sem espaços)
//   "A"                   → code "A",   desc "A"

export function splitFracao(fracao: string): { code: string; desc: string } {
  if (!fracao) return { code: "", desc: "" };
  const spaced = fracao.indexOf(" - ");
  if (spaced !== -1) {
    return { code: fracao.substring(0, spaced).trim(), desc: fracao.substring(spaced + 3).trim() };
  }
  const enDash = fracao.indexOf(" – ");
  if (enDash !== -1) {
    return { code: fracao.substring(0, enDash).trim(), desc: fracao.substring(enDash + 3).trim() };
  }
  const dash = fracao.indexOf("-");
  if (dash !== -1) {
    return { code: fracao.substring(0, dash).trim(), desc: fracao.substring(dash + 1).trim() };
  }
  return { code: fracao.trim(), desc: fracao.trim() };
}

// Normaliza a descrição de uma fração para comparar ("R/C Dto." ≈ "r/ch dto")
function normDesc(s: string): string {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/r\/ch|r\/c|res[- ]?do[- ]?chao/g, "rc")
    .replace(/direito|dto|dt/g, "dto")
    .replace(/esquerdo|esq/g, "esq")
    .replace(/[^a-z0-9]/g, "");
}

// Uma descrição de andar/lado (não uma letra de fração)
function looksLikeDescricao(s: string): boolean {
  return /r\/c|r\/ch|º|ª|\b(dto|esq|frente|tardoz|cave|loja|sub|andar)\b/i.test(s || "");
}

export type LetraLookup = Map<string, string>;

export function buildLetraLookup(dividasData: any): LetraLookup {
  const m: LetraLookup = new Map();
  for (const d of dividasData?.dividas || []) {
    if (d?.fracao && d?.descricao && !looksLikeDescricao(d.fracao)) {
      m.set(normDesc(d.descricao), String(d.fracao).trim());
    }
  }
  return m;
}

// Devolve { code: letra da fração, desc: andar/lado }
export function resolveFracao(c: any, lookup?: LetraLookup): { code: string; desc: string } {
  const letra = String(c?.fracao || "").trim();
  const descricao = String(c?.descricao || "").trim();
  if (descricao) {
    if (letra && !looksLikeDescricao(letra) && normDesc(letra) !== normDesc(descricao)) {
      return { code: letra, desc: descricao };
    }
    return { code: lookup?.get(normDesc(descricao)) || "____", desc: descricao };
  }
  const { code, desc } = splitFracao(letra);
  if (code === desc && looksLikeDescricao(desc)) {
    // Só temos o andar/lado: a letra vem do mapa de dívidas, ou fica por preencher
    return { code: lookup?.get(normDesc(desc)) || "____", desc };
  }
  return { code, desc };
}

