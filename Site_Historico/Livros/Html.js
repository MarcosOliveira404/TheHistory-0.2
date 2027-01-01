livros.push({
  id: 14,
  titulo: "HTML: Estrutura, Semântica e Acessibilidade Web",
  categoria: "Programação e Sistemas",
  capa: "capas/HTML/Html.jpeg",
  conteudo: `

    <img src="capas/HTML/Html.jpeg" alt="Arquitetura de documentos HTML, elementos semânticos e acessibilidade web" class="img-esquerda">

    <!-- ================= CAPÍTULO 01 ================= -->

    <h2>CAPÍTULO 01 — ORIGEM, ESPECIFICAÇÃO E ANATOMIA</h2>

    <p>
    O HTML (<em>HyperText Markup Language</em>) é a linguagem de marcação base da web — composta por
    elementos estruturais (como cabeçalhos, seções, listas, tabelas, formulários e mídia) e atributos
    que definem comportamento, metadados e relações entre documentos. Criado no início da década de 1990
    no CERN por Tim Berners-Lee para vincular documentos científicos por hipertexto, o padrão evoluiu de
    especificações iniciais até o HTML vivo mantido pelo WHATWG, em diálogo contínuo com recomendações
    de interoperabilidade do W3C.
    </p>

    <h3>Declaração, Raiz e Cabeçalho</h3>
    <p>
    Todo documento moderno abre com <code>&lt;!DOCTYPE html&gt;</code> para ativar o modo padrão
    (<em>standards mode</em>) dos navegadores, evitando emulações legadas imprevisíveis. O elemento
    <code>&lt;html lang="pt-BR"&gt;</code> orienta leitores de tela, corretores ortográficos e motores de
    tradução, enquanto <code>&lt;head&gt;</code> concentra codificação (<code>UTF-8</code>),
    <code>viewport</code>, título, ícones e folhas de estilo.
    </p>

    <h3>Árvore DOM e Fluxo Normal</h3>
    <p>
    Durante a leitura progressiva, o <em>parser</em> constrói o DOM (<em>Document Object Model</em>) e o
    <em>render tree</em>. Elementos de bloco organizam o fluxo vertical e seções macro; elementos em linha
    compõem frases, ênfases e controles sem quebrar o parágrafo, respeitando o modelo de caixa e o foco
    de teclado.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 02 ================= -->

    <h2>CAPÍTULO 02 — SEMÂNTICA, LANDMARKS E HIERARQUIA</h2>

    <p>
    A semântica em HTML comunica o papel funcional de cada bloco antes mesmo de qualquer CSS ou JavaScript.
    Em vez de empilhar <code>&lt;div&gt;</code> genéricos, o uso de elementos descritivos melhora a
    manutenção do código, a indexação e a navegação por atalhos em tecnologias assistivas.
    </p>

    <h3>Regiões Estruturais e Títulos</h3>
    <ul>
      <li><strong>&lt;header&gt;:</strong> cabeçalho introdutório de documento ou seção, reunindo marca, título e navegação inicial.</li>
      <li><strong>&lt;nav&gt;:</strong> conjunto relevante de links de navegação; quando houver mais de um, diferencie com rótulo acessível.</li>
      <li><strong>&lt;main&gt;:</strong> conteúdo principal e único da página, evitando duplicação de regiões dominantes.</li>
      <li><strong>&lt;article&gt; e &lt;section&gt;:</strong> <code>&lt;article&gt;</code> representa unidade autocontida (como um verbete ou capítulo); <code>&lt;section&gt;</code> agrupa conteúdo temático com cabeçalho.</li>
      <li><strong>&lt;aside&gt; e &lt;footer&gt;:</strong> notas complementares, sumários ou rodapés com autoria, licenças e links institucionais.</li>
    </ul>

    <h3>Controles de Leitura e Divisores</h3>
    <p>
    A progressão de títulos (<code>&lt;h2&gt;</code> a <code>&lt;h6&gt;</code> dentro do corpo do artigo)
    estrutura índices automáticos, enquanto <code>&lt;hr&gt;</code> marca transições temáticas e
    <code>&lt;details&gt;</code>/<code>&lt;summary&gt;</code> permitem divulgações nativas sem scripts
    extras.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 03 ================= -->

    <h2>CAPÍTULO 03 — TEXTO, MÍDIA, TABELAS E DADOS</h2>

    <p>
    Conteúdo técnico exige precisão tipográfica e mídia responsável. Elementos de texto distinguem
    citações (<code>&lt;blockquote&gt;</code>), abreviações (<code>&lt;abbr&gt;</code>), trechos de
    código (<code>&lt;code&gt;</code>, <code>&lt;pre&gt;</code>) e amostras de saída
    (<code>&lt;samp&gt;</code>), preservando o significado original.
    </p>

    <h3>Imagens Responsivas e Figuras</h3>
    <p>
    <code>&lt;picture&gt;</code> e <code>srcset</code> permitem entregar resoluções e formatos adequados a
    cada densidade de tela, reduzindo consumo de banda. O par <code>&lt;figure&gt;</code> e
    <code>&lt;figcaption&gt;</code> vincula diagramas, capturas e ilustrações às suas legendas.
    </p>

    <h3>Tabelas e Metadados Estruturados</h3>
    <p>
    Tabelas devem guardar apenas dados tabulares, com <code>&lt;caption&gt;</code>,
    <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code> e atributos <code>scope</code>. Em páginas
    institucionais ou educacionais, atributos de microdados ou JSON-LD complementam a leitura semântica
    sem substituir a marcação visível.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 04 ================= -->

    <h2>CAPÍTULO 04 — FORMULÁRIOS, VALIDAÇÃO E INTERAÇÃO</h2>

    <p>
    Formulários concentram a troca de dados entre usuário e aplicação. Vincular cada campo a um
    <code>&lt;label for="..."&gt;</code> garante clique ampliado e leitura correta do propósito do campo,
    enquanto <code>&lt;fieldset&gt;</code> e <code>&lt;legend&gt;</code> agrupam conjuntos relacionados
    (como opções de envio ou preferências).
    </p>

    <h3>Tipos Nativos e Autocomplete</h3>
    <p>
    Tipos como <code>email</code>, <code>url</code>, <code>number</code>, <code>date</code> e
    <code>search</code> acionam teclados especializados em dispositivos móveis e oferecem validação
    inicial do navegador. O atributo <code>autocomplete</code> acelera o preenchimento e reduz erros de
    digitação.
    </p>

    <h3>Restrições e Feedback</h3>
    <p>
    Atributos declarativos (<code>required</code>, <code>minlength</code>, <code>pattern</code>)
    estabelecem a primeira barreira de consistência, mas a validação no servidor continua obrigatória
    para segurança e integridade de dados.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 05 ================= -->

    <h2>CAPÍTULO 05 — ACESSIBILIDADE, ARIA E PADRÕES WCAG</h2>

    <p>
    Acessibilidade web não é camada cosmética posterior: começa na escolha de elementos nativos que já
    expõem papéis, estados e navegação por teclado sem esforço extra. Quando um componente exige
    interação complexa, o padrão WAI-ARIA complementa o DOM.
    </p>

    <h3>Controvérsias e Limites do ARIA</h3>
    <p>
    A primeira regra do ARIA é não usá-lo quando um elemento HTML nativo resolve o caso — por exemplo,
    <code>&lt;button&gt;</code> em vez de <code>&lt;div role="button"&gt;</code>. Atributos incorretos ou
    desatualizados podem ocultar controles ou gerar anúncios redundantes em leitores de tela.
    </p>

    <h3>Foco, Contraste e Regiões Vivas</h3>
    <p>
    A partir das diretrizes de acessibilidade (WCAG), estados de foco visíveis, ordem lógica de
    tabulação, textos alternativos precisos e regiões <code>aria-live</code> para mensagens dinâmicas
    sustentam o uso contínuo por pessoas com deficiência visual, motora ou cognitiva.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 06 ================= -->

    <h2>CAPÍTULO 06 — DESEMPENHO, SEGURANÇA E MANUTENÇÃO</h2>

    <p>
    O carregamento eficiente de um documento HTML depende da ordem de recursos, do tamanho do payload e
    do bloqueio de renderização. Scripts não críticos devem usar <code>defer</code> ou
    <code>type="module"</code>, e imagens fora da dobra podem adotar <code>loading="lazy"</code> com
    dimensões declaradas para evitar deslocamento de layout (CLS).
    </p>

    <h3>Prevenção de XSS e Sanitização</h3>
    <p>
    Em sistemas que injetam HTML dinamicamente — como leitores de acervo ou editores —, entradas não
    confiáveis devem passar por codificação de contexto ou sanitização rigorosa para impedir
    <em>Cross-Site Scripting</em> (XSS) e sequestro de DOM.
    </p>

    <h3>Auditoria Contínua</h3>
    <p>
    Validação sintática, testes com teclado e inspeção periódica em leitores de tela mantêm o acervo
    legível à medida que navegadores, telas e requisitos editoriais evoluem.
    </p>

    <hr>

    <!-- ================= CAPÍTULO EXTRA ================= -->

    <h2>CAPÍTULO EXTRA — GLOSSÁRIO, ELEMENTOS E BOAS PRÁTICAS</h2>

    <table border="1">
      <thead>
        <tr>
          <th>Elemento / Conceito</th>
          <th>Função Principal</th>
          <th>Nota Crítica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>&lt;main&gt;</code></td>
          <td>Delimita o conteúdo central exclusivo do documento</td>
          <td>Evite múltiplos <code>&lt;main&gt;</code> visíveis na mesma árvore.</td>
        </tr>
        <tr>
          <td><code>alt</code></td>
          <td>Texto alternativo descritivo para <code>&lt;img&gt;</code></td>
          <td>Deve ser vazio (<code>alt=""</code>) apenas em imagens decorativas.</td>
        </tr>
        <tr>
          <td><code>&lt;label&gt;</code></td>
          <td>Associa rótulo textual a controle de formulário</td>
          <td>Melhora acessibilidade e área de toque sem depender de placeholder.</td>
        </tr>
        <tr>
          <td>ARIA</td>
          <td>Vocabulário de papéis, estados e propriedades</td>
          <td>Não substitui HTML semântico; use apenas quando necessário.</td>
        </tr>
      </tbody>
    </table>

  `
});