/* =====================================================================
   MOSTRA DE PROJETOS | ENGENHARIA ELÉTRICA — DADOS DO SITE
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para atualizar o site.
   Não é necessário compilar nada: salve e recarregue a página.

   ESTRUTURA
     site         → textos do cabeçalho e do rodapé
     disciplinas  → as quatro abas; cada uma tem sua lista "projetos"

   CAMPOS DE UM PROJETO
     id           (obrigatório) identificador único, só letras minúsculas,
                  números e hífens. Vira o link direto: site/#id
     exemplo      true = mostra o selo "Exemplo". Remova ou use false
                  quando o projeto for real.
     titulo       (obrigatório) nome do projeto
     alunos       lista com os nomes dos integrantes
     orientador   professor(a) responsável (opcional)
     semestre     ex.: "2026.2" (opcional)
     resumo       2–3 frases exibidas no card
     descricao    lista de parágrafos exibidos nos detalhes
     fotos        lista de fotos; a PRIMEIRA é a capa do card.
                  { src: "caminho/da/foto.jpg", legenda: "texto" }
     tags         palavras-chave curtas exibidas no card (até ~4)
     tecnico      detalhes técnicos: { rotulo: "...", valor: "..." }
                  "valor" pode ser um texto ou uma lista de textos
     links        opcional: { rotulo: "Repositório", url: "https://..." }

   Campos vazios ou ausentes simplesmente não aparecem.
   Atenção às vírgulas entre os itens e às aspas nos textos.
   ===================================================================== */

window.MOSTRA = {
  "site": {
    "titulo": "Mostra de Projetos",
    "subtitulo": "Engenharia Elétrica",
    "descricao": "Um espaço que reúne projetos desenvolvidos por estudantes nas disciplinas do curso — dos primeiros circuitos com semicondutores aos sistemas embarcados com microcontroladores.",
    "curso": "Curso de Engenharia Elétrica",
    "instituicao": "Nome da instituição",
    "rodape": "Site informativo e sem fins comerciais. Os créditos de cada projeto pertencem aos seus integrantes."
  },
  "disciplinas": [
    {
      "id": "eletronica-1",
      "nome": "Eletrônica I",
      "descricao": "Dispositivos semicondutores e circuitos fundamentais: diodos, transistores e suas aplicações.",
      "projetos": [
        {
          "id": "ele1-exemplo-01",
          "exemplo": true,
          "titulo": "Projeto de exemplo 01",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-1.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-2.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-3.svg",
              "legenda": "Teste em bancada (exemplo)"
            }
          ],
          "tags": [
            "Diodos",
            "Transistor BJT",
            "Retificação"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: diodos retificadores e Zener",
                "Ex.: transistores BJT",
                "Ex.: resistores e capacitores"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador de circuitos",
                "Ex.: osciloscópio e multímetro"
              ]
            },
            {
              "rotulo": "Montagem",
              "valor": "Ex.: protoboard ou placa perfurada"
            },
            {
              "rotulo": "Alimentação",
              "valor": "Ex.: fonte de bancada, 12 V"
            }
          ],
          "links": []
        },
        {
          "id": "ele1-exemplo-02",
          "exemplo": true,
          "titulo": "Projeto de exemplo 02",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-4.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-5.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            }
          ],
          "tags": [
            "Transistor BJT",
            "Retificação",
            "Simulação"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: diodos retificadores e Zener",
                "Ex.: transistores BJT",
                "Ex.: resistores e capacitores"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador de circuitos",
                "Ex.: osciloscópio e multímetro"
              ]
            },
            {
              "rotulo": "Montagem",
              "valor": "Ex.: protoboard ou placa perfurada"
            },
            {
              "rotulo": "Alimentação",
              "valor": "Ex.: fonte de bancada, 12 V"
            }
          ],
          "links": []
        },
        {
          "id": "ele1-exemplo-03",
          "exemplo": true,
          "titulo": "Projeto de exemplo 03",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)",
            "Integrante D (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-7.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-8.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-1.svg",
              "legenda": "Teste em bancada (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-2.svg",
              "legenda": "Resultado da medição (exemplo)"
            }
          ],
          "tags": [
            "Diodos",
            "Transistor BJT",
            "Retificação"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: diodos retificadores e Zener",
                "Ex.: transistores BJT",
                "Ex.: resistores e capacitores"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador de circuitos",
                "Ex.: osciloscópio e multímetro"
              ]
            },
            {
              "rotulo": "Montagem",
              "valor": "Ex.: protoboard ou placa perfurada"
            },
            {
              "rotulo": "Alimentação",
              "valor": "Ex.: fonte de bancada, 12 V"
            }
          ],
          "links": []
        }
      ]
    },
    {
      "id": "eletronica-2",
      "nome": "Eletrônica II",
      "descricao": "Amplificadores, resposta em frequência, realimentação e circuitos com amplificadores operacionais.",
      "projetos": [
        {
          "id": "ele2-exemplo-01",
          "exemplo": true,
          "titulo": "Projeto de exemplo 01",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-2.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-3.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-4.svg",
              "legenda": "Teste em bancada (exemplo)"
            }
          ],
          "tags": [
            "Amp. operacional",
            "Filtros",
            "Realimentação"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: amplificadores operacionais",
                "Ex.: transistores",
                "Ex.: componentes passivos"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador SPICE",
                "Ex.: software de desenho de PCB",
                "Ex.: gerador de funções"
              ]
            },
            {
              "rotulo": "Técnicas aplicadas",
              "valor": "Ex.: análise de resposta em frequência"
            },
            {
              "rotulo": "Alimentação",
              "valor": "Ex.: fonte simétrica ±12 V"
            }
          ],
          "links": []
        },
        {
          "id": "ele2-exemplo-02",
          "exemplo": true,
          "titulo": "Projeto de exemplo 02",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-5.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-6.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            }
          ],
          "tags": [
            "Filtros",
            "Realimentação",
            "PCB"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: amplificadores operacionais",
                "Ex.: transistores",
                "Ex.: componentes passivos"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador SPICE",
                "Ex.: software de desenho de PCB",
                "Ex.: gerador de funções"
              ]
            },
            {
              "rotulo": "Técnicas aplicadas",
              "valor": "Ex.: análise de resposta em frequência"
            },
            {
              "rotulo": "Alimentação",
              "valor": "Ex.: fonte simétrica ±12 V"
            }
          ],
          "links": []
        },
        {
          "id": "ele2-exemplo-03",
          "exemplo": true,
          "titulo": "Projeto de exemplo 03",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)",
            "Integrante D (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-8.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-1.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-2.svg",
              "legenda": "Teste em bancada (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-3.svg",
              "legenda": "Resultado da medição (exemplo)"
            }
          ],
          "tags": [
            "Amp. operacional",
            "Filtros",
            "Realimentação"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: amplificadores operacionais",
                "Ex.: transistores",
                "Ex.: componentes passivos"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador SPICE",
                "Ex.: software de desenho de PCB",
                "Ex.: gerador de funções"
              ]
            },
            {
              "rotulo": "Técnicas aplicadas",
              "valor": "Ex.: análise de resposta em frequência"
            },
            {
              "rotulo": "Alimentação",
              "valor": "Ex.: fonte simétrica ±12 V"
            }
          ],
          "links": []
        },
        {
          "id": "ele2-exemplo-04",
          "exemplo": true,
          "titulo": "Projeto de exemplo 04",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-3.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            }
          ],
          "tags": [
            "Filtros",
            "Realimentação",
            "PCB"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: amplificadores operacionais",
                "Ex.: transistores",
                "Ex.: componentes passivos"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador SPICE",
                "Ex.: software de desenho de PCB",
                "Ex.: gerador de funções"
              ]
            },
            {
              "rotulo": "Técnicas aplicadas",
              "valor": "Ex.: análise de resposta em frequência"
            },
            {
              "rotulo": "Alimentação",
              "valor": "Ex.: fonte simétrica ±12 V"
            }
          ],
          "links": []
        }
      ]
    },
    {
      "id": "sistemas-digitais",
      "nome": "Sistemas Digitais",
      "descricao": "Lógica combinacional e sequencial, do projeto com portas lógicas à implementação em dispositivos programáveis.",
      "projetos": [
        {
          "id": "sd-exemplo-01",
          "exemplo": true,
          "titulo": "Projeto de exemplo 01",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-6.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-7.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-8.svg",
              "legenda": "Teste em bancada (exemplo)"
            }
          ],
          "tags": [
            "Lógica sequencial",
            "Flip-flops",
            "FPGA"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: CIs de portas lógicas",
                "Ex.: flip-flops e contadores",
                "Ex.: displays de 7 segmentos"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador de lógica digital",
                "Ex.: ambiente de síntese para FPGA"
              ]
            },
            {
              "rotulo": "Linguagem",
              "valor": "Ex.: VHDL ou Verilog"
            },
            {
              "rotulo": "Técnicas aplicadas",
              "valor": "Ex.: máquinas de estados, mapas de Karnaugh"
            }
          ],
          "links": []
        },
        {
          "id": "sd-exemplo-02",
          "exemplo": true,
          "titulo": "Projeto de exemplo 02",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-1.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-2.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            }
          ],
          "tags": [
            "Flip-flops",
            "FPGA",
            "Contadores"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: CIs de portas lógicas",
                "Ex.: flip-flops e contadores",
                "Ex.: displays de 7 segmentos"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador de lógica digital",
                "Ex.: ambiente de síntese para FPGA"
              ]
            },
            {
              "rotulo": "Linguagem",
              "valor": "Ex.: VHDL ou Verilog"
            },
            {
              "rotulo": "Técnicas aplicadas",
              "valor": "Ex.: máquinas de estados, mapas de Karnaugh"
            }
          ],
          "links": []
        },
        {
          "id": "sd-exemplo-03",
          "exemplo": true,
          "titulo": "Projeto de exemplo 03",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)",
            "Integrante D (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-4.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-5.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-6.svg",
              "legenda": "Teste em bancada (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-7.svg",
              "legenda": "Resultado da medição (exemplo)"
            }
          ],
          "tags": [
            "Lógica sequencial",
            "Flip-flops",
            "FPGA"
          ],
          "tecnico": [
            {
              "rotulo": "Componentes principais",
              "valor": [
                "Ex.: CIs de portas lógicas",
                "Ex.: flip-flops e contadores",
                "Ex.: displays de 7 segmentos"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: simulador de lógica digital",
                "Ex.: ambiente de síntese para FPGA"
              ]
            },
            {
              "rotulo": "Linguagem",
              "valor": "Ex.: VHDL ou Verilog"
            },
            {
              "rotulo": "Técnicas aplicadas",
              "valor": "Ex.: máquinas de estados, mapas de Karnaugh"
            }
          ],
          "links": []
        }
      ]
    },
    {
      "id": "sistemas-microprocessados",
      "nome": "Sistemas Microprocessados",
      "descricao": "Arquitetura e programação de microcontroladores, periféricos internos e integração com sensores e interfaces.",
      "projetos": [
        {
          "id": "smp-rastreador-solar",
          "titulo": "Rastreador Solar Automatizado",
          "alunos": [
            "Jean Petter Justiniano Leal"
          ],
          "orientador": "",
          "semestre": "",
          "resumo": "Protótipo de rastreador solar de dois eixos controlado por ESP32, com telemetria IoT em tempo real. Em campo, gerou o dobro da energia de um painel fotovoltaico fixo.",
          "descricao": [
            "Protótipo de rastreador solar automatizado de dois eixos — azimute (360°) e elevação — controlado por um ESP32 em arquitetura dual-core e equipado com sensores ópticos BPW34.",
            "O sistema conta com proteção mecânica inteligente por meio do giroscópio MPU6050, alimentação autônoma por bateria e telemetria IoT em tempo real, com gráficos dinâmicos na nuvem.",
            "Validado experimentalmente em campo, o rastreador dobrou a energia elétrica gerada na mesma janela de medição, em comparação a um painel fotovoltaico estacionário."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/smp-rastreador-solar/capa.jpg",
              "legenda": "Vista geral do rastreador"
            },
            {
              "src": "assets/img/projetos/smp-rastreador-solar/foto2.jpg",
              "legenda": "Detalhe da montagem"
            },
            {
              "src": "assets/img/projetos/smp-rastreador-solar/foto3.jpg",
              "legenda": "Teste em campo"
            }
          ],
          "tags": [
            "ESP32",
            "Rastreamento solar",
            "IoT",
            "MPU6050"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "ESP32 (arquitetura dual-core)"
            },
            {
              "rotulo": "Sensores",
              "valor": [
                "Sensores ópticos BPW34",
                "Giroscópio MPU6050 (proteção mecânica)"
              ]
            },
            {
              "rotulo": "Movimento",
              "valor": "Dois eixos: azimute 360° e elevação"
            },
            {
              "rotulo": "Alimentação",
              "valor": "Autônoma, por bateria"
            },
            {
              "rotulo": "Telemetria",
              "valor": "IoT em tempo real, com gráficos dinâmicos na nuvem"
            },
            {
              "rotulo": "Resultado",
              "valor": "O dobro da energia gerada por um painel fixo na mesma janela de medição"
            }
          ],
          "links": [
            {
              "rotulo": "Site do projeto",
              "url": "https://6b05f6931ce36f02a7111a6c--mellow-douhua-36eb0b.netlify.app/"
            }
          ]
        },
        {
          "id": "smp-exemplo-02",
          "exemplo": true,
          "titulo": "Projeto de exemplo 02",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-2.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-3.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            }
          ],
          "tags": [
            "Sensores",
            "UART",
            "Firmware em C"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "Ex.: modelo e família do microcontrolador"
            },
            {
              "rotulo": "Periféricos e sensores",
              "valor": [
                "Ex.: conversor A/D",
                "Ex.: timers e PWM",
                "Ex.: comunicação serial",
                "Ex.: sensores e display"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: IDE e compilador",
                "Ex.: simulador",
                "Ex.: gravador/programador"
              ]
            },
            {
              "rotulo": "Linguagem",
              "valor": "Ex.: C ou Assembly"
            }
          ],
          "links": []
        },
        {
          "id": "smp-exemplo-03",
          "exemplo": true,
          "titulo": "Projeto de exemplo 03",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)",
            "Integrante D (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-5.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-6.svg",
              "legenda": "Detalhe da montagem (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-7.svg",
              "legenda": "Teste em bancada (exemplo)"
            },
            {
              "src": "assets/img/exemplos/exemplo-8.svg",
              "legenda": "Resultado da medição (exemplo)"
            }
          ],
          "tags": [
            "Microcontrolador",
            "Sensores",
            "UART"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "Ex.: modelo e família do microcontrolador"
            },
            {
              "rotulo": "Periféricos e sensores",
              "valor": [
                "Ex.: conversor A/D",
                "Ex.: timers e PWM",
                "Ex.: comunicação serial",
                "Ex.: sensores e display"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: IDE e compilador",
                "Ex.: simulador",
                "Ex.: gravador/programador"
              ]
            },
            {
              "rotulo": "Linguagem",
              "valor": "Ex.: C ou Assembly"
            }
          ],
          "links": []
        },
        {
          "id": "smp-exemplo-04",
          "exemplo": true,
          "titulo": "Projeto de exemplo 04",
          "alunos": [
            "Integrante A (exemplo)",
            "Integrante B (exemplo)",
            "Integrante C (exemplo)"
          ],
          "orientador": "Professor(a) responsável (exemplo)",
          "semestre": "",
          "resumo": "Texto de exemplo. Resuma em duas ou três frases o que o projeto faz, como funciona e qual problema ele resolve.",
          "descricao": [
            "Texto de exemplo. Use este espaço para apresentar o projeto com mais detalhes: o objetivo, o princípio de funcionamento e como o circuito ou sistema foi organizado em blocos.",
            "Descreva também as etapas de desenvolvimento — estudo teórico, simulação, montagem, testes e medições — e os principais resultados obtidos, comparando-os com o que era esperado.",
            "Por fim, registre as dificuldades encontradas, as melhorias possíveis e o que o grupo aprendeu com o trabalho."
          ],
          "fotos": [
            {
              "src": "assets/img/exemplos/exemplo-8.svg",
              "legenda": "Vista geral do protótipo (exemplo)"
            }
          ],
          "tags": [
            "Sensores",
            "UART",
            "Firmware em C"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "Ex.: modelo e família do microcontrolador"
            },
            {
              "rotulo": "Periféricos e sensores",
              "valor": [
                "Ex.: conversor A/D",
                "Ex.: timers e PWM",
                "Ex.: comunicação serial",
                "Ex.: sensores e display"
              ]
            },
            {
              "rotulo": "Ferramentas e software",
              "valor": [
                "Ex.: IDE e compilador",
                "Ex.: simulador",
                "Ex.: gravador/programador"
              ]
            },
            {
              "rotulo": "Linguagem",
              "valor": "Ex.: C ou Assembly"
            }
          ],
          "links": []
        }
      ]
    }
  ]
};
