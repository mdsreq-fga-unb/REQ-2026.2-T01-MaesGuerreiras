import { describe, expect, it } from 'vitest'
import {
  apagarDadosDoUsuario,
  chaveDeEnvioValida,
  ehChaveRepetida,
  falhaDeConexao,
  gravarRascunho,
  guardarEnvio,
  lerFila,
  lerRascunho,
  novaChaveDeEnvio,
  reenviarFila,
  type EnvioPendente,
} from '../app/utils/envio'

function memoria(): Storage {
  const dados = new Map<string, string>()
  return {
    get length() {
      return dados.size
    },
    key: (i: number) => [...dados.keys()][i] ?? null,
    getItem: (chave: string) => dados.get(chave) ?? null,
    setItem: (chave: string, valor: string) => {
      dados.set(chave, valor)
    },
    removeItem: (chave: string) => {
      dados.delete(chave)
    },
    clear: () => dados.clear(),
  }
}

function envio(chave: string, tipo: EnvioPendente['tipo'] = 'familia'): EnvioPendente {
  return { chave, tipo, url: `/api/${tipo}`, corpo: { chaveEnvio: chave }, rotulo: chave, criadoEm: '2026-11-28T10:00:00Z' }
}

const semResposta = Object.assign(new Error('fetch failed'), { name: 'FetchError' })
const recusa = Object.assign(new Error('recusado'), { name: 'FetchError', statusCode: 400, data: { statusMessage: 'Chamada de outro dia.' } })

describe('RNF16 fila de envio no aparelho', () => {
  it('guarda o envio e não duplica a mesma chave', () => {
    const local = memoria()
    guardarEnvio(local, 'u1', envio('a'))
    guardarEnvio(local, 'u1', envio('a'))
    guardarEnvio(local, 'u1', envio('b'))
    expect(lerFila(local, 'u1').map(e => e.chave)).toEqual(['a', 'b'])
  })

  it('separa a fila por usuário', () => {
    const local = memoria()
    guardarEnvio(local, 'u1', envio('a'))
    expect(lerFila(local, 'u2')).toEqual([])
  })

  it('reenvia na ordem e esvazia a fila quando a conexão volta', async () => {
    const local = memoria()
    guardarEnvio(local, 'u1', envio('a'))
    guardarEnvio(local, 'u1', envio('b', 'frequencias'))
    const enviados: string[] = []
    const resultado = await reenviarFila(local, 'u1', async (e) => {
      enviados.push(e.chave)
    })
    expect(enviados).toEqual(['a', 'b'])
    expect(resultado).toEqual({ enviados: 2, recusados: 0, semConexao: false })
    expect(lerFila(local, 'u1')).toEqual([])
  })

  it('para na falha de conexão e mantém o que não foi enviado, sem perder nada', async () => {
    const local = memoria()
    guardarEnvio(local, 'u1', envio('a'))
    guardarEnvio(local, 'u1', envio('b'))
    let chamadas = 0
    const resultado = await reenviarFila(local, 'u1', async () => {
      chamadas++
      if (chamadas === 2) throw semResposta
    })
    expect(resultado).toEqual({ enviados: 1, recusados: 0, semConexao: true })
    expect(lerFila(local, 'u1').map(e => e.chave)).toEqual(['b'])
  })

  it('guarda a recusa do servidor com o motivo e segue para os próximos', async () => {
    const local = memoria()
    guardarEnvio(local, 'u1', envio('a'))
    guardarEnvio(local, 'u1', envio('b'))
    const resultado = await reenviarFila(local, 'u1', async (e) => {
      if (e.chave === 'a') throw recusa
    })
    expect(resultado).toEqual({ enviados: 1, recusados: 1, semConexao: false })
    expect(lerFila(local, 'u1')).toEqual([{ ...envio('a'), recusa: 'Chamada de outro dia.' }])
  })

  it('não reenvia um envio já recusado', async () => {
    const local = memoria()
    guardarEnvio(local, 'u1', { ...envio('a'), recusa: 'Chamada de outro dia.' })
    let chamadas = 0
    await reenviarFila(local, 'u1', async () => {
      chamadas++
    })
    expect(chamadas).toBe(0)
  })

  it('ignora uma fila corrompida no aparelho', () => {
    const local = memoria()
    local.setItem('mg:envios:u1', '{não é json')
    expect(lerFila(local, 'u1')).toEqual([])
  })
})

describe('RNF16 o que conta como falha de conexão', () => {
  it('sem resposta, ou servidor indisponível, guarda para reenviar', () => {
    expect(falhaDeConexao(semResposta)).toBe(true)
    expect(falhaDeConexao({ name: 'FetchError', statusCode: 503 })).toBe(true)
    expect(falhaDeConexao(new Error('qualquer'), true)).toBe(true)
  })

  it('resposta do servidor com erro de validação ou permissão não é guardada', () => {
    expect(falhaDeConexao(recusa)).toBe(false)
    expect(falhaDeConexao({ name: 'FetchError', statusCode: 403 })).toBe(false)
    expect(falhaDeConexao({ name: 'FetchError', statusCode: 500 })).toBe(false)
    expect(falhaDeConexao(new TypeError('erro de código'))).toBe(false)
  })
})

describe('RNF16 chave de envio contra duplicação', () => {
  it('gera chaves diferentes e aceita só UUID no servidor', () => {
    const chave = novaChaveDeEnvio()
    expect(chave).not.toBe(novaChaveDeEnvio())
    expect(chaveDeEnvioValida(chave)).toBe(chave)
    expect(chaveDeEnvioValida(` ${chave.toUpperCase()} `)).toBe(chave)
    expect(chaveDeEnvioValida('abc')).toBeNull()
    expect(chaveDeEnvioValida(undefined)).toBeNull()
  })

  it('reconhece a chave repetida no banco e só ela', () => {
    expect(ehChaveRepetida({ code: '23505', message: 'duplicate key value violates unique constraint "familias_chave_envio_key"' })).toBe(true)
    expect(ehChaveRepetida({ code: '23505', message: 'duplicate key value violates unique constraint "familias_pkey"' })).toBe(false)
    expect(ehChaveRepetida({ code: '42501', message: 'chave_envio' })).toBe(false)
    expect(ehChaveRepetida(null)).toBe(false)
  })
})

describe('RNF16 rascunho e limpeza ao sair', () => {
  it('guarda e recupera o rascunho do formulário', () => {
    const local = memoria()
    gravarRascunho(local, 'u1', 'familia', { nomeResponsavel: 'Maria José' })
    expect(lerRascunho(local, 'u1', 'familia')).toEqual({ nomeResponsavel: 'Maria José' })
    expect(lerRascunho(local, 'u2', 'familia')).toBeNull()
  })

  it('ao sair apaga a fila e os rascunhos do usuário, sem tocar nos de outra pessoa', () => {
    const local = memoria()
    guardarEnvio(local, 'u1', envio('a'))
    gravarRascunho(local, 'u1', 'familia', { nome: 'x' })
    gravarRascunho(local, 'u1', 'chamada:c1', { p1: true })
    guardarEnvio(local, 'u2', envio('b'))
    local.setItem('outra-coisa', '1')
    apagarDadosDoUsuario(local, 'u1')
    expect(lerFila(local, 'u1')).toEqual([])
    expect(lerRascunho(local, 'u1', 'familia')).toBeNull()
    expect(lerRascunho(local, 'u1', 'chamada:c1')).toBeNull()
    expect(lerFila(local, 'u2').map(e => e.chave)).toEqual(['b'])
    expect(local.getItem('outra-coisa')).toBe('1')
  })
})
