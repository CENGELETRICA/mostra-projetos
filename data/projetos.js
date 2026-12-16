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
     professor    professor ministrador da disciplina (opcional)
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
    "instituicao": "Universidade Federal de Rondônia",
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
          "professor": "Professor(a) responsável (exemplo)",
          "semestre": "2026.2",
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
          "professor": "Professor(a) responsável (exemplo)",
          "semestre": "2026.2",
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
          "professor": "Professor(a) responsável (exemplo)",
          "semestre": "2026.2",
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
          "id": "ele2-estacao-meteorologica-lora",
          "titulo": "Sistema de Monitoramento Meteorológico Remoto via LoRa",
          "alunos": [
            "Sandra N. Machado de A. Oliveira",
            "Yuli Oliveira da Guarda"
          ],
          "professor": "Drº Eng. Ciro Egoavil",
          "semestre": "2026.2",
          "resumo": "Estação meteorológica que mede chuva, nível do rio, vento, temperatura e umidade e transmite os dados por LoRa para uma dashboard em Node-RED, com alertas automáticos pelo Telegram.",
          "descricao": [
            "Projeto iniciado na disciplina de Eletrônica I e aprimorado em Eletrônica II. Desenvolvido inicialmente como um pluviômetro, foi depois expandido para uma estação meteorológica multifuncional. O protótipo tem estrutura impressa em PETG e integra sensores de precipitação, nível fluvial (ultrassônico), velocidade do vento (anemômetro), temperatura e umidade do ar (DHT22).",
            "O sistema utiliza dois módulos ESP32 LoRaWAN: o primeiro coleta os dados dos sensores e os transmite via rádio LoRa; o segundo recebe essas informações e as encaminha, por Wi-Fi, para uma dashboard desenvolvida no Node-RED. A plataforma permite acompanhar os dados em tempo real e envia notificações automáticas pelo Telegram, incluindo alertas de possíveis situações de risco.",
            "O objetivo é contribuir para o monitoramento de áreas vulneráveis de Porto Velho–RO, especialmente regiões sujeitas a alagamentos e à elevação do nível do Rio Madeira, auxiliando na prevenção e no acompanhamento de eventos ambientais."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/ele2-estacao-meteorologica-lora/sanyu1.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-estacao-meteorologica-lora/sanyu2.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-estacao-meteorologica-lora/sanyu3.jpg",
              "legenda": ""
            }
          ],
          "tags": [
            "LoRa",
            "ESP32",
            "Node-RED",
            "Telegram"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontroladores",
              "valor": [
                "ESP32 LoRaWAN transmissor (coleta dos sensores)",
                "ESP32 LoRaWAN receptor (envio por Wi-Fi à dashboard)"
              ]
            },
            {
              "rotulo": "Sensores",
              "valor": [
                "Precipitação (pluviômetro)",
                "Nível fluvial (ultrassônico)",
                "Velocidade do vento (anemômetro)",
                "Temperatura e umidade do ar (DHT22)"
              ]
            },
            {
              "rotulo": "Comunicação",
              "valor": "Rádio LoRa entre os módulos e Wi-Fi até a dashboard"
            },
            {
              "rotulo": "Supervisório",
              "valor": "Dashboard em Node-RED, com dados em tempo real e alertas pelo Telegram"
            },
            {
              "rotulo": "Estrutura",
              "valor": "Impressa em 3D, em PETG"
            },
            {
              "rotulo": "Aplicação",
              "valor": "Monitoramento de áreas sujeitas a alagamentos e à cheia do Rio Madeira, em Porto Velho–RO"
            }
          ],
          "links": []
        },
        {
          "id": "ele2-bateria-midi",
          "titulo": "Controlador MIDI: Bateria Eletrônica",
          "alunos": [
            "Bruno Henrique Fermino da Mota",
            "Sarah Letícia de Souza Marques"
          ],
          "professor": "Drº Eng. Ciro Egoavil",
          "semestre": "2026.2",
          "resumo": "Bateria eletrônica controladora MIDI baseada em Arduino Mega, com sensores piezoelétricos em estruturas impressas em 3D, que aciona os timbres do instrumento virtual Addictive Drums 2.",
          "descricao": [
            "O projeto consiste no desenvolvimento de uma bateria eletrônica controladora MIDI, utilizando um Arduino Mega como unidade central para a aquisição dos sinais dos sensores e acionamento dos timbres do instrumento virtual VSTi Addictive Drums 2.",
            "Para captar a intensidade e a dinâmica das batidas nos tambores e pratos, o sistema utiliza discos piezoelétricos instalados em estruturas fabricadas por impressão 3D, com a combinação de diferentes materiais, como PLA, PETG e ABS, selecionados conforme os requisitos de precisão, resistência mecânica e absorção de impactos.",
            "O circuito de condicionamento e proteção das entradas analógicas utiliza resistores de 1 MΩ e 100 kΩ, além de diodos Zener, proporcionando o tratamento dos sinais elétricos e a proteção contra picos de tensão. Adicionalmente, um sensor de proximidade com LED infravermelho permite detectar movimentos contínuos sem contato direto, possibilitando o reconhecimento do acionamento e da abertura do chimbal.",
            "O sistema converte os sinais físicos das batidas em mensagens MIDI, incluindo notas e comandos Control Change, com resposta dinâmica de velocity. Dessa forma, o projeto integra instrumentação eletrônica, programação embarcada, fabricação digital e processamento de sinais, possibilitando a utilização de uma bateria física como controladora de instrumentos virtuais."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/ele2-bateria-midi/bru1.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-bateria-midi/bru2.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-bateria-midi/bru3.jpg",
              "legenda": ""
            }
          ],
          "tags": [
            "Arduino Mega",
            "MIDI",
            "Sensores piezoelétricos",
            "Impressão 3D"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "Arduino Mega"
            },
            {
              "rotulo": "Sensores",
              "valor": [
                "Discos piezoelétricos nos tambores e pratos",
                "Sensor de proximidade com LED infravermelho (acionamento e abertura do chimbal)"
              ]
            },
            {
              "rotulo": "Condicionamento e proteção",
              "valor": [
                "Resistores de 1 MΩ e 100 kΩ",
                "Diodos Zener contra picos de tensão"
              ]
            },
            {
              "rotulo": "Protocolo",
              "valor": "MIDI: notas e comandos Control Change, com resposta dinâmica de velocity"
            },
            {
              "rotulo": "Instrumento virtual",
              "valor": "VSTi Addictive Drums 2"
            },
            {
              "rotulo": "Estrutura",
              "valor": "Impressa em 3D, em PLA, PETG e ABS"
            }
          ],
          "links": [
            {
              "rotulo": "Site do projeto",
              "url": "https://sbrdrum.htmly.com.br/"
            }
          ]
        },
        {
          "id": "ele2-detector-gases-silos",
          "titulo": "Detector Inteligente de Gases para Silos Agrícolas com Monitoramento IoT",
          "alunos": [
            "Frederico Holanda",
            "Natã Galvão",
            "Sara Lima"
          ],
          "professor": "Drº Eng. Ciro Egoavil",
          "semestre": "2026.2",
          "resumo": "Protótipo de monitoramento ambiental para silos agrícolas com ESP32 e sensor MQ-2, que detecta gases e fumaça, aciona alertas e ventoinha e envia notificações ao celular pela plataforma Blynk.",
          "descricao": [
            "Desenvolvido na disciplina de Eletrônica II do curso de Engenharia Elétrica da Universidade Federal de Rondônia (UNIR), o projeto apresenta um protótipo experimental voltado ao monitoramento ambiental em silos agrícolas.",
            "O sistema utiliza o microcontrolador ESP32 integrado ao sensor MQ-2 para detecção de gases e fumaça, além de sensores para monitoramento de temperatura e umidade. A solução conta com alertas visuais e sonoros, acionamento automático de uma ventoinha e acompanhamento remoto por meio da plataforma Blynk, que permite visualizar as informações e receber notificações diretamente pelo celular.",
            "O projeto integra conceitos de eletrônica, sistemas embarcados, automação, impressão 3D e Internet das Coisas (IoT), explorando soluções tecnológicas de baixo custo para o monitoramento de condições ambientais e a identificação de possíveis situações de risco em ambientes de armazenamento agrícola."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/ele2-detector-gases-silos/nat1.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-detector-gases-silos/nat2.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-detector-gases-silos/nat3.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-detector-gases-silos/nat4.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-detector-gases-silos/nat5.jpg",
              "legenda": ""
            }
          ],
          "tags": [
            "ESP32",
            "MQ-2",
            "Blynk",
            "IoT"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "ESP32"
            },
            {
              "rotulo": "Sensores",
              "valor": [
                "MQ-2 (detecção de gases e fumaça)",
                "Sensores de temperatura e umidade"
              ]
            },
            {
              "rotulo": "Atuação e alertas",
              "valor": [
                "Alertas visuais e sonoros",
                "Acionamento automático de ventoinha"
              ]
            },
            {
              "rotulo": "Monitoramento remoto",
              "valor": "Plataforma Blynk, com visualização dos dados e notificações no celular"
            },
            {
              "rotulo": "Áreas integradas",
              "valor": [
                "Eletrônica",
                "Sistemas embarcados",
                "Automação",
                "Impressão 3D",
                "Internet das Coisas (IoT)"
              ]
            }
          ],
          "links": []
        },
        {
          "id": "ele2-condicionador-eolico",
          "titulo": "Condicionador de Sinal Isolado para Sensoriamento de Tensão e Parâmetros Eólicos em Aerogeradores de Baixa Potência",
          "alunos": [
            "Aline S. Alves",
            "Bruna E. S. Ramos",
            "Ingrid M. Alves"
          ],
          "professor": "Drº Eng. Ciro Egoavil",
          "semestre": "2026.2",
          "resumo": "Estação compacta e de baixo custo para aerogeradores de pequeno porte: mede tensão alternada, velocidade e direção do vento com ESP32 e envia relatórios e alertas pelo WhatsApp.",
          "descricao": [
            "O projeto Condicionador de Sinal Isolado para Sensoriamento de Tensão e Parâmetros Eólicos em Aerogeradores de Baixa Potência, desenvolvido na disciplina de Eletrônica II da Universidade Federal de Rondônia (UNIR), apresenta uma solução integrada e de baixo custo para monitoramento elétrico e ambiental em sistemas de microgeração eólica.",
            "A arquitetura reúne o sensoriamento de tensão alternada por meio do módulo ZMPT101B, adaptado para operar em baixas e variáveis frequências (2 Hz a 400 Hz) e tensões de até 48 V RMS, juntamente com a medição da velocidade do vento por anemômetro com motor DC e da direção por meio de uma biruta potenciométrica.",
            "Os sinais passam por circuitos de condicionamento analógico, envolvendo filtros RC, amplificação e ajuste de nível com amplificador operacional LM358, divisor resistivo na saída e proteção de entrada. O sistema utiliza diretamente as alimentações e referências disponíveis no módulo ESP32-DEVKIT-V1.",
            "Na construção do protótipo, o anemômetro de conchas, a biruta, os suportes estruturais e as caixas de proteção foram fabricados por impressão 3D. O conjunto abriga uma placa de circuito impresso com o ESP32, componentes analógicos e interface com display LCD I2C.",
            "O firmware, desenvolvido em C/C++, realiza leituras analógicas em 12 bits, com filtragem por média de 50 amostras, tara inicial automática e conversão dos dados para km/h, m/s e pontos cardeais (Norte, Leste, Sul e Oeste). Além disso, possui conectividade Wi-Fi integrada à API CallMeBot, permitindo o envio de relatórios e alertas pelo WhatsApp.",
            "O projeto demonstra a aplicação de instrumentação eletrônica, condicionamento de sinais, sistemas embarcados e telemetria no desenvolvimento de uma estação compacta para acompanhamento local e remoto de aerogeradores de pequeno porte."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/ele2-condicionador-eolico/meninas1.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-condicionador-eolico/meninas2.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/ele2-condicionador-eolico/menina3.jpg",
              "legenda": ""
            }
          ],
          "tags": [
            "ESP32",
            "ZMPT101B",
            "LM358",
            "Energia eólica"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "ESP32-DEVKIT-V1"
            },
            {
              "rotulo": "Sensoriamento de tensão",
              "valor": "Módulo ZMPT101B adaptado para 2 Hz a 400 Hz e tensões de até 48 V RMS"
            },
            {
              "rotulo": "Parâmetros eólicos",
              "valor": [
                "Velocidade do vento: anemômetro de conchas com motor DC",
                "Direção do vento: biruta potenciométrica"
              ]
            },
            {
              "rotulo": "Condicionamento analógico",
              "valor": [
                "Filtros RC",
                "Amplificação e ajuste de nível com LM358",
                "Divisor resistivo na saída",
                "Proteção de entrada"
              ]
            },
            {
              "rotulo": "Firmware",
              "valor": [
                "C/C++, com leituras analógicas de 12 bits",
                "Média de 50 amostras e tara inicial automática",
                "Conversão para km/h, m/s e pontos cardeais"
              ]
            },
            {
              "rotulo": "Interface e telemetria",
              "valor": [
                "Display LCD I2C",
                "Wi-Fi com API CallMeBot: relatórios e alertas pelo WhatsApp"
              ]
            },
            {
              "rotulo": "Montagem",
              "valor": "Placa de circuito impresso; anemômetro, biruta, suportes e caixas de proteção impressos em 3D"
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
          "professor": "Professor(a) responsável (exemplo)",
          "semestre": "2026.2",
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
          "professor": "Professor(a) responsável (exemplo)",
          "semestre": "2026.2",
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
          "professor": "Professor(a) responsável (exemplo)",
          "semestre": "2026.2",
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
          "professor": "Drº Eng. Ciro Egoavil",
          "semestre": "2026.2",
          "resumo": "Protótipo de rastreador solar de dois eixos controlado por ESP32, com telemetria IoT em tempo real. Em campo, gerou o dobro da energia de um painel fotovoltaico fixo.",
          "descricao": [
            "Protótipo de rastreador solar automatizado de dois eixos — azimute (360°) e elevação — controlado por um ESP32 em arquitetura dual-core e equipado com sensores ópticos BPW34.",
            "O sistema conta com proteção mecânica inteligente por meio do giroscópio MPU6050, alimentação autônoma por bateria e telemetria IoT em tempo real, com gráficos dinâmicos na nuvem.",
            "Validado experimentalmente em campo, o rastreador dobrou a energia elétrica gerada na mesma janela de medição, em comparação a um painel fotovoltaico estacionário."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/smp-rastreador-solar/jean1.jpg",
              "legenda": "Vista geral do rastreador"
            },
            {
              "src": "assets/img/projetos/smp-rastreador-solar/jean2.jpg",
              "legenda": "Vista geral do rastreador 2"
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
          "id": "smp-monitor-termico",
          "titulo": "Monitor Térmico de Máquinas em Data Centers: medição infravermelha sem contato, alarme local e alertas remotos",
          "alunos": [
            "Vitor Lima Calzolari"
          ],
          "professor": "Drº Eng. Ciro Egoavil",
          "semestre": "2026.2",
          "resumo": "Monitor de temperatura inspirado no gerenciamento térmico de data centers: mede sem contato com um sensor infravermelho, aciona alarme local e envia alertas pelo Telegram, com histórico em banco de dados.",
          "descricao": [
            "Inspirado no gerenciamento térmico de data centers, em que o que importa é o ponto quente de cada máquina e não a média da sala, o projeto mede a temperatura de superfície sem contato com o sensor infravermelho TMP006, controlado por um ESP32.",
            "A leitura passa por média móvel de cinco amostras e é classificada em quatro níveis — abaixo do recomendado, estável, acima e muito acima —, com limites de 18, 30 e 35 °C e histerese de 0,5 °C, tomando como referência a faixa recomendada pela ASHRAE. No local, um LCD 16x2 mostra a temperatura e o estado, um LED pisca ou fica aceso conforme a gravidade e três buzzers soam com intensidade crescente: um bipe a cada 5 s acima do limite e alarme contínuo no nível crítico. Um botão tratado por interrupção silencia o alarme por 15 s.",
            "O firmware usa tarefas do FreeRTOS distribuídas nos dois núcleos do ESP32, conecta-se ao Wi-Fi e envia alertas pelo Telegram quando a temperatura atinge o nível crítico. Um servidor em Python coleta as leituras pela API HTTP do ESP32, guarda o histórico em um banco SQLite e oferece um painel web com gráficos por período, além de comandos de consulta pelo Telegram.",
            "O protótipo começou com uma arquitetura híbrida, com um PIC16F877A cuidando do alarme local e o ESP32 da comunicação, e evoluiu para uma versão somente com o ESP32. O conjunto foi montado em placas perfuradas, dentro de um gabinete modelado no Autodesk Fusion e impresso em 3D. Como próxima etapa, está prevista a calibração do sensor com uma câmera termográfica como referência."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/smp-monitor-termico/calzolari1.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/smp-monitor-termico/calzolari3.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/smp-monitor-termico/calzolari4.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/smp-monitor-termico/calzolari5.jpg",
              "legenda": ""
            }
          ],
          "tags": [
            "ESP32",
            "TMP006",
            "FreeRTOS",
            "Telegram"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "ESP32 DevKit V1, com tarefas FreeRTOS nos dois núcleos"
            },
            {
              "rotulo": "Sensor",
              "valor": "TMP006, infravermelho, sem contato (I²C)"
            },
            {
              "rotulo": "Níveis de temperatura",
              "valor": "Limites de 18, 30 e 35 °C, histerese de 0,5 °C e média móvel de 5 amostras"
            },
            {
              "rotulo": "Alarme local",
              "valor": [
                "LCD 16x2 com módulo I²C",
                "LED de estado",
                "3 buzzers acionados por transistores BC337",
                "Botão por interrupção (silencia por 15 s)"
              ]
            },
            {
              "rotulo": "Comunicação",
              "valor": [
                "Wi-Fi e API HTTP no ESP32",
                "Alertas e consultas pelo Telegram"
              ]
            },
            {
              "rotulo": "Supervisório",
              "valor": "Servidor em Python com banco SQLite e painel web com gráficos por período"
            },
            {
              "rotulo": "Montagem",
              "valor": "Placas perfuradas e gabinete impresso em 3D, modelado no Autodesk Fusion"
            },
            {
              "rotulo": "Ferramentas",
              "valor": [
                "Arduino IDE",
                "Proteus 8",
                "MPLAB (versão com PIC16F877A)",
                "Autodesk Fusion e PrusaSlicer"
              ]
            }
          ],
          "links": []
        },
        {
          "id": "smp-irrigador-automatico",
          "titulo": "Irrigador Automático com ESP32",
          "alunos": [
            "Caio Henrique Mendes Mera"
          ],
          "professor": "Drº Eng. Ciro Egoavil",
          "semestre": "2026.2",
          "resumo": "Irrigação automática para plantas ornamentais com ESP32 e sensor de solo CWT-Soil (RS-485, Modbus RTU), válvula solenoide, monitoramento pela plataforma Blynk e alimentação por painel solar.",
          "descricao": [
            "O projeto consiste no desenvolvimento de um sistema inteligente de irrigação automática para plantas ornamentais, incluindo samambaia, lírio-da-paz e dracaena. A solução utiliza um microcontrolador ESP32 integrado a um sensor de umidade e temperatura do solo CWT-Soil, com comunicação RS-485 e protocolo Modbus RTU, permitindo acompanhar as condições do solo e controlar a irrigação de acordo com as necessidades específicas de cada espécie vegetal.",
            "Com base nas leituras realizadas, o sistema controla automaticamente uma válvula solenoide de 12 V, responsável por liberar ou interromper o fluxo de água. O firmware implementa mecanismos de proteção, como tempo máximo de irrigação, intervalo mínimo entre ciclos e identificação de falhas na comunicação com o sensor, contribuindo para a segurança e a confiabilidade do funcionamento.",
            "As informações de monitoramento são apresentadas localmente em um display OLED e disponibilizadas remotamente por meio da plataforma Blynk, que também permite o acionamento manual do sistema pelo celular. A alimentação é realizada por meio de um painel solar associado a uma bateria de lítio, proporcionando maior autonomia energética.",
            "O projeto também contempla o desenvolvimento de um servidor próprio em Python para registro das leituras e dos eventos de acionamento da válvula, com possibilidade de exportação dos dados em formato CSV. Adicionalmente, foram desenvolvidos procedimentos de calibração do sensor para solo argiloso, firmware, scripts de calibração, esquemático eletrônico, projeto de placa de circuito impresso no KiCad e modelos tridimensionais da estrutura de proteção.",
            "A solução integra sistemas embarcados, instrumentação, comunicação industrial, automação, energia renovável e Internet das Coisas (IoT), demonstrando a aplicação dessas tecnologias no desenvolvimento de sistemas inteligentes de irrigação e gerenciamento de recursos hídricos."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/smp-irrigador-automatico/caio1.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/smp-irrigador-automatico/caio2.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/smp-irrigador-automatico/caio3.jpg",
              "legenda": ""
            }
          ],
          "tags": [
            "ESP32",
            "Modbus RTU",
            "Blynk",
            "Energia solar"
          ],
          "tecnico": [
            {
              "rotulo": "Microcontrolador",
              "valor": "ESP32"
            },
            {
              "rotulo": "Sensor",
              "valor": "CWT-Soil (umidade e temperatura do solo), com comunicação RS-485 e protocolo Modbus RTU"
            },
            {
              "rotulo": "Atuador",
              "valor": "Válvula solenoide de 12 V"
            },
            {
              "rotulo": "Proteções do firmware",
              "valor": [
                "Tempo máximo de irrigação",
                "Intervalo mínimo entre ciclos",
                "Identificação de falhas na comunicação com o sensor"
              ]
            },
            {
              "rotulo": "Interface",
              "valor": [
                "Display OLED local",
                "Plataforma Blynk, com acionamento manual pelo celular"
              ]
            },
            {
              "rotulo": "Alimentação",
              "valor": "Painel solar com bateria de lítio"
            },
            {
              "rotulo": "Registro de dados",
              "valor": "Servidor próprio em Python, com exportação em CSV"
            },
            {
              "rotulo": "Desenvolvimento",
              "valor": [
                "Calibração do sensor para solo argiloso",
                "Esquemático e placa de circuito impresso no KiCad",
                "Modelos 3D da estrutura de proteção"
              ]
            }
          ],
          "links": []
        },
        {
          "id": "smp-pedaleira-efeitos",
          "titulo": "Pedaleira Digital de Efeitos de Áudio: Processamento em LabVIEW, Controle Físico por ESP32 e Espectro em Tempo Real",
          "alunos": [
            "Enzo Zidane Rodrigues Costa da Silva"
          ],
          "professor": "Drº Eng. Ciro Egoavil",
          "semestre": "2026.2",
          "resumo": "Pedaleira digital de efeitos para contrabaixo, com processamento de sinais no LabVIEW, controle físico por ESP32 e espectro de áudio em tempo real em display TFT.",
          "descricao": [
            "O projeto consiste no desenvolvimento de uma pedaleira digital de efeitos de áudio para contrabaixo, integrando processamento digital de sinais no LabVIEW e controle físico por meio de um microcontrolador ESP32. A proposta busca reproduzir efeitos tradicionalmente encontrados em pedais analógicos por meio de algoritmos digitais, permitindo combinar diferentes efeitos e controlar seus parâmetros em tempo real.",
            "O áudio do instrumento é capturado por uma interface USB, com taxa de amostragem de 22.050 Hz e resolução de 16 bits, sendo encaminhado ao LabVIEW para processamento. O sistema implementa três efeitos digitais em cadeia: Bitcrusher, que reduz a resolução das amostras para produzir características sonoras semelhantes às de videogames antigos; Distorção, que aplica ganho ajustável e saturação por meio de uma função matemática de transferência suave; e Tremolo, que modula periodicamente a amplitude do sinal utilizando um oscilador senoidal com frequência ajustável. Cada efeito possui controle independente de ativação, permitindo sua utilização individual ou combinada.",
            "A interface física é construída com um ESP32, três botões para ativação dos efeitos, um potenciômetro para ajuste de intensidade e três LEDs indicadores de estado. A comunicação entre o microcontrolador e o LabVIEW ocorre por comunicação serial, utilizando velocidade de 115200 baud e atualização dos comandos a cada 50 ms.",
            "Além do processamento de áudio, o LabVIEW realiza a Transformada Rápida de Fourier (FFT), permitindo analisar o conteúdo espectral do sinal. As frequências são agrupadas em 32 bandas logarítmicas, abrangendo a faixa de 40 Hz a 8 kHz. Essas informações são transmitidas ao ESP32, responsável por apresentar o espectro de áudio em tempo real em um display TFT colorido com controlador ST7789.",
            "O protótipo foi inicialmente montado em protoboard e posteriormente acondicionado em uma estrutura física com os controles instalados na tampa. Os testes realizados com o contrabaixo demonstraram o funcionamento dos três efeitos implementados. Como limitação identificada, o sistema apresenta latência aproximada de 0,45 segundo, associada ao processamento em blocos de 10.000 amostras.",
            "O projeto integra processamento digital de sinais, programação gráfica, sistemas embarcados, comunicação serial e instrumentação eletrônica, demonstrando a aplicação conjunta de hardware e software no desenvolvimento de equipamentos musicais digitais."
          ],
          "fotos": [
            {
              "src": "assets/img/projetos/smp-pedaleira-efeitos/zidane1.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/smp-pedaleira-efeitos/zidane2.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/smp-pedaleira-efeitos/zidane3.jpg",
              "legenda": ""
            },
            {
              "src": "assets/img/projetos/smp-pedaleira-efeitos/zidane4.jpg",
              "legenda": ""
            }
          ],
          "tags": [
            "LabVIEW",
            "ESP32",
            "Processamento de sinais",
            "FFT"
          ],
          "tecnico": [
            {
              "rotulo": "Processamento de áudio",
              "valor": "LabVIEW"
            },
            {
              "rotulo": "Aquisição",
              "valor": "Interface de áudio USB, 22.050 Hz e 16 bits"
            },
            {
              "rotulo": "Efeitos em cadeia",
              "valor": [
                "Bitcrusher",
                "Distorção com ganho ajustável e saturação suave",
                "Tremolo com oscilador senoidal de frequência ajustável"
              ]
            },
            {
              "rotulo": "Controle físico",
              "valor": [
                "ESP32",
                "3 botões de ativação dos efeitos",
                "Potenciômetro de intensidade",
                "3 LEDs indicadores de estado"
              ]
            },
            {
              "rotulo": "Comunicação",
              "valor": "Serial a 115200 baud, com atualização dos comandos a cada 50 ms"
            },
            {
              "rotulo": "Análise espectral",
              "valor": "FFT em 32 bandas logarítmicas (40 Hz a 8 kHz), exibida em display TFT com controlador ST7789"
            },
            {
              "rotulo": "Limitação identificada",
              "valor": "Latência aproximada de 0,45 s, associada ao processamento em blocos de 10.000 amostras"
            }
          ],
          "links": []
        }
      ]
    }
  ]
};
