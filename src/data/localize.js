export default function localize(value, lang) {
  if (value && typeof value === 'object') return value[lang] ?? value.pt
  return value
}
