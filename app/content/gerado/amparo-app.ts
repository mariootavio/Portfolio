// Gerado por scripts/telas-app.mjs (npm run telas) a partir de
// assets/projetos/amparo-app/amparo-telas/manifest.json. Não editar à mão.

export type IdTelaAmparo = 'entrada-01' | 'entrada-07' | 'inicio-07' | 'sos-01' | 'sos-02' | 'rede-01' | 'entrada-02' | 'entrada-03' | 'entrada-04' | 'entrada-05' | 'entrada-06' | 'entrada-08' | 'entrada-09' | 'entrada-10' | 'entrada-11' | 'entrada-12' | 'entrada-13' | 'entrada-14' | 'entrada-15' | 'entrada-16' | 'inicio-01' | 'inicio-02' | 'inicio-03' | 'inicio-04' | 'inicio-05' | 'inicio-06' | 'sos-03' | 'sos-04' | 'ocorrencias-01' | 'ocorrencias-02' | 'ocorrencias-03' | 'ocorrencias-04' | 'ocorrencias-05' | 'ocorrencias-06' | 'ocorrencias-07' | 'ocorrencias-08' | 'ocorrencias-09' | 'rede-02' | 'rede-03' | 'mais-02' | 'mais-03' | 'mais-04' | 'mais-05' | 'mais-07' | 'mais-08'
export type IdFluxoAmparo = 'entrada' | 'inicio' | 'sos' | 'ocorrencias' | 'rede' | 'mais'

/** Imagem gerada: `arquivo` + `-450.webp` / `-900.webp` em `/images/projetos/amparo-app/`. */
export type TelaAmparo = {
  id: IdTelaAmparo
  arquivo: string
  largura: number
  altura: number
  titulo: string
  legenda: string
  inteira?: { arquivo: string; largura: number; altura: number }
}
export type EtapaAmparo = TelaAmparo & { fluxo: string; texto: string }
export type FluxoAmparo = { id: IdFluxoAmparo; nome: string; descricao: string; telas: TelaAmparo[] }
export type VideoAmparo = { webm: string; mp4: string; poster: string; largura: number; altura: number }

export const TAMANHOS_TELA = [
  450,
  900
] as const

