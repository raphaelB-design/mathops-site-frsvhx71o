import { WHATSAPP_URL } from '@/config/constants'

// Dados da vitrine "Nossas soluções" (/solucoes).
// Para incluir uma nova solução, adicione um item ao array `itens` do tema correspondente.
// Um card sem `href` aparece sem botão (ex.: "Em breve").

export const LUZ_ABERTA_URL = 'https://luzaberta.com.br'

export interface SolucaoCard {
  id: string
  nome?: string
  selo: string
  descricao: string
  marcadores?: string[]
  href?: string
  ctaLabel?: string
}

export interface SolucaoTema {
  id: string
  titulo: string
  itens: SolucaoCard[]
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
      },
    ],
  },
  {
    id: 'dados-e-decisao',
    titulo: 'Dados e decisão',
    itens: [
      {
        id: 'dados-em-breve-1',
        selo: 'Em breve',
        descricao: 'Nova solução em desenvolvimento',
      },
      {
        id: 'dados-em-breve-2',
        selo: 'Em breve',
        descricao: 'Nova solução em desenvolvimento',
      },
    ],
  },
  {
    id: 'gestao-e-operacoes',
    titulo: 'Gestão e operações',
    itens: [
      {
        id: 'gestao-em-breve-1',
        selo: 'Em breve',
        descricao: 'Nova solução em desenvolvimento',
      },
      {
        id: 'gestao-em-breve-2',
        selo: 'Em breve',
        descricao: 'Nova solução em desenvolvimento',
      },
    ],
  },
]
