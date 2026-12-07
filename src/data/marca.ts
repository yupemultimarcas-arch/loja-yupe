/**
 * Dados editáveis da YUPE STORE.
 * Troque os valores abaixo pelos dados oficiais da loja.
 */

export type Atendimento = {
  id: string
  numero: string
  mensagem: string
}

export const marca = {
  nome: 'YUPE STORE',
  cidade: 'Cajapió – Maranhão',

  /**
   * Caminho da logo oficial. Coloque o arquivo em `public/` e informe o caminho,
   * por exemplo: '/logo-yupe.png'. Enquanto estiver vazio, o site exibe a
   * marca tipográfica da loja.
   */
  logoUrl: '',

  /** Caminho do banner principal (arquivo em `public/`). Vazio = sem banner. */
  bannerUrl: '/banner-yupe.png',

  /** Número 01: DDD + número, com ou sem o código do país (55). */
  whatsapp01: '98 9238-1782',
  /** Número 02: DDD + número, com ou sem o código do país (55). */
  whatsapp02: '98 8504-7532',

  /** Instagram oficial da loja (usuário, sem o @). */
  instagram: 'lojayupe',

  /** Mensagem que já abre preenchida na conversa do WhatsApp. */
  mensagemPadrao: 'Olá, YUPE STORE! Vim pelo Instagram e quero ver as peças.',

} as const

export const atendimentos: Atendimento[] = [
  { id: '01', numero: marca.whatsapp01, mensagem: marca.mensagemPadrao },
  { id: '02', numero: marca.whatsapp02, mensagem: marca.mensagemPadrao },
]

/** Link do perfil do Instagram a partir do usuário. */
export function linkInstagram(usuario: string): string {
  return `https://www.instagram.com/${usuario.replace(/^@/, '').trim()}/`
}

/** Monta o link wa.me com o código do Brasil (55) e a mensagem inicial. */
export function linkWhatsApp(numero: string, mensagem?: string): string {
  const digitos = numero.replace(/\D/g, '')
  const base = digitos ? `https://wa.me/${comDdi(digitos)}` : 'https://wa.me/'
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}

function comDdi(digitos: string): string {
  return digitos.startsWith('55') && digitos.length >= 12 ? digitos : `55${digitos}`
}

/** Exibe o número de forma legível; mantém o espaço reservado enquanto não for preenchido. */
export function exibirNumero(numero: string): string {
  const d = numero.replace(/\D/g, '')
  if (d.length === 10 || d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`
  if (d.length >= 12) return `+${d.slice(0, 2)} (${d.slice(2, 4)}) ${d.slice(4, d.length - 4)}-${d.slice(-4)}`
  return numero
}
