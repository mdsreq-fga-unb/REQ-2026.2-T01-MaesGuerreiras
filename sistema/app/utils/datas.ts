export function dataHojeBrasilia(dataAtual: Date = new Date()): string {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(dataAtual)

  const ano = partes.find(p => p.type === 'year')?.value
  const mes = partes.find(p => p.type === 'month')?.value
  const dia = partes.find(p => p.type === 'day')?.value

  return `${ano}-${mes}-${dia}`
}
