# Mostra de Projetos | Engenharia Elétrica

Site estático (HTML, CSS e JavaScript puros) para apresentar os projetos dos estudantes, separados em quatro abas:
Eletrônica I, Eletrônica II, Sistemas Digitais e Sistemas Microprocessados.

Não há banco de dados, login nem etapa de compilação. Basta abrir o `index.html` no navegador para ver o site localmente.

## Estrutura

```
index.html                 página principal (não precisa editar)
data/projetos.js           ← TODOS os textos e projetos ficam aqui
assets/css/style.css       aparência (cores, fontes, espaçamentos)
assets/js/app.js           funcionamento (abas, janela de detalhes, galeria)
assets/img/exemplos/       imagens de espaço reservado (podem ser apagadas no final)
assets/img/projetos/       coloque aqui as fotografias reais
```

## Como editar

Tudo é feito em `data/projetos.js`. O início do arquivo explica cada campo.

### Adicionar um projeto

1. Abra `data/projetos.js` e localize a disciplina (ex.: `"id": "sistemas-microprocessados"`).
2. Dentro de `"projetos": [ ... ]`, copie um bloco `{ ... }` inteiro e cole após o último, separando com vírgula.
3. Altere `id`, `titulo`, `alunos`, `resumo`, `descricao`, `fotos`, `tags` e `tecnico`.
4. Apague a linha `"exemplo": true` (ou troque por `false`) para retirar o selo "Exemplo".

Modelo de projeto:

```js
{
  "id": "smp-estacao-monitoramento",
  "titulo": "Nome do projeto",
  "alunos": ["Nome Sobrenome", "Nome Sobrenome"],
  "orientador": "Prof. Nome Sobrenome",
  "semestre": "2026.2",
  "resumo": "Duas ou três frases para o card.",
  "descricao": [
    "Primeiro parágrafo da descrição completa.",
    "Segundo parágrafo."
  ],
  "fotos": [
    { "src": "assets/img/projetos/smp-estacao-monitoramento/capa.jpg", "legenda": "Vista geral" },
    { "src": "assets/img/projetos/smp-estacao-monitoramento/placa.jpg", "legenda": "Detalhe da placa" }
  ],
  "tags": ["ESP32", "Sensores", "Wi-Fi"],
  "tecnico": [
    { "rotulo": "Microcontrolador", "valor": "ESP32" },
    { "rotulo": "Componentes", "valor": ["Sensor X", "Display LCD 16x2", "Buzzer"] }
  ],
  "links": [
    { "rotulo": "Repositório", "url": "https://github.com/usuario/projeto" }
  ]
}
```

Regras rápidas:
- O `id` deve ser único, só com letras minúsculas, números e hífens. Ele vira o link direto do projeto: `endereco-do-site/#smp-estacao-monitoramento`.
- Textos ficam entre aspas `" "`. Se o texto tiver aspas, use `\"`.
- Itens de uma lista são separados por vírgula, mas sem vírgula depois do último.
- Se algo der errado, o site mostra um aviso; abra o console do navegador (F12) para ver mensagens sobre ids repetidos ou campos faltando.

### Fotografias

- A **primeira foto** da lista é a capa do card.
- Proporção recomendada: **4:3** (paisagem), por exemplo 1600 × 1200 px. Os cards recortam para 4:3; a galeria mostra a foto inteira.
- Formato **JPG** ou **WebP**, de preferência com menos de 400 KB cada (use squoosh.app ou similar para comprimir).
- Organize em uma pasta por projeto: `assets/img/projetos/<id-do-projeto>/`.
- Evite espaços e acentos nos nomes de arquivo (`placa-final.jpg`, não `Placa Final.jpg`).

### Textos do cabeçalho e rodapé

No bloco `"site"` no topo do arquivo: `titulo`, `subtitulo`, `descricao`, `curso`, `instituicao` e `rodape`.

### Disciplinas

Cada disciplina tem `id`, `nome` e `descricao`. Para trocar a descrição exibida no topo da aba, edite `descricao`.

## Como publicar (gratuito)

O site funciona em qualquer hospedagem estática:

- **GitHub Pages**: crie um repositório, envie todos os arquivos desta pasta e ative *Settings → Pages → Deploy from a branch*.
- **Netlify**: arraste a pasta inteira para app.netlify.com/drop.
- **Cloudflare Pages** ou **Vercel**: importe o repositório, sem comando de build e com a pasta raiz como saída.

Depois de publicado, para atualizar basta editar `data/projetos.js` (ou trocar fotos) e enviar os arquivos novamente.

## Recursos do site

- Quatro abas com transição suave; o endereço muda (`#eletronica-1`, `#sistemas-digitais`…), então cada aba pode ser compartilhada.
- Cada projeto abre em uma janela de detalhes com galeria (setas, miniaturas, arrastar no celular e teclas ← →), descrição completa, integrantes, ficha técnica e links.
- Cada projeto tem link próprio (`#id-do-projeto`), com botão para copiar o link.
- Navegação para o projeto anterior/próximo dentro da mesma disciplina.
- Fecha com Esc, clique fora ou botão ×; o botão Voltar do navegador também fecha.
- Responsivo (celular, tablet e computador), acessível por teclado e respeita a opção de reduzir animações do sistema.
