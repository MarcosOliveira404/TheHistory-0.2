livros.push({
  id: 16,
  titulo: "CSS: História, Arquitetura e Uso na Web",
  categoria: "Programação e Sistemas",
  capa: "capas/Css/Css.jpeg",
  conteudo: `

    <img src="capas/Css/Css.jpeg" alt="Arquitetura de folhas de estilo CSS, cascata visual e layout web" class="img-esquerda">

    <!-- ================= CAPÍTULO 01 ================= -->

    <h2>CAPÍTULO 01 — HISTÓRIA, EVOLUÇÃO E PADRÕES</h2>

    <p>
    O CSS (<em>Cascading Style Sheets</em>) surgiu para separar a apresentação visual da estrutura de
    documentos HTML. Nos primeiros anos da web, estilização dependia de atributos e tags embutidas —
    como <code>&lt;font&gt;</code> e tabelas de layout —, o que tornava sites pesados, difíceis de manter
    e pouco adaptáveis a diferentes dispositivos. A proposta inicial de Håkon Wium Lie em 1994, seguida
    pela recomendação CSS1 do W3C em 1996, inaugurou o modelo de folhas de estilo em cascata.
    </p>

    <h3>Das Folhas Estáticas ao CSS Modular</h3>
    <p>
    O CSS2 (1998) consolidou posicionamento, tipos de mídia e seletores avançados, mas o salto prático
    ocorreu com a adoção do modelo modular: em vez de uma única versão monolítica, grupos de trabalho
    passaram a evoluir especificações independentes (seletores, cores, animações, variáveis, grid e
    contenimento) sob coordenação contínua do W3C e implementação nos motores de renderização.
    </p>

    <h3>Pré-processadores, Utilitários e Camadas</h3>
    <p>
    Durante a década de 2010, ferramentas como Sass e Less popularizaram variáveis, aninhamento e
    <em>mixins</em> antes de o próprio CSS absorver <em>custom properties</em> (<code>--variavel</code>) e
    aninhamento nativo. Em paralelo, metodologias como BEM, arquitetura por componentes e abordagens
    utilitárias buscaram resolver o mesmo problema: previsibilidade de especificidade em bases grandes.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 02 ================= -->

    <h2>CAPÍTULO 02 — CASCATA, ESPECIFICIDADE E HERANÇA</h2>

    <p>
    Compreender o CSS exige dominar como o navegador resolve conflitos quando múltiplas regras atingem o
    mesmo elemento. A cascata avalia origem (agente de usuário, autor, usuário), importância
    (<code>!important</code>), camadas (<code>@layer</code>), especificidade do seletor e ordem de
    declaração no código.
    </p>

    <h3>Regras Práticas de Controle</h3>
    <ul>
      <li><strong>Cascata e @layer:</strong> camadas explícitas organizam resets, tokens, componentes e utilitários sem disputas de especificidade.</li>
      <li><strong>Especificidade baixa e estável:</strong> evite cadeias longas de seletores ou IDs para estilo, reduzindo regressões em refatorações.</li>
      <li><strong>Herança consciente:</strong> propriedades tipográficas (como <code>font-family</code> e <code>color</code>) fluem pela árvore; bordas, margens e preenchimentos não herdam por padrão.</li>
    </ul>

    <h3>Contextos de Empilhamento e Contenção</h3>
    <p>
    Propriedades como <code>transform</code>, <code>opacity</code> menor que 1, <code>filter</code> e
    <code>isolation: isolate</code> criam novos contextos de empilhamento (<em>stacking contexts</em>),
    afetando <code>z-index</code> e modais muito mais do que a maioria dos projetos prevê.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 03 ================= -->

    <h2>CAPÍTULO 03 — MODELO DE CAIXA E LAYOUT MODERNO</h2>

    <p>
    Todo elemento retangular participa do <em>box model</em> — conteúdo, <em>padding</em>, borda e
    margem. Definir <code>box-sizing: border-box</code> torna o cálculo dimensional previsível ao
    incluir bordas e preenchimentos na largura e altura declaradas.
    </p>

    <h3>Flexbox, Grid e Fluxo</h3>
    <p>
    <strong>Flexbox</strong> resolve alinhamento e distribuição em um eixo (linhas ou colunas), ideal
    para barras de navegação, controles e cartões flexíveis. <strong>CSS Grid</strong> governa grades
    bidimensionais com controle explícito de trilhas, áreas e sobreposições, reduzindo a necessidade de
    contêineres auxiliares.
    </p>

    <h3>Unidades Fluidas e Contêineres</h3>
    <p>
    Funções como <code>clamp()</code>, unidades de <em>viewport</em> dinâmicas e <em>container queries</em>
    (<code>@container</code>) permitem que componentes adaptem seu layout ao espaço real do contêiner
    pai, e não apenas à largura total da janela.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 04 ================= -->

    <h2>CAPÍTULO 04 — TIPOGRAFIA, CORES E TEMAS</h2>

    <p>
    Em sistemas de leitura e documentação, o CSS é o principal instrumento de conforto visual. Escalas
    tipográficas estáveis, altura de linha (<code>line-height</code>) generosa e largura de coluna
    controlada reduzem fadiga ocular em sessões longas.
    </p>

    <h3>Tokens e Modos de Leitura</h3>
    <p>
    Variáveis CSS combinadas a atributos de escopo — como <code>data-tema="branco"</code>,
    <code>sepia</code> ou <code>preto</code> — permitem alternar superfícies, contrastes e destaques
    em tempo real sem duplicar folhas de estilo.
    </p>

    <h3>Espaços de Cor Modernos</h3>
    <p>
    Além de hexadecimal e <code>rgb()</code>, funções como <code>hsl()</code>, <code>oklch()</code> e
    <code>color-mix()</code> facilitam construir paletas perceptual e uniformemente equilibradas entre
    temas claros e escuros.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 05 ================= -->

    <h2>CAPÍTULO 05 — MOVIMENTO, ACESSIBILIDADE E CONTROVÉRSIAS</h2>

    <p>
    Transições e animações em CSS orientam atenção e continuidade espacial, mas perdem valor quando
    atrasam ações básicas ou ignoram preferências sensoriais. Sempre que possível, anime apenas
    <code>transform</code> e <code>opacity</code> para manter a composição leve na GPU.
    </p>

    <h3>Debates Recorrentes de Arquitetura</h3>
    <p>
    A comunidade discute há anos o equilíbrio entre CSS em componentes isolados, CSS-in-JS em tempo de
    execução e classes utilitárias. Soluções em runtime costumam cobrar custo de CPU e tamanho de
    bundle, enquanto CSS estático ou escopado por build tende a oferecer melhor desempenho inicial.
    </p>

    <h3>Movimento Reduzido e Foco</h3>
    <p>
    Respeitar <code>@media (prefers-reduced-motion: reduce)</code> e estilizar <code>:focus-visible</code>
    com contraste claro protege usuários sensíveis a deslocamentos e garante navegação por teclado
    inequívoca.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 06 ================= -->

    <h2>CAPÍTULO 06 — DESEMPENHO, MANUTENÇÃO E USO PRÁTICO</h2>

    <p>
    Em produção, a eficiência do CSS passa por evitar regras excessivamente genéricas em árvores
    enormes, eliminar estilos mortos e reduzir o bloqueio de primeira renderização. Dividir regras
    por contexto (base, leitor, temas) facilita auditorias e testes visuais.
    </p>

    <h3>Compatibilidade Progressiva</h3>
    <p>
    Use <code>@supports</code> para ativar recursos recentes (como subgrid ou propriedades de
    ancoragem) mantendo fallbacks funcionais em navegadores mais antigos.
    </p>

    <h3>Governança do Acervo</h3>
    <p>
    Documentar convenções de nomenclatura, limites de <code>z-index</code> e tokens de espaçamento
    impede que o arquivo de estilos vire um depósito de sobrescritas emergenciais.
    </p>

    <hr>

    <!-- ================= CAPÍTULO EXTRA ================= -->

    <h2>CAPÍTULO EXTRA — GLOSSÁRIO, RECURSOS E BOAS PRÁTICAS</h2>

    <table border="1">
      <thead>
        <tr>
          <th>Recurso / Conceito</th>
          <th>Aplicação Principal</th>
          <th>Nota Crítica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>--variavel</code></td>
          <td>Tokens de tema, espaçamento e tipografia</td>
          <td>Respeita a cascata e pode ser redefinida por escopo ou mídia.</td>
        </tr>
        <tr>
          <td><code>@layer</code></td>
          <td>Ordenação explícita de camadas da cascata</td>
          <td>Evita disputas de especificidade entre bases e componentes.</td>
        </tr>
        <tr>
          <td><code>Grid</code> / <code>Flexbox</code></td>
          <td>Layouts bidimensionais e alinhamento em eixo</td>
          <td>Escolha conforme a relação entre linhas e colunas do componente.</td>
        </tr>
        <tr>
          <td><code>:focus-visible</code></td>
          <td>Indicador de foco para teclado e leitores</td>
          <td>Nunca remova o foco sem substituto de alto contraste.</td>
        </tr>
      </tbody>
    </table>

  `
});