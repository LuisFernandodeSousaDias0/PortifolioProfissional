// Recebe um texto simples ou um objeto { pt, en } e devolve o texto no idioma atual.
export default function localize(value, lang) {
  if (value && typeof value === 'object') return value[lang] ?? value.pt
  return value
}
