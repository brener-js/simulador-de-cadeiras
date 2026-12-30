<div align="center">
  <img src="assets/brener-head.png" alt="Brener Silva" width="88" />
  <h1>Simulador de Matrícula · UFC</h1>
  <p>
    Simulador de matrícula e grade de horários com estética editorial limpa para planejar disciplinas de segunda a sexta e identificar conflitos de horário em tempo real.
  </p>
  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-191919?style=flat-square&logo=javascript&logoColor=F7DF1E" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Zero_Depend%C3%AAncias-2F6849?style=flat-square" alt="Zero Dependências" />
  </p>
</div>

---

## Sobre o projeto

O **Simulador de Matrícula · UFC** foi criado para facilitar o planejamento semestral de matrícula. Em uma única tela limpa e responsiva, você adiciona suas disciplinas, alterna entre formatos de carga horária e visualiza instantaneamente qualquer choque na grade semanal.

A identidade visual segue a linguagem editorial estilo **Notion** (papel quente `#FAF8F5`, grid quadriculado sutil, cartões brancos com bordas suaves e etiquetas em tons pastéis), baseada no portfólio de [Brener Silva](https://portfolio-brener-s.vercel.app/).

## Funcionalidades

- **Grade semanal completa (Segunda a Sexta)**: faixas de `08:00–10:00`, `10:00–12:00`, `14:00–16:00`, `16:00–18:00`, `18:00–20:00` e `20:00–22:00`.
- **Dois formatos de disciplina**:
  - **2 dias (2h + 2h)**: escolha 2 dias da semana com o mesmo horário ou marque *Horários diferentes em cada dia*.
  - **1 dia (4h seguidas)**: escolha 1 dia e um bloco contínuo (`08:00–12:00`, `14:00–18:00` ou `18:00–22:00`).
- **Verificação de conflitos em tempo real**:
  - Pré-aviso no próprio modal de cadastro/edição caso o horário já esteja ocupado.
  - Destaque visual em coral na célula conflitante e na lista lateral.
  - Banner clicável abaixo da grade para localizar rapidamente cada conflito.
  - Toast de feedback com barra de countdown indicando se a grade está sem choques ou com conflitos.
- **Simulação flexível**: ative ou oculte cadeiras pelo checkbox sem precisar excluí-las, clique em qualquer horário vazio da tabela para preencher rapidamente ou carregue uma grade de exemplo.
- **Persistência e exportação**: salva automaticamente no `localStorage` do navegador e conta com layout otimizado para **Imprimir / Salvar em PDF**.

## Estrutura de arquivos

```text
simulador-cadeiras-ufc/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── assets/
    └── brener-head.png
```

## Como rodar localmente

Por ser um projeto 100% estático (HTML, CSS e JavaScript puro), não requer instalação de dependências ou etapa de build:

1. Clone ou baixe o repositório.
2. Abra o arquivo `index.html` diretamente no navegador **ou** suba um servidor local simples:

```bash
python -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Deploy

Você pode publicar gratuitamente em segundos na **Vercel**, **Netlify** ou **GitHub Pages** apontando diretamente para a raiz do repositório (sem comando de build).

---

## Créditos

<table>
  <tr>
    <td align="center" width="96">
      <a href="https://portfolio-brener-s.vercel.app/">
        <img src="assets/brener-head.png" width="64" alt="Brener Silva" />
      </a>
    </td>
    <td>
      <strong>Desenvolvido por <a href="https://portfolio-brener-s.vercel.app/">Brener Silva ↗</a></strong><br />
      Confira mais projetos e estudos de caso em <a href="https://portfolio-brener-s.vercel.app/">portfolio-brener-s.vercel.app</a>.
    </td>
  </tr>
</table>
