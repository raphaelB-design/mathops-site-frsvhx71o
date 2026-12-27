import { WHATSAPP_URL } from '@/config/constants'

// Dados da vitrine "Nossas soluções" (/solucoes).
// Para incluir uma nova solução, adicione um item ao array `itens` do tema correspondente.
// Um tema com `emDesenvolvimento: true` e `itens` vazio mostra a linha "Novas soluções em desenvolvimento".
// `identidade: 'luz-aberta'` aplica a identidade visual da Luz Aberta ao card.

export const LUZ_ABERTA_URL = 'https://luzaberta.com.br'

export interface SolucaoCard {
  id: string
  nome?: string
  selo: string
  descricao: string
  marcadores?: string[]
  href?: string
  ctaLabel?: string
  identidade?: 'luz-aberta'
}

export interface SolucaoTema {
  id: string
  titulo: string
  itens: SolucaoCard[]
  emDesenvolvimento?: boolean
}

export interface SolucaoDestaque {
  id: string
  selo: string
  nome: string
  linha: string
  descricao: string
  ctaPrincipal: { label: string; href: string; externo: boolean }
  ctaSecundario: { label: string; href: string; externo: boolean }
}

export const solucaoDestaque: SolucaoDestaque = {
  id: 'luz-aberta',
  selo: 'Em lançamento',
  nome: 'Luz Aberta',
  linha: 'Plataforma de contratação e acompanhamento de energia para empresas.',
  descricao:
    'A Luz Aberta compara fornecedores do mercado livre e da energia solar por assinatura, cuida da contratação com fornecedores parceiros e acompanha a conta da empresa. Sem custo para a empresa.',
  ctaPrincipal: {
    label: 'Conhecer a Luz Aberta',
    href: LUZ_ABERTA_URL,
    externo: true,
  },
  ctaSecundario: {
    label: 'Falar com a MathOps',
    href: WHATSAPP_URL,
    externo: true,
  },
}

export const solucoesTemas: SolucaoTema[] = [
  {
    id: 'energia',
    titulo: 'Energia',
    itens: [
      {
        id: 'luz-aberta',
        nome: 'Luz Aberta',
        selo: 'Em lançamento',
        descricao: 'Contratação e acompanhamento de energia para empresas.',
        marcadores: [
          'Mercado livre para média e alta tensão',
          'Energia solar por assinatura',
          'Fila para a abertura de 2027',
        ],
        href: LUZ_ABERTA_URL,
        ctaLabel: 'Ver solução',
        identidade: 'luz-aberta',
      },
    ],
  },
  {
    id: 'dados-e-decisao',
    titulo: 'Dados e decisão',
    itens: [],
    emDesenvolvimento: true,
  },
  {
    id: 'gestao-e-operacoes',
    titulo: 'Gestão e operações',
    itens: [],
    emDesenvolvimento: true,
  },
]
