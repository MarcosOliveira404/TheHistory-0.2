livros.push({
  id: 19,
  titulo: "JavaScript: História, Motor de Execução e Uso na Web",
  categoria: "Programação e Sistemas",
  capa: "capas/JavaScript/JavaScript.jpeg",
  conteudo: `

    <img src="capas/JavaScript/JavaScript.jpeg" alt="Arquitetura do JavaScript, loop de eventos e ecossistema web" class="img-esquerda">

    <!-- ================= CAPÍTULO 01 ================= -->

    <h2>CAPÍTULO 01 — HISTÓRIA, PADRONIZAÇÃO E EVOLUÇÃO</h2>

    <p>
    O JavaScript nasceu em 1995, criado por Brendan Eich em poucos dias para a Netscape, com o objetivo
    de dar interatividade leve a páginas HTML estáticas. A padronização formal pela Ecma International —
    originando a especificação <strong>ECMAScript</strong> — evitou que cada navegador criasse dialetos
    incompatíveis e permitiu que a linguagem amadurecesse de scripts simples até aplicações completas.
    </p>

    <h3>ES6+ e Maturidade da Linguagem</h3>
    <p>
    A partir do ES6/ES2015, o JavaScript incorporou <code>let</code> e <code>const</code>, funções de seta,
    classes, desestruturação, módulos nativos (ESM), <em>Promises</em> e <code>async/await</code>. Em
    paralelo, o ecossistema expandiu-se para o servidor (Node.js, Deno, Bun), ferramentas de build e
    ambientes embarcados.
    </p>

    <h3>Tipagem Dinâmica e Coerção</h3>
    <p>
    A tipagem dinâmica e a coerção implícita de tipos aceleraram prototipagem, mas exigem disciplina em
    sistemas maiores. O uso de igualdade estrita (<code>===</code>), validação de entradas e
    adoção opcional de TypeScript reduzem falhas silenciosas em produção.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 02 ================= -->

    <h2>CAPÍTULO 02 — MOTOR DE EXECUÇÃO, ESCOPO E CLOSURES</h2>

    <p>
    Motores modernos — como V8, SpiderMonkey e JavaScriptCore — compilam o código em etapas (parsing,
    bytecode, otimização JIT e coleta de lixo) para alcançar desempenho elevado sem exigir compilação
    manual prévia do desenvolvedor.
    </p>

    <h3>Escopo, Hoisting e Closures</h3>
    <ul>
      <li><strong>Escopo léxico e de bloco:</strong> <code>let</code> e <code>const</code> respeitam blocos (<code>{}</code>), evitando vazamentos comuns do <code>var</code>.</li>
      <li><strong>Closures:</strong> funções mantêm referência ao escopo onde foram criadas, permitindo encapsulamento de estado e fábricas configuráveis.</li>
      <li><strong><code>this</code> e contexto:</strong> o valor de <code>this</code> depende de como a função é invocada, salvo em funções de seta ou vínculos explícitos.</li>
    </ul>

    <h3>Memória e Garbage Collection</h3>
    <p>
    Referências esquecidas em ouvintes de eventos, caches sem limite ou intervalos não limpos mantêm
    objetos vivos na memória, causando vazamentos mesmo com coleta automática.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 03 ================= -->

    <h2>CAPÍTULO 03 — ASSINCRONICIDADE E EVENT LOOP</h2>

    <p>
    O modelo de execução principal do JavaScript é <em>single-threaded</em>, o que significa que o
    código síncrono ocupa a pilha de chamadas até concluir. Para não travar a interface em operações
    de rede ou disco, o runtime delega tarefas ao ambiente e coordena retornos via <em>event loop</em>.
    </p>

    <h3>Microtarefas e Macrotarefas</h3>
    <p>
    Callbacks de <em>Promises</em> (<code>then</code>/<code>catch</code>/<code>await</code>) entram na fila
    de microtarefas, drenada antes da próxima macrotarefa (como timers e eventos de entrada). Entender
    essa ordem evita condições de corrida sutis em renderização e estado.
    </p>

    <h3>Workers e Paralelismo</h3>
    <p>
    Cálculos pesados — como parser de textos grandes, compressão ou indexação — devem migrar para
    <em>Web Workers</em> ou <em>Worker Threads</em> para preservar a fluidez da UI.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 04 ================= -->

    <h2>CAPÍTULO 04 — DOM, ESTADO E INTERAÇÃO NA INTERFACE</h2>

    <p>
    No navegador, o JavaScript atua como ponte entre dados e documento por meio do DOM. Em um leitor
    ou catálogo, ele gerencia filtros, busca normalizada, paginação por capítulos, sumário lateral e
    persistência local (como temas e preferências).
    </p>

    <h3>Delegação de Eventos e Desempenho</h3>
    <p>
    Em vez de anexar ouvintes individuais a dezenas de itens dinâmicos, a delegação em um contêiner
    pai reduz consumo de memória e simplifica atualizações. Agrupar alterações de DOM e evitar leituras
    forçadas de layout em sequência mantêm a rolagem estável.
    </p>

    <h3>Separação de Responsabilidades</h3>
    <p>
    Manter funções puras para normalização, filtragem e transformação de dados — separadas da
    manipulação direta do DOM — facilita testes e refatorações.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 05 ================= -->

    <h2>CAPÍTULO 05 — MÓDULOS, SEGURANÇA E CONTROVÉRSIAS</h2>

    <p>
    O ecossistema JavaScript reúne vantagens raras e tensões conhecidas: a mesma linguagem roda no
    cliente e no servidor, mas a facilidade de publicar pacotes pequenos já gerou cadeias de
    dependências profundas e debates sobre fadiga de ferramentas.
    </p>

    <h3>Superfície de Ataque e Sanitização</h3>
    <p>
    Inserir HTML dinâmico com <code>innerHTML</code> sem sanitização expõe a aplicação a XSS. Sempre
    que possível, prefira <code>textContent</code>, criação explícita de nós ou sanitizadores auditados.
    </p>

    <h3>Dependências e Simplicidade</h3>
    <p>
    Avaliar se um recurso já existe na plataforma nativa (como <code>fetch</code>, <code>URLSearchParams</code>,
    <code>Intl</code> ou ES Modules) reduz bundle, tempo de parse e risco de supply chain.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 06 ================= -->

    <h2>CAPÍTULO 06 — DIAGNÓSTICO, TESTES E USO PRÁTICO</h2>

    <p>
    Sistemas JavaScript estáveis dependem de tratamento explícito de erros, contratos claros entre
    camadas e telemetria mínima. Falhas silenciosas em promessas não capturadas costumam mascarar
    problemas de rede ou dados inesperados.
    </p>

    <h3>Estratégia de Verificação</h3>
    <p>
    Combine análise estática (<em>linter</em> e tipagem quando aplicável), testes unitários para regras
    de negócio e testes de fluxo em navegador real para validar interações de teclado, foco e
    persistência.
    </p>

    <h3>Manutenção do Acervo</h3>
    <p>
    Documentar convenções de IDs, estruturas de dados e carregamento de scripts garante que novos
    módulos entrem no catálogo sem quebrar filtros, índices ou o leitor.
    </p>

    <hr>

    <!-- ================= CAPÍTULO EXTRA ================= -->

    <h2>CAPÍTULO EXTRA — GLOSSÁRIO, RECURSOS E BOAS PRÁTICAS</h2>

    <table border="1">
      <thead>
        <tr>
          <th>Conceito / API</th>
          <th>Papel Principal</th>
          <th>Nota Crítica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>const</code> / <code>let</code></td>
          <td>Declaração de variáveis com escopo de bloco</td>
          <td><code>const</code> impede reatribuição, não torna objetos imutáveis.</td>
        </tr>
        <tr>
          <td>Event Loop</td>
          <td>Coordena execução síncrona e filas assíncronas</td>
          <td>Bloqueios longos na thread principal congelam eventos e animações.</td>
        </tr>
        <tr>
          <td>ESM (<code>import</code>/<code>export</code>)</td>
          <td>Modularização nativa e explícita de código</td>
          <td>Facilita tree-shaking e clareza de dependências entre arquivos.</td>
        </tr>
        <tr>
          <td><code>textContent</code></td>
          <td>Inserção segura de texto plano no DOM</td>
          <td>Evita execução acidental de marcação ou scripts injetados.</td>
        </tr>
      </tbody>
    </table>

  `
});