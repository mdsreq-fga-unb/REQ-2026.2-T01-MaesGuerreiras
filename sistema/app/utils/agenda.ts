export type FiltrosAgenda = {
  inicio?: string
  fim?: string
  tipo?: string
}

function dataValida(valor: unknown): valor is string {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return false
  }

  const data = new Date(`${valor}T00:00:00.000Z`)
  return !Number.isNaN(data.getTime())
    && data.toISOString().slice(0, 10) === valor
}

export function normalizarFiltrosAgenda(entrada: Record<string, unknown>): {
  filtros: FiltrosAgenda
  erro: string | null
} {
  const inicioBruto = entrada.inicio
  const fimBruto = entrada.fim
  const tipoBruto = entrada.tipo

  if (
    (inicioBruto !== undefined && typeof inicioBruto !== 'string')
    || (fimBruto !== undefined && typeof fimBruto !== 'string')
    || (tipoBruto !== undefined && typeof tipoBruto !== 'string')
  ) {
    return { filtros: {}, erro: 'Os filtros informados são inválidos.' }
  }

  const inicio = typeof inicioBruto === 'string' ? inicioBruto.trim() : ''
  const fim = typeof fimBruto === 'string' ? fimBruto.trim() : ''
  const tipo = typeof tipoBruto === 'string' ? tipoBruto.trim() : ''

  if (inicio && !dataValida(inicio)) {
    return { filtros: {}, erro: 'A data inicial é inválida.' }
  }

  if (fim && !dataValida(fim)) {
    return { filtros: {}, erro: 'A data final é inválida.' }
  }

  if (inicio && fim && inicio > fim) {
    return { filtros: {}, erro: 'A data inicial não pode ser posterior à data final.' }
  }

  return {
    filtros: {
      ...(inicio ? { inicio } : {}),
      ...(fim ? { fim } : {}),
      ...(tipo ? { tipo } : {}),
    },
    erro: null,
  }
}