export const amparoApp: {
  telaBase: { largura: number; altura: number }
  jornada: EtapaAmparo[]
  fluxos: FluxoAmparo[]
  capa: IdTelaAmparo[]
  video?: VideoAmparo
} = {
  "telaBase": {
    "largura": 393,
    "altura": 852
  },
  "jornada": [
    {
      "id": "entrada-01",
      "arquivo": "telas/entrada-01",
      "largura": 900,
      "altura": 1951,
      "fluxo": "Primeiros passos",
      "titulo": "Abrir o app",
      "legenda": "Abrir o app",
      "texto": "Ela é recebida com a mensagem de que não está sozinha."
    },
    {
      "id": "entrada-07",
      "arquivo": "telas/entrada-07",
      "largura": 900,
      "altura": 1951,
      "inteira": {
        "arquivo": "telas/entrada-07-inteira-900",
        "largura": 900,
        "altura": 2020
      },
      "fluxo": "Primeiros passos",
      "titulo": "Cadastro",
      "legenda": "Cadastro",
      "texto": "Em poucas etapas, ela cria a conta e indica pessoas de confiança."
    },
    {
      "id": "inicio-07",
      "arquivo": "telas/inicio-07",
      "largura": 900,
      "altura": 1951,
      "inteira": {
        "arquivo": "telas/inicio-07-inteira-900",
        "largura": 900,
        "altura": 2476
      },
      "fluxo": "Início e guia",
      "titulo": "Início",
      "legenda": "Início",
      "texto": "O botão SOS fica no centro da tela, sempre à mão."
    },
    {
      "id": "sos-01",
      "arquivo": "telas/sos-01",
      "largura": 900,
      "altura": 1951,
      "fluxo": "Pedido de ajuda",
      "titulo": "SOS",
      "legenda": "SOS",
      "texto": "Basta segurar o botão por 2 segundos para pedir ajuda."
    },
    {
      "id": "sos-02",
      "arquivo": "telas/sos-02",
      "largura": 900,
      "altura": 1951,
      "fluxo": "Pedido de ajuda",
      "titulo": "Alerta enviado",
      "legenda": "Alerta enviado",
      "texto": "As guardiãs são avisadas com o ponto onde ela estava, e ela vê quem confirmou."
    },
    {
      "id": "rede-01",
      "arquivo": "telas/rede-01",
      "largura": 900,
      "altura": 1951,
      "inteira": {
        "arquivo": "telas/rede-01-inteira-900",
        "largura": 900,
        "altura": 2251
      },
      "fluxo": "Rede de apoio",
      "titulo": "Rede de apoio",
      "legenda": "Rede de apoio",
      "texto": "Ela acompanha quem faz parte da sua rede e quem já aceitou o convite."
    }
  ],
  "fluxos": [
    {
      "id": "entrada",
      "nome": "Primeiros passos",
      "descricao": "Boas-vindas, login, cadastro em etapas e recuperação de senha.",
      "telas": [
        {
          "id": "entrada-01",
          "arquivo": "telas/entrada-01",
          "largura": 900,
          "altura": 1951,
          "titulo": "Boas-vindas (1 de 4)",
          "legenda": "Primeira tela do app, com fotos que passam sozinhas e os botões para criar conta ou entrar."
        },
        {
          "id": "entrada-02",
          "arquivo": "telas/entrada-02",
          "largura": 900,
          "altura": 1951,
          "titulo": "Boas-vindas (2 de 4)",
          "legenda": "Primeira tela do app, com fotos que passam sozinhas e os botões para criar conta ou entrar."
        },
        {
          "id": "entrada-03",
          "arquivo": "telas/entrada-03",
          "largura": 900,
          "altura": 1951,
          "titulo": "Boas-vindas (3 de 4)",
          "legenda": "Primeira tela do app, com fotos que passam sozinhas e os botões para criar conta ou entrar."
        },
        {
          "id": "entrada-04",
          "arquivo": "telas/entrada-04",
          "largura": 900,
          "altura": 1951,
          "titulo": "Boas-vindas (4 de 4)",
          "legenda": "Primeira tela do app, com fotos que passam sozinhas e os botões para criar conta ou entrar."
        },
        {
          "id": "entrada-05",
          "arquivo": "telas/entrada-05",
          "largura": 900,
          "altura": 1951,
          "titulo": "Entrar",
          "legenda": "Login com e-mail e senha ou com a conta Google."
        },
        {
          "id": "entrada-06",
          "arquivo": "telas/entrada-06",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/entrada-06-inteira-900",
            "largura": 900,
            "altura": 2020
          },
          "titulo": "Cadastro: seus dados",
          "legenda": "Primeira etapa do cadastro, com a opção de cadastrar com o Google."
        },
        {
          "id": "entrada-07",
          "arquivo": "telas/entrada-07",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/entrada-07-inteira-900",
            "largura": 900,
            "altura": 2020
          },
          "titulo": "Cadastro: dados preenchidos",
          "legenda": "A primeira etapa preenchida, pronta para continuar."
        },
        {
          "id": "entrada-08",
          "arquivo": "telas/entrada-08",
          "largura": 900,
          "altura": 1951,
          "titulo": "Cadastro: CPF",
          "legenda": "O CPF é conferido na hora."
        },
        {
          "id": "entrada-09",
          "arquivo": "telas/entrada-09",
          "largura": 900,
          "altura": 1951,
          "titulo": "Cadastro: e-mail",
          "legenda": "O e-mail que ela vai usar para entrar."
        },
        {
          "id": "entrada-10",
          "arquivo": "telas/entrada-10",
          "largura": 900,
          "altura": 1951,
          "titulo": "Cadastro: senha",
          "legenda": "A senha começa escondida e as regras aparecem logo abaixo."
        },
        {
          "id": "entrada-11",
          "arquivo": "telas/entrada-11",
          "largura": 900,
          "altura": 1951,
          "titulo": "Cadastro: localização",
          "legenda": "Explica que a localização só é usada quando ela aciona o SOS."
        },
        {
          "id": "entrada-12",
          "arquivo": "telas/entrada-12",
          "largura": 900,
          "altura": 1951,
          "titulo": "Cadastro: câmera e microfone",
          "legenda": "Permissão para registrar provas direto no app."
        },
        {
          "id": "entrada-13",
          "arquivo": "telas/entrada-13",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/entrada-13-inteira-900",
            "largura": 900,
            "altura": 2047
          },
          "titulo": "Cadastro: guardiãs",
          "legenda": "Última etapa: as pessoas de confiança que serão avisadas."
        },
        {
          "id": "entrada-14",
          "arquivo": "telas/entrada-14",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/entrada-14-inteira-900",
            "largura": 900,
            "altura": 2047
          },
          "titulo": "Cadastro: guardiã adicionada",
          "legenda": "O e-mail é obrigatório e o telefone é opcional."
        },
        {
          "id": "entrada-15",
          "arquivo": "telas/entrada-15",
          "largura": 900,
          "altura": 1951,
          "titulo": "Recuperar senha",
          "legenda": "Pedido do código para criar uma senha nova."
        },
        {
          "id": "entrada-16",
          "arquivo": "telas/entrada-16",
          "largura": 900,
          "altura": 1951,
          "titulo": "Recuperar senha: novo código",
          "legenda": "Ela digita o código recebido e cria a senha nova."
        }
      ]
    },
    {
      "id": "inicio",
      "nome": "Início e guia",
      "descricao": "A tela inicial com o botão SOS em destaque e o guia que apresenta o app na primeira entrada.",
      "telas": [
        {
          "id": "inicio-01",
          "arquivo": "telas/inicio-01",
          "largura": 900,
          "altura": 1951,
          "titulo": "Guia: Bem-vinda ao Amparo",
          "legenda": "O guia \"Como usar\" abre sozinho na primeira entrada."
        },
        {
          "id": "inicio-02",
          "arquivo": "telas/inicio-02",
          "largura": 900,
          "altura": 1951,
          "titulo": "Guia: Botão SOS",
          "legenda": "Mostra o botão SOS: segurar 2 segundos ou tocar 3 vezes."
        },
        {
          "id": "inicio-03",
          "arquivo": "telas/inicio-03",
          "largura": 900,
          "altura": 1951,
          "titulo": "Guia: Menu de navegação",
          "legenda": "Apresenta as abas do menu inferior."
        },
        {
          "id": "inicio-04",
          "arquivo": "telas/inicio-04",
          "largura": 900,
          "altura": 1951,
          "titulo": "Guia: Conta e configurações",
          "legenda": "Onde ficam a conta e as configurações."
        },
        {
          "id": "inicio-05",
          "arquivo": "telas/inicio-05",
          "largura": 900,
          "altura": 1951,
          "titulo": "Guia: Precisa rever?",
          "legenda": "Como abrir o guia de novo quando quiser."
        },
        {
          "id": "inicio-06",
          "arquivo": "telas/inicio-06",
          "largura": 900,
          "altura": 1951,
          "titulo": "Guia: Tudo pronto",
          "legenda": "Fim do guia, com o lembrete de ligar 190 em risco imediato."
        },
        {
          "id": "inicio-07",
          "arquivo": "telas/inicio-07",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/inicio-07-inteira-900",
            "largura": 900,
            "altura": 2476
          },
          "titulo": "Início",
          "legenda": "Tela inicial com o botão SOS grande no centro, a leitura de risco e as ações rápidas."
        }
      ]
    },
    {
      "id": "sos",
      "nome": "Pedido de ajuda",
      "descricao": "Do toque no SOS ao alerta enviado às guardiãs, com o ponto no mapa e o cancelamento.",
      "telas": [
        {
          "id": "sos-01",
          "arquivo": "telas/sos-01",
          "largura": 900,
          "altura": 1951,
          "titulo": "Segurando o SOS",
          "legenda": "Ela segura o botão por 2 segundos para pedir ajuda."
        },
        {
          "id": "sos-02",
          "arquivo": "telas/sos-02",
          "largura": 900,
          "altura": 1951,
          "titulo": "Alerta enviado",
          "legenda": "Confirmação do pedido de ajuda, quem foi avisada e o mapa do ponto enviado."
        },
        {
          "id": "sos-03",
          "arquivo": "telas/sos-03",
          "largura": 900,
          "altura": 1951,
          "titulo": "Alerta cancelado",
          "legenda": "Ao cancelar, ela volta ao Início e as guardiãs recebem o aviso de que o pedido foi encerrado."
        },
        {
          "id": "sos-04",
          "arquivo": "telas/sos-04",
          "largura": 900,
          "altura": 1951,
          "titulo": "Aviso encerrado",
          "legenda": "O pedido de ajuda encerrado, com quem foi avisada e o ponto enviado."
        }
      ]
    },
    {
      "id": "ocorrencias",
      "nome": "Ocorrências",
      "descricao": "Registrar o que aconteceu, anexar provas e consultar tudo num cofre que só ela abre.",
      "telas": [
        {
          "id": "ocorrencias-01",
          "arquivo": "telas/ocorrencias-01",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/ocorrencias-01-inteira-900",
            "largura": 900,
            "altura": 2831
          },
          "titulo": "Ocorrências",
          "legenda": "O cofre com os registros, a contagem e o botão para registrar uma nova."
        },
        {
          "id": "ocorrencias-02",
          "arquivo": "telas/ocorrencias-02",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/ocorrencias-02-inteira-900",
            "largura": 900,
            "altura": 2966
          },
          "titulo": "Nova ocorrência",
          "legenda": "Ela escolhe os tipos de violência, a data e escreve do seu jeito."
        },
        {
          "id": "ocorrencias-03",
          "arquivo": "telas/ocorrencias-03",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/ocorrencias-03-inteira-900",
            "largura": 900,
            "altura": 2966
          },
          "titulo": "Nova ocorrência preenchida",
          "legenda": "Tipos marcados, data e relato antes de salvar."
        },
        {
          "id": "ocorrencias-04",
          "arquivo": "telas/ocorrencias-04",
          "largura": 900,
          "altura": 1951,
          "titulo": "Anexar prova",
          "legenda": "Foto, vídeo, áudio, galeria ou PDF: tudo vai para o cofre."
        },
        {
          "id": "ocorrencias-05",
          "arquivo": "telas/ocorrencias-05",
          "largura": 900,
          "altura": 1951,
          "titulo": "Câmera",
          "legenda": "Câmera do app para fotografar uma prova direto no cofre (imagem de câmera simulada)."
        },
        {
          "id": "ocorrencias-06",
          "arquivo": "telas/ocorrencias-06",
          "largura": 900,
          "altura": 1951,
          "titulo": "Gravar áudio",
          "legenda": "Gravação de áudio para guardar como prova."
        },
        {
          "id": "ocorrencias-07",
          "arquivo": "telas/ocorrencias-07",
          "largura": 900,
          "altura": 1951,
          "titulo": "Todos os registros",
          "legenda": "A lista completa, da mais recente para a mais antiga, com filtro por data."
        },
        {
          "id": "ocorrencias-08",
          "arquivo": "telas/ocorrencias-08",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/ocorrencias-08-inteira-900",
            "largura": 900,
            "altura": 2377
          },
          "titulo": "Resumo da ocorrência",
          "legenda": "Detalhes de um registro com a prova anexada."
        },
        {
          "id": "ocorrencias-09",
          "arquivo": "telas/ocorrencias-09",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/ocorrencias-09-inteira-900",
            "largura": 900,
            "altura": 2515
          },
          "titulo": "Prova verificada",
          "legenda": "A prova é aberta e conferida para mostrar que não foi alterada (imagem ilustrativa)."
        }
      ]
    },
    {
      "id": "rede",
      "nome": "Rede de apoio",
      "descricao": "As guardiãs que recebem os pedidos de ajuda: convite, confirmação e cadastro.",
      "telas": [
        {
          "id": "rede-01",
          "arquivo": "telas/rede-01",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/rede-01-inteira-900",
            "largura": 900,
            "altura": 2251
          },
          "titulo": "Rede de apoio",
          "legenda": "As guardiãs dela: quem já confirmou o convite e quem ainda não."
        },
        {
          "id": "rede-02",
          "arquivo": "telas/rede-02",
          "largura": 900,
          "altura": 1951,
          "titulo": "Adicionar guardiã",
          "legenda": "Nome, e-mail e telefone opcional. Ela recebe um convite."
        },
        {
          "id": "rede-03",
          "arquivo": "telas/rede-03",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/rede-03-inteira-900",
            "largura": 900,
            "altura": 2171
          },
          "titulo": "Guardiã cadastrada",
          "legenda": "Os dados de uma guardiã que já confirmou o convite."
        }
      ]
    },
    {
      "id": "mais",
      "nome": "Conta e conteúdo",
      "descricao": "Dados da conta, direitos explicados em linguagem simples, segurança e o guia do app.",
      "telas": [
        {
          "id": "mais-02",
          "arquivo": "telas/mais-02",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/mais-02-inteira-900",
            "largura": 900,
            "altura": 2707
          },
          "titulo": "Central de Conteúdo e Direitos",
          "legenda": "Direitos e caminhos explicados em linguagem simples."
        },
        {
          "id": "mais-03",
          "arquivo": "telas/mais-03",
          "largura": 900,
          "altura": 1951,
          "titulo": "Artigo: Lei Maria da Penha",
          "legenda": "Um artigo da central explica a lei e os tipos de violência que ela reconhece."
        },
        {
          "id": "mais-04",
          "arquivo": "telas/mais-04",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/mais-04-inteira-900",
            "largura": 900,
            "altura": 3256
          },
          "titulo": "Minha Conta",
          "legenda": "Dados da conta, senha e aparência do app."
        },
        {
          "id": "mais-05",
          "arquivo": "telas/mais-05",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/mais-05-inteira-900",
            "largura": 900,
            "altura": 3339
          },
          "titulo": "Minha Conta com foto",
          "legenda": "A foto de perfil (opcional) aparece na conta e no topo do app (imagem ilustrativa)."
        },
        {
          "id": "mais-07",
          "arquivo": "telas/mais-07",
          "largura": 900,
          "altura": 1951,
          "titulo": "Trocar senha",
          "legenda": "Troca de senha com a senha atual e a nova."
        },
        {
          "id": "mais-08",
          "arquivo": "telas/mais-08",
          "largura": 900,
          "altura": 1951,
          "inteira": {
            "arquivo": "telas/mais-08-inteira-900",
            "largura": 900,
            "altura": 2569
          },
          "titulo": "Guia do app",
          "legenda": "O guia pode ser refeito a qualquer momento."
        }
      ]
    }
  ],
  "capa": [
    "entrada-01",
    "entrada-03",
    "entrada-05",
    "entrada-07",
    "inicio-07",
    "inicio-02",
    "ocorrencias-01",
    "ocorrencias-02",
    "ocorrencias-09",
    "rede-01",
    "mais-02",
    "sos-02"
  ],
  "video": {
    "webm": "/images/projetos/amparo-app/video/sos.webm",
    "mp4": "/images/projetos/amparo-app/video/sos.mp4",
    "poster": "/images/projetos/amparo-app/video/sos-poster.webp",
    "largura": 392,
    "altura": 852
  }
}

/** Todos os arquivos citados (conferidos no prebuild: `node scripts/telas-app.mjs --conferir`). */
export const arquivosAmparoApp = ["telas/entrada-01-450.webp","telas/entrada-01-900.webp","telas/entrada-07-450.webp","telas/entrada-07-900.webp","telas/entrada-07-inteira-900.webp","telas/inicio-07-450.webp","telas/inicio-07-900.webp","telas/inicio-07-inteira-900.webp","telas/sos-01-450.webp","telas/sos-01-900.webp","telas/sos-02-450.webp","telas/sos-02-900.webp","telas/rede-01-450.webp","telas/rede-01-900.webp","telas/rede-01-inteira-900.webp","telas/entrada-02-450.webp","telas/entrada-02-900.webp","telas/entrada-03-450.webp","telas/entrada-03-900.webp","telas/entrada-04-450.webp","telas/entrada-04-900.webp","telas/entrada-05-450.webp","telas/entrada-05-900.webp","telas/entrada-06-450.webp","telas/entrada-06-900.webp","telas/entrada-06-inteira-900.webp","telas/entrada-08-450.webp","telas/entrada-08-900.webp","telas/entrada-09-450.webp","telas/entrada-09-900.webp","telas/entrada-10-450.webp","telas/entrada-10-900.webp","telas/entrada-11-450.webp","telas/entrada-11-900.webp","telas/entrada-12-450.webp","telas/entrada-12-900.webp","telas/entrada-13-450.webp","telas/entrada-13-900.webp","telas/entrada-13-inteira-900.webp","telas/entrada-14-450.webp","telas/entrada-14-900.webp","telas/entrada-14-inteira-900.webp","telas/entrada-15-450.webp","telas/entrada-15-900.webp","telas/entrada-16-450.webp","telas/entrada-16-900.webp","telas/inicio-01-450.webp","telas/inicio-01-900.webp","telas/inicio-02-450.webp","telas/inicio-02-900.webp","telas/inicio-03-450.webp","telas/inicio-03-900.webp","telas/inicio-04-450.webp","telas/inicio-04-900.webp","telas/inicio-05-450.webp","telas/inicio-05-900.webp","telas/inicio-06-450.webp","telas/inicio-06-900.webp","telas/sos-03-450.webp","telas/sos-03-900.webp","telas/sos-04-450.webp","telas/sos-04-900.webp","telas/ocorrencias-01-450.webp","telas/ocorrencias-01-900.webp","telas/ocorrencias-01-inteira-900.webp","telas/ocorrencias-02-450.webp","telas/ocorrencias-02-900.webp","telas/ocorrencias-02-inteira-900.webp","telas/ocorrencias-03-450.webp","telas/ocorrencias-03-900.webp","telas/ocorrencias-03-inteira-900.webp","telas/ocorrencias-04-450.webp","telas/ocorrencias-04-900.webp","telas/ocorrencias-05-450.webp","telas/ocorrencias-05-900.webp","telas/ocorrencias-06-450.webp","telas/ocorrencias-06-900.webp","telas/ocorrencias-07-450.webp","telas/ocorrencias-07-900.webp","telas/ocorrencias-08-450.webp","telas/ocorrencias-08-900.webp","telas/ocorrencias-08-inteira-900.webp","telas/ocorrencias-09-450.webp","telas/ocorrencias-09-900.webp","telas/ocorrencias-09-inteira-900.webp","telas/rede-02-450.webp","telas/rede-02-900.webp","telas/rede-03-450.webp","telas/rede-03-900.webp","telas/rede-03-inteira-900.webp","telas/mais-02-450.webp","telas/mais-02-900.webp","telas/mais-02-inteira-900.webp","telas/mais-03-450.webp","telas/mais-03-900.webp","telas/mais-04-450.webp","telas/mais-04-900.webp","telas/mais-04-inteira-900.webp","telas/mais-05-450.webp","telas/mais-05-900.webp","telas/mais-05-inteira-900.webp","telas/mais-07-450.webp","telas/mais-07-900.webp","telas/mais-08-450.webp","telas/mais-08-900.webp","telas/mais-08-inteira-900.webp","video/sos.webm","video/sos.mp4","video/sos-poster.webp"]
