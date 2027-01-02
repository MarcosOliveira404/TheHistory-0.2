livros.push({
  id: 14,
  titulo: "Fase 1: Fundamentos do HTML (Livro Didático)",
  categoria: "Programação e Sistemas",
  capa: "capas/HTML/Html.jpeg",
  conteudo: `

    <img src="capas/HTML/Html.jpeg" alt="Estrutura do documento HTML, hierarquia semântica, mídia e tabelas" class="img-esquerda">

    <p>
    Bem-vindo à <strong>Fase 1</strong> da sua formação web. Antes de cores, animações ou lógica de
    programação, você precisa dominar a estrutura. O HTML (<em>HyperText Markup Language</em>) não é
    uma linguagem de programação — é uma linguagem de marcação que diz ao navegador o que cada parte
    do conteúdo significa.
    </p>

    <p>
    Ao final deste capítulo, você será capaz de escrever documentos HTML válidos, acessíveis,
    responsivos e semanticamente sólidos do zero.
    </p>

    <hr>

    <!-- ================= CAPÍTULO 01 ================= -->

    <h2>CAPÍTULO 1 — ANATOMIA DO DOCUMENTO HTML</h2>

    <p>
    Todo documento HTML5 segue um esqueleto mínimo que garante que o navegador entre no modo padrão
    de renderização, entenda os caracteres e adapte a leitura às telas.
    </p>

    <pre class="html-code-box"><code><span class="punct">&lt;!</span><span class="tag-name">DOCTYPE html</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">html</span> <span class="attr-name">lang</span><span class="punct">=</span><span class="attr-val">"pt-BR"</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">head</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">charset</span><span class="punct">=</span><span class="attr-val">"UTF-8"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"viewport"</span> <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"width=device-width, initial-scale=1.0"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">title</span><span class="punct">&gt;</span><span class="text-val">Guia de HTML — Capítulo 1</span><span class="punct">&lt;/</span><span class="tag-name">title</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">head</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">body</span><span class="punct">&gt;</span>
  <span class="comment">&lt;!-- Conteúdo visível da página --&gt;</span><span class="punct">&lt;/</span><span class="tag-name">body</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">html</span><span class="punct">&gt;</span></code></pre>

    <h3>Elementos essenciais da anatomia</h3>
    <ul>
      <li><code class="html-tag">&lt;!DOCTYPE html&gt;</code>: Não é uma tag HTML, mas uma instrução de preâmbulo. Ela ativa o <em>standards mode</em> (modo padrão) nos navegadores, evitando que eles usem o <em>quirks mode</em> (modo de compatibilidade legado que quebra layouts modernos).</li>
      <li><code class="html-tag">&lt;html&gt;</code>: A raiz (<em>root element</em>) da árvore DOM. O atributo <span class="html-attr">lang="pt-BR"</span> ajuda leitores de tela, mecanismos de busca e tradutores automáticos a escolherem a pronúncia e o dicionário corretos.</li>
      <li><code class="html-tag">&lt;head&gt;</code>: Metadados do documento. Nada aqui aparece diretamente na área de leitura da página (exceto o título na aba/histórico), mas tudo aqui governa codificação, SEO, viewport, ícones e folhas de estilo.</li>
      <li><code class="html-tag">&lt;meta <span class="html-attr">charset="UTF-8"</span>&gt;</code>: Define a codificação de caracteres como UTF-8. Sem ela, acentos (ç, ã, é) e emojis podem virar símbolos corrompidos (<em>mojibake</em>). Deve ficar o mais alto possível dentro do <code class="html-tag">&lt;head&gt;</code>.</li>
      <li><code class="html-tag">&lt;meta <span class="html-attr">name="viewport"</span> <span class="html-attr">content="width=device-width, initial-scale=1.0"</span>&gt;</code>: Essencial para responsividade. Diz ao navegador móvel para não simular uma tela desktop encolhida e iniciar com escala 1.0.</li>
      <li><code class="html-tag">&lt;title&gt;</code>: Define o título da aba, favorito e resultado de busca. Deve ser curto, descritivo e único por página.</li>
    </ul>

    <p>
    <strong>Nota didática:</strong> Evite usar <code class="html-tag">&lt;meta <span class="html-attr">user-scalable=no</span>&gt;</code> ou
    <span class="html-attr">maximum-scale=1.0</span> no viewport — bloquear o zoom prejudica pessoas com baixa
    visão e viola boas práticas de acessibilidade.
    </p>

    <hr>

    <h1> HIERARQUIA E TEXTO</h1>

    <p>
    A tipografia em HTML funciona como um índice de livro: títulos definem a arquitetura lógica, e
    parágrafos/blocos carregam o discurso.
    </p>

    <h3>Cabeçalhos (<code class="html-tag">&lt;h1&gt;</code>–<code class="html-tag">&lt;h6&gt;</code>) e parágrafos (<code class="html-tag">&lt;p&gt;</code>)</h3>
    <ul>
      <li><code class="html-tag">&lt;h1&gt;</code> a <code class="html-tag">&lt;h6&gt;</code>: Representam seis níveis de importância. Use apenas um <code class="html-tag">&lt;h1&gt;</code> principal por página (ou contexto documental claro) e não pule níveis arbitrariamente (ex.: ir de <code class="html-tag">&lt;h1&gt;</code> direto para <code class="html-tag">&lt;h4&gt;</code> apenas para diminuir a fonte; para isso, usa-se CSS).</li>
      <li><code class="html-tag">&lt;p&gt;</code>: Define um bloco de parágrafo. Navegadores adicionam margens verticais padrão entre parágrafos.</li>
    </ul>

    <h3>Ênfase visual vs. semântica</h3>
    <table border="1">
      <thead>
        <tr>
          <th>Tag</th>
          <th>Papel</th>
          <th>Quando usar</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code class="html-tag">&lt;strong&gt;</code></td>
          <td>Importância forte (semântica)</td>
          <td>Alertas, termos críticos, conclusões</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;b&gt;</code></td>
          <td>Destaque tipográfico neutro</td>
          <td>Nomes de produtos, palavras-chave em verbetes sem aumentar importância</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;em&gt;</code></td>
          <td>Ênfase de entonação (semântica)</td>
          <td>Mudança de sentido na frase</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;i&gt;</code></td>
          <td>Voz alternativa / convenção tipográfica</td>
          <td>Termos em latim, nomes científicos, pensamentos</td>
        </tr>
      </tbody>
    </table>

    <h3>Quebras, divisores, citações e código</h3>
    <ul>
      <li><code class="html-tag">&lt;br&gt;</code>: Quebra de linha forçada dentro de um bloco (ex.: endereços ou estrofes). Nunca use <code class="html-tag">&lt;br&gt;</code><code class="html-tag">&lt;br&gt;</code> para criar espaço entre parágrafos.</li>
      <li><code class="html-tag">&lt;hr&gt;</code>: Mudança temática entre seções (ex.: transição de cena ou encerramento de um bloco).</li>
      <li><code class="html-tag">&lt;blockquote&gt;</code>: Citação longa em bloco. Pode receber o atributo <span class="html-attr">cite="URL"</span> para indicar a fonte.</li>
      <li><code class="html-tag">&lt;pre&gt;</code>: Preserva espaços em branco, tabulações e quebras de linha exatamente como digitados.</li>
      <li><code class="html-tag">&lt;code&gt;</code>: Marca um trecho curto de código inline (ex.: <code>document.title</code>). Para blocos de código multilinha, combine <code class="html-tag">&lt;pre&gt;</code><code class="html-tag">&lt;code&gt;</code>...<code class="html-tag">&lt;/code&gt;</code><code class="html-tag">&lt;/pre&gt;</code>.</li>
    </ul>

    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">article</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">h1</span><span class="punct">&gt;</span><span class="text-val">Arquitetura da Informação</span><span class="punct">&lt;/</span><span class="tag-name">h1</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">A clareza começa com </span><span class="punct">&lt;</span><span class="tag-name">strong</span><span class="punct">&gt;</span><span class="text-val">hierarquia real</span><span class="punct">&lt;/</span><span class="tag-name">strong</span><span class="punct">&gt;</span><span class="text-val">, não com tamanho de fonte.</span><span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">Na botânica, usa-se </span><span class="punct">&lt;</span><span class="tag-name">i</span><span class="punct">&gt;</span><span class="text-val">Coffea arabica</span><span class="punct">&lt;/</span><span class="tag-name">i</span><span class="punct">&gt;</span><span class="text-val">; já em leitura crítica, </span><span class="punct">&lt;</span><span class="tag-name">em</span><span class="punct">&gt;</span><span class="text-val">você</span><span class="punct">&lt;/</span><span class="tag-name">em</span><span class="punct">&gt;</span><span class="text-val"> decide o foco.</span><span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">hr</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">blockquote</span> <span class="attr-name">cite</span><span class="punct">=</span><span class="attr-val">"https://developer.mozilla.org/"</span><span class="punct">&gt;</span>
    <span class="text-val">HTML semântico melhora acessibilidade, manutenibilidade e indexação.</span>
  <span class="punct">&lt;/</span><span class="tag-name">blockquote</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">pre</span><span class="punct">&gt;&lt;</span><span class="tag-name">code</span><span class="punct">&gt;</span><span class="punct">&amp;lt;</span><span class="tag-name">p</span><span class="punct">&amp;gt;</span><span class="text-val">Exemplo literal</span><span class="punct">&amp;lt;/</span><span class="tag-name">p</span><span class="punct">&amp;gt;</span><span class="punct">&lt;/</span><span class="tag-name">code</span><span class="punct">&gt;&lt;/</span><span class="tag-name">pre</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">article</span><span class="punct">&gt;</span></code></pre>

    <hr>

    <h1>LISTAS E NAVEGAÇÃO</h1>

    <p>
    Listas organizam coleções; links (<code class="html-tag">&lt;a&gt;</code>) conectam documentos e seções.
    </p>

    <h3>Tipos de listas</h3>
    <ul>
      <li><code class="html-tag">&lt;ul&gt;</code> + <code class="html-tag">&lt;li&gt;</code>: Lista não ordenada (itens sem sequência obrigatória).</li>
      <li><code class="html-tag">&lt;ol&gt;</code> + <code class="html-tag">&lt;li&gt;</code>: Lista ordenada (passos, rankings, receitas onde a ordem importa). Suporta <span class="html-attr">start</span> e <span class="html-attr">reversed</span>.</li>
      <li><code class="html-tag">&lt;dl&gt;</code> + <code class="html-tag">&lt;dt&gt;</code> + <code class="html-tag">&lt;dd&gt;</code>: Lista de descrição (glossários, metadados, pares chave-valor). Um <code class="html-tag">&lt;dt&gt;</code> pode ter um ou mais <code class="html-tag">&lt;dd&gt;</code>.</li>
    </ul>

    <h3>Hiperligações (<code class="html-tag">&lt;a <span class="html-attr">href</span>&gt;</code>)</h3>
    <ul>
      <li><strong>Âncoras internas:</strong> <code class="html-tag">&lt;a <span class="html-attr">href="#tabela-dados"</span>&gt;</code>Ir para a tabela<code class="html-tag">&lt;/a&gt;</code> navega até um elemento com <span class="html-attr">id="tabela-dados"</span>.</li>
      <li><strong>E-mail (mailto:):</strong> <code class="html-tag">&lt;a <span class="html-attr">href="mailto:contato@exemplo.com?subject=Duvida"</span>&gt;</code>Enviar e-mail<code class="html-tag">&lt;/a&gt;</code> abre o cliente de e-mail padrão (lembre-se de que bots podem coletar endereços públicos).</li>
      <li><strong>Links externos seguros (<span class="html-attr">rel="noopener noreferrer"</span>):</strong> Ao usar <span class="html-attr">target="_blank"</span>, inclua <code>noopener</code> (impede que a nova aba acesse <code>window.opener</code>) e <code>noreferrer</code> (evita vazar o <em>Referer</em> e reforça o isolamento em navegadores antigos).</li>
    </ul>

    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">nav</span> <span class="attr-name">aria-label</span><span class="punct">=</span><span class="attr-val">"Navegação do capítulo"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">ul</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">li</span><span class="punct">&gt;&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"#anatomia"</span><span class="punct">&gt;</span><span class="text-val">Anatomia</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;&lt;/</span><span class="tag-name">li</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">li</span><span class="punct">&gt;&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"#midia"</span><span class="punct">&gt;</span><span class="text-val">Mídia básica</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;&lt;/</span><span class="tag-name">li</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">li</span><span class="punct">&gt;&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"https://html.spec.whatwg.org/"</span> <span class="attr-name">target</span><span class="punct">=</span><span class="attr-val">"_blank"</span> <span class="attr-name">rel</span><span class="punct">=</span><span class="attr-val">"noopener noreferrer"</span><span class="punct">&gt;</span><span class="text-val">Especificação WHATWG</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;&lt;/</span><span class="tag-name">li</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">ul</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">nav</span><span class="punct">&gt;&lt;</span><span class="tag-name">dl</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">dt</span><span class="punct">&gt;</span><span class="text-val">DOM</span><span class="punct">&lt;/</span><span class="tag-name">dt</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">dd</span><span class="punct">&gt;</span><span class="text-val">Representação em árvore do documento manipulável por scripts.</span><span class="punct">&lt;/</span><span class="tag-name">dd</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">dt</span><span class="punct">&gt;</span><span class="text-val">Contato</span><span class="punct">&lt;/</span><span class="tag-name">dt</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">dd</span><span class="punct">&gt;&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"mailto:suporte@exemplo.com"</span><span class="punct">&gt;</span><span class="text-val">suporte@exemplo.com</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;&lt;/</span><span class="tag-name">dd</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">dl</span><span class="punct">&gt;</span></code></pre>

    <hr>

    <h1>MÍDIA BÁSICA</h1>

    <p>
    Incorporar imagens, áudio e vídeo exige prever falhas de rede, largura de banda e acessibilidade
    auditiva/visual.
    </p>

    <h3>Imagens (<code class="html-tag">&lt;img&gt;</code>)</h3>
    <ul>
      <li><span class="html-attr">src</span>: Caminho ou URL da imagem.</li>
      <li><span class="html-attr">alt</span>: Texto alternativo obrigatório na prática editorial. Se a imagem for informativa, descreva o conteúdo relevante; se for puramente decorativa, use <span class="html-attr">alt=""</span> para que leitores de tela a ignorem.</li>
      <li><span class="html-attr">loading</span>: Aceita <code>eager</code> (padrão) ou <code>lazy</code> (adia o carregamento até perto da viewport). Evite <span class="html-attr">loading="lazy"</span> na imagem principal acima da dobra (LCP) para não atrasar a primeira renderização útil.</li>
    </ul>

    <h3>Áudio e vídeo (<code class="html-tag">&lt;audio&gt;</code>, <code class="html-tag">&lt;video&gt;</code>, <code class="html-tag">&lt;track&gt;</code>)</h3>
    <ul>
      <li>Ambos aceitam múltiplos <code class="html-tag">&lt;source&gt;</code> para formatos alternativos e um texto de fallback ao final.</li>
      <li><code class="html-tag">&lt;track&gt;</code>: Fornece legendas (<span class="html-attr">kind="captions"</span> ou <span class="html-attr">subtitles"</span>), descrições ou capítulos em formato WebVTT (.vtt), com <span class="html-attr">srclang</span> e <span class="html-attr">label</span>.</li>
      <li>Em <code class="html-tag">&lt;video&gt;</code>, use <span class="html-attr">controls</span> para dar controle ao usuário e <span class="html-attr">poster</span> para a imagem de capa.</li>
    </ul>

    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">figure</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"midia"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">img</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"diagrama-rede.png"</span> <span class="attr-name">alt</span><span class="punct">=</span><span class="attr-val">"Cliente enviando requisição HTTP para servidor e recebendo HTML"</span> <span class="attr-name">loading</span><span class="punct">=</span><span class="attr-val">"lazy"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">figcaption</span><span class="punct">&gt;</span><span class="text-val">Fluxo básico de entrega de um documento.</span><span class="punct">&lt;/</span><span class="tag-name">figcaption</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">figure</span><span class="punct">&gt;&lt;</span><span class="tag-name">audio</span> <span class="attr-name">controls</span> <span class="attr-name">preload</span><span class="punct">=</span><span class="attr-val">"metadata"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">source</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"aula-01.ogg"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"audio/ogg"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">source</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"aula-01.mp3"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"audio/mpeg"</span><span class="punct">&gt;</span>
  <span class="text-val">Seu navegador não suporta reprodução de áudio.</span><span class="punct">&lt;/</span><span class="tag-name">audio</span><span class="punct">&gt;&lt;</span><span class="tag-name">video</span> <span class="attr-name">controls</span> <span class="attr-name">preload</span><span class="punct">=</span><span class="attr-val">"metadata"</span> <span class="attr-name">poster</span><span class="punct">=</span><span class="attr-val">"capa-aula.jpg"</span> <span class="attr-name">width</span><span class="punct">=</span><span class="attr-val">"640"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">source</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"aula-01.mp4"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"video/mp4"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">track</span> <span class="attr-name">kind</span><span class="punct">=</span><span class="attr-val">"captions"</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"legendas-pt.vtt"</span> <span class="attr-name">srclang</span><span class="punct">=</span><span class="attr-val">"pt"</span> <span class="attr-name">label</span><span class="punct">=</span><span class="attr-val">"Português"</span> <span class="attr-name">default</span><span class="punct">&gt;</span>
  <span class="text-val">Seu navegador não suporta reprodução de vídeo.</span><span class="punct">&lt;/</span><span class="tag-name">video</span><span class="punct">&gt;</span></code></pre>

    <hr>

    <h1>TABELAS DE DADOS</h1>

    <p>
    Tabelas existem para dados tabulares (linhas e colunas cruzadas), nunca para criar layouts de
    página.
    </p>

    <h3>Estrutura semântica</h3>
    <ul>
      <li><code class="html-tag">&lt;caption&gt;</code>: Título descritivo da tabela (deve ser o primeiro filho de <code class="html-tag">&lt;table&gt;</code>).</li>
      <li><code class="html-tag">&lt;thead&gt;</code>: Agrupa o cabeçalho.</li>
      <li><code class="html-tag">&lt;tbody&gt;</code>: Agrupa o corpo principal (pode haver mais de um <code class="html-tag">&lt;tbody&gt;</code>).</li>
      <li><code class="html-tag">&lt;tfoot&gt;</code>: Agrupa totais ou resumos.</li>
      <li><code class="html-tag">&lt;tr&gt;</code>: Linha da tabela.</li>
      <li><code class="html-tag">&lt;th&gt;</code> com <span class="html-attr">scope</span>: Célula de cabeçalho. Use <span class="html-attr">scope="col"</span> para cabeçalhos de coluna e <span class="html-attr">scope="row"</span> para cabeçalhos de linha.</li>
      <li><code class="html-tag">&lt;td&gt;</code>: Célula de dado.</li>
    </ul>

    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">table</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"tabela-dados"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">caption</span><span class="punct">&gt;</span><span class="text-val">Resumo de carga por módulo (Fase 1)</span><span class="punct">&lt;/</span><span class="tag-name">caption</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">thead</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">tr</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">th</span> <span class="attr-name">scope</span><span class="punct">=</span><span class="attr-val">"col"</span><span class="punct">&gt;</span><span class="text-val">Módulo</span><span class="punct">&lt;/</span><span class="tag-name">th</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">th</span> <span class="attr-name">scope</span><span class="punct">=</span><span class="attr-val">"col"</span><span class="punct">&gt;</span><span class="text-val">Aulas</span><span class="punct">&lt;/</span><span class="tag-name">th</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">th</span> <span class="attr-name">scope</span><span class="punct">=</span><span class="attr-val">"col"</span><span class="punct">&gt;</span><span class="text-val">Carga (h)</span><span class="punct">&lt;/</span><span class="tag-name">th</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">tr</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">thead</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">tbody</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">tr</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">th</span> <span class="attr-name">scope</span><span class="punct">=</span><span class="attr-val">"row"</span><span class="punct">&gt;</span><span class="text-val">Anatomia e Texto</span><span class="punct">&lt;/</span><span class="tag-name">th</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">td</span><span class="punct">&gt;</span><span class="text-val">4</span><span class="punct">&lt;/</span><span class="tag-name">td</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">td</span><span class="punct">&gt;</span><span class="text-val">3</span><span class="punct">&lt;/</span><span class="tag-name">td</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">tr</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">tr</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">th</span> <span class="attr-name">scope</span><span class="punct">=</span><span class="attr-val">"row"</span><span class="punct">&gt;</span><span class="text-val">Mídia e Tabelas</span><span class="punct">&lt;/</span><span class="tag-name">th</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">td</span><span class="punct">&gt;</span><span class="text-val">3</span><span class="punct">&lt;/</span><span class="tag-name">td</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">td</span><span class="punct">&gt;</span><span class="text-val">2</span><span class="punct">&lt;/</span><span class="tag-name">td</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">tr</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">tbody</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">tfoot</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">tr</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">th</span> <span class="attr-name">scope</span><span class="punct">=</span><span class="attr-val">"row"</span><span class="punct">&gt;</span><span class="text-val">Total</span><span class="punct">&lt;/</span><span class="tag-name">th</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">td</span><span class="punct">&gt;</span><span class="text-val">7</span><span class="punct">&lt;/</span><span class="tag-name">td</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">td</span><span class="punct">&gt;</span><span class="text-val">5</span><span class="punct">&lt;/</span><span class="tag-name">td</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">tr</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">tfoot</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">table</span><span class="punct">&gt;</span></code></pre>

    <hr>

    <!-- ================= EXERCÍCIOS E MINI-PROJETO ================= -->

    <h2>EXERCÍCIOS E MINI-PROJETO</h2>
    <ol>
      <li><strong>Diagnóstico:</strong> Por que <code class="html-tag">&lt;meta <span class="html-attr">name="viewport"</span>&gt;</code> sozinho não resolve uma tabela larga em celulares?</li>
      <li><strong>Semântica:</strong> Em que cenário você trocaria <code class="html-tag">&lt;b&gt;</code> por <code class="html-tag">&lt;strong&gt;</code> e quando manteria <code class="html-tag">&lt;b&gt;</code>?</li>
      <li><strong>Acessibilidade:</strong> Explique a diferença entre <span class="html-attr">alt=""</span> e omitir o atributo <span class="html-attr">alt</span> em uma <code class="html-tag">&lt;img&gt;</code>.</li>
      <li><strong>Tabelas:</strong> Qual é a função de <span class="html-attr">scope="row"</span> em um <code class="html-tag">&lt;th&gt;</code> dentro do <code class="html-tag">&lt;tbody&gt;</code>?</li>
    </ol>

    <p>
    Crie um arquivo <code>index.html</code> representando a página inicial de um curso introdutório
    contendo: esqueleto completo em <code>pt-BR</code>, sumário com links âncora (<code>#</code>), um
    link <code>mailto:</code>, um link externo com <span class="html-attr">rel="noopener noreferrer"</span>,
    uma <code class="html-tag">&lt;img&gt;</code> com <span class="html-attr">loading="lazy"</span>, um
    <code class="html-tag">&lt;video&gt;</code> com <code class="html-tag">&lt;track&gt;</code> e uma
    <code class="html-tag">&lt;table&gt;</code> com <code class="html-tag">&lt;caption&gt;</code>,
    <code class="html-tag">&lt;thead&gt;</code>, <code class="html-tag">&lt;tbody&gt;</code>,
    <code class="html-tag">&lt;tfoot&gt;</code> e <span class="html-attr">scope</span>.
    </p>



















    <p>
    Quando construímos uma página web, ela não é lida apenas por pessoas usando um navegador visual.
    Ela é lida simultaneamente por três grandes "públicos":
    </p>
    <ol>
      <li>Usuários humanos (com ou sem deficiência, em celulares, desktops ou tablets).</li>
      <li>Tecnologias assistivas, como leitores de tela (NVDA, VoiceOver, TalkBack).</li>
      <li>Robôs de busca (crawlers), como o Googlebot, que tentam entender do que trata a sua página para ranqueá-la (SEO — <em>Search Engine Optimization</em>).</li>
    </ol>
    <p>
    A semântica HTML é a base que une esses três mundos. Em vez de usar <code class="html-tag">&lt;div&gt;</code>
    para tudo (a famosa "div soup"), escolhemos a tag que descreve o significado do conteúdo.
    </p>

    <hr>

    <!-- ================= 2.1 ESTRUTURA SEMÂNTICA ================= -->

    <h2>CAPÍTULO 2 - Estrutura Semântica do Documento</h2>

    <p>
    As tags estruturais criam "marcos" (<em>landmarks</em>) na página. Leitores de tela permitem que o
    usuário pule diretamente para o menu (<code class="html-tag">&lt;nav&gt;</code>), para o conteúdo
    principal (<code class="html-tag">&lt;main&gt;</code>) ou para o rodapé (<code class="html-tag">&lt;footer&gt;</code>).
    </p>

    <table border="1">
      <thead>
        <tr>
          <th>Tag</th>
          <th>Papel semântico</th>
          <th>Regra de ouro</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code class="html-tag">&lt;header&gt;</code></td>
          <td>Cabeçalho da página ou de uma seção/artigo.</td>
          <td>Pode aparecer mais de uma vez (um global e outros dentro de <code class="html-tag">&lt;article&gt;</code>).</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;nav&gt;</code></td>
          <td>Bloco de navegação principal (links internos ou menus).</td>
          <td>Use apenas para navegações importantes, não para todo grupo de links.</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;main&gt;</code></td>
          <td>Conteúdo principal e único da página.</td>
          <td>Apenas um <code class="html-tag">&lt;main&gt;</code> visível por página. Não coloque dentro de <code class="html-tag">&lt;header&gt;</code>, <code class="html-tag">&lt;nav&gt;</code>, <code class="html-tag">&lt;aside&gt;</code> ou <code class="html-tag">&lt;footer&gt;</code>.</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;article&gt;</code></td>
          <td>Conteúdo independente e autossuficiente (post de blog, notícia, card de produto).</td>
          <td>Se você recortar e colar em outro site, ele ainda faz sentido sozinho.</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;section&gt;</code></td>
          <td>Agrupamento temático de conteúdo.</td>
          <td>Quase sempre deve ter um título (<code class="html-tag">&lt;h2&gt;</code> a <code class="html-tag">&lt;h6&gt;</code>) logo no início.</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;aside&gt;</code></td>
          <td>Conteúdo tangencial ou complementar (barra lateral, "leia também", propaganda).</td>
          <td>Relacionado ao conteúdo principal, mas pode ser removido sem prejudicar a leitura central.</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;footer&gt;</code></td>
          <td>Rodapé da página ou de uma seção/artigo (direitos autorais, links úteis, autor).</td>
          <td>Assim como <code class="html-tag">&lt;header&gt;</code>, pode ser usado dentro de <code class="html-tag">&lt;article&gt;</code>.</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;address&gt;</code></td>
          <td>Informações de contato do autor ou dono da página/artigo.</td>
          <td>Não é para qualquer endereço físico (como o de uma loja aleatória no meio do texto).</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;time&gt;</code></td>
          <td>Data ou hora legível por máquinas via atributo <span class="html-attr">datetime</span>.</td>
          <td>Facilita SEO, calendários e leitores de tela.</td>
        </tr>
      </tbody>
    </table>

    <h3>Exemplo prático de esqueleto semântico</h3>
    <pre class="html-code-box"><code><span class="punct">&lt;!</span><span class="tag-name">DOCTYPE html</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">html</span> <span class="attr-name">lang</span><span class="punct">=</span><span class="attr-val">"pt-BR"</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">head</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">charset</span><span class="punct">=</span><span class="attr-val">"UTF-8"</span> <span class="punct">/&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"viewport"</span> <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"width=device-width, initial-scale=1.0"</span> <span class="punct">/&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">title</span><span class="punct">&gt;</span><span class="text-val">Guia de Semântica HTML | Blog Dev</span><span class="punct">&lt;/</span><span class="tag-name">title</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">head</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">body</span><span class="punct">&gt;</span>
  <span class="comment">&lt;!-- Cabeçalho global do site --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">header</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"/"</span><span class="punct">&gt;</span><span class="text-val">Blog Dev</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">nav</span> <span class="attr-name">aria-label</span><span class="punct">=</span><span class="attr-val">"Navegação principal"</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">ul</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">li</span><span class="punct">&gt;&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"/artigos"</span><span class="punct">&gt;</span><span class="text-val">Artigos</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;&lt;/</span><span class="tag-name">li</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">li</span><span class="punct">&gt;&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"/sobre"</span><span class="punct">&gt;</span><span class="text-val">Sobre</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;&lt;/</span><span class="tag-name">li</span><span class="punct">&gt;</span>
      <span class="punct">&lt;/</span><span class="tag-name">ul</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">nav</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">header</span><span class="punct">&gt;</span>

  <span class="comment">&lt;!-- Conteúdo principal (único na página) --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">main</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">article</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">header</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">h1</span><span class="punct">&gt;</span><span class="text-val">Por que a Semântica HTML Importa?</span><span class="punct">&lt;/</span><span class="tag-name">h1</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span>
          <span class="text-val">Publicado em</span>
          <span class="punct">&lt;</span><span class="tag-name">time</span> <span class="attr-name">datetime</span><span class="punct">=</span><span class="attr-val">"2027-01-01T10:30:00-03:00"</span><span class="punct">&gt;</span><span class="text-val">1 de janeiro de 2027</span><span class="punct">&lt;/</span><span class="tag-name">time</span><span class="punct">&gt;</span>
        <span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
      <span class="punct">&lt;/</span><span class="tag-name">header</span><span class="punct">&gt;</span>

      <span class="punct">&lt;</span><span class="tag-name">section</span> <span class="attr-name">aria-labelledby</span><span class="punct">=</span><span class="attr-val">"sec-beneficios"</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">h2</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"sec-beneficios"</span><span class="punct">&gt;</span><span class="text-val">Benefícios para SEO e Acessibilidade</span><span class="punct">&lt;/</span><span class="tag-name">h2</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">O uso correto das tags cria uma árvore de acessibilidade clara...</span><span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
      <span class="punct">&lt;/</span><span class="tag-name">section</span><span class="punct">&gt;</span>

      <span class="punct">&lt;</span><span class="tag-name">footer</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">address</span><span class="punct">&gt;</span>
          <span class="text-val">Escrito por </span><span class="punct">&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"mailto:autora@exemplo.com"</span><span class="punct">&gt;</span><span class="text-val">Ana Silva</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;.</span>
        <span class="punct">&lt;/</span><span class="tag-name">address</span><span class="punct">&gt;</span>
      <span class="punct">&lt;/</span><span class="tag-name">footer</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">article</span><span class="punct">&gt;</span>

    <span class="comment">&lt;!-- Conteúdo complementar --&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">aside</span> <span class="attr-name">aria-label</span><span class="punct">=</span><span class="attr-val">"Artigos relacionados"</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">h2</span><span class="punct">&gt;</span><span class="text-val">Leia também</span><span class="punct">&lt;/</span><span class="tag-name">h2</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">ul</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">li</span><span class="punct">&gt;&lt;</span><span class="tag-name">a</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"/css-grid"</span><span class="punct">&gt;</span><span class="text-val">Introdução ao CSS Grid</span><span class="punct">&lt;/</span><span class="tag-name">a</span><span class="punct">&gt;&lt;/</span><span class="tag-name">li</span><span class="punct">&gt;</span>
      <span class="punct">&lt;/</span><span class="tag-name">ul</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">aside</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">main</span><span class="punct">&gt;</span>

  <span class="comment">&lt;!-- Rodapé global do site --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">footer</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">&amp;copy; 2027 Blog Dev. Todos os direitos reservados.</span><span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">footer</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">body</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">html</span><span class="punct">&gt;</span></code></pre>

    <p>
    <strong>Atenção:</strong> Repare que <code class="html-tag">&lt;nav&gt;</code> e <code class="html-tag">&lt;aside&gt;</code>
    receberam <span class="html-attr">aria-label</span>. Quando uma página tem mais de um <code class="html-tag">&lt;nav&gt;</code>
    (ex.: menu principal e menu do rodapé), isso ajuda o leitor de tela a diferenciá-los.
    </p>

    <hr>


    <h1> Mídia Responsiva e Direção de Arte</h1>

    <p>
    Carregar uma imagem de 2400px de largura em um celular de 360px desperdiça banda e prejudica o
    desempenho (e o SEO). O HTML moderno oferece ferramentas nativas para resolver dois problemas
    diferentes:
    </p>
    <ol>
      <li><strong>Troca de resolução (<span class="html-attr">srcset</span> + <span class="html-attr">sizes</span>):</strong> a mesma imagem em vários tamanhos, deixando o navegador escolher o arquivo ideal.</li>
      <li><strong>Direção de arte (<code class="html-tag">&lt;picture&gt;</code> + <code class="html-tag">&lt;source&gt;</code>):</strong> imagens diferentes (ex.: foto vertical no celular e horizontal no desktop) ou formatos modernos com fallback (ex.: AVIF → WebP → JPEG).</li>
    </ol>

    <h3><code class="html-tag">&lt;figure&gt;</code> e <code class="html-tag">&lt;figcaption&gt;</code></h3>
    <p>
    Usamos <code class="html-tag">&lt;figure&gt;</code> para agrupar uma mídia independente (imagem,
    gráfico, trecho de código, tabela) que possui uma legenda (<code class="html-tag">&lt;figcaption&gt;</code>).
    O texto alternativo (<span class="html-attr">alt</span>) descreve a imagem em si; já o
    <code class="html-tag">&lt;figcaption&gt;</code> traz contexto editorial (como créditos, fonte ou
    explicação).
    </p>

    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">figure</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">picture</span><span class="punct">&gt;</span>
    <span class="comment">&lt;!-- 1. Direção de arte: recorte vertical para telas pequenas --&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">source</span>
      <span class="attr-name">media</span><span class="punct">=</span><span class="attr-val">"(max-width: 600px)"</span>
      <span class="attr-name">srcset</span><span class="punct">=</span><span class="attr-val">"banner-mobile.avif 600w, banner-mobile-2x.avif 1200w"</span>
      <span class="attr-name">sizes</span><span class="punct">=</span><span class="attr-val">"100vw"</span>
      <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"image/avif"</span>
    <span class="punct">/&gt;</span>
    <span class="comment">&lt;!-- 2. Formato moderno para telas maiores --&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">source</span>
      <span class="attr-name">srcset</span><span class="punct">=</span><span class="attr-val">"banner-desktop.webp 1200w, banner-desktop-2x.webp 2400w"</span>
      <span class="attr-name">sizes</span><span class="punct">=</span><span class="attr-val">"(max-width: 1200px) 100vw, 1200px"</span>
      <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"image/webp"</span>
    <span class="punct">/&gt;</span>
    <span class="comment">&lt;!-- 3. Fallback obrigatório (também é onde vai o alt!) --&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">img</span>
      <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"banner-desktop.jpg"</span>
      <span class="attr-name">alt</span><span class="punct">=</span><span class="attr-val">"Estudante programando em um laptop em uma biblioteca iluminada"</span>
      <span class="attr-name">width</span><span class="punct">=</span><span class="attr-val">"1200"</span>
      <span class="attr-name">height</span><span class="punct">=</span><span class="attr-val">"675"</span>
      <span class="attr-name">loading</span><span class="punct">=</span><span class="attr-val">"lazy"</span>
    <span class="punct">/&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">picture</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">figcaption</span><span class="punct">&gt;</span>
    <span class="text-val">Ambiente de estudo recomendado para foco em leitura de documentação. Foto: Arquivo.</span>
  <span class="punct">&lt;/</span><span class="tag-name">figcaption</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">figure</span><span class="punct">&gt;</span></code></pre>

    <h3>Como o navegador lê <span class="html-attr">srcset</span> e <span class="html-attr">sizes</span></h3>
    <ul>
      <li><code>banner-desktop.webp 1200w</code> informa que a largura real do arquivo é 1200 pixels.</li>
      <li><code>sizes="(max-width: 1200px) 100vw, 1200px"</code> diz: "se a tela tiver até 1200px, a imagem ocupa 100% da largura da viewport; acima disso, ela ocupa 1200px".</li>
      <li>Com esses dois dados + a densidade da tela (ex.: tela Retina 2x), o navegador baixa o arquivo mais leve que ainda fique nítido.</li>
      <li>Sempre defina <span class="html-attr">width</span> e <span class="html-attr">height</span> no <code class="html-tag">&lt;img&gt;</code> para evitar o <em>layout shift</em> (quando o conteúdo pula ao carregar a imagem).</li>
    </ul>

    <hr>


    <h1>Metadados e Descoberta (SEO e Compartilhamento)</h1>

    <p>
    Tudo o que fica dentro de <code class="html-tag">&lt;head&gt;</code> prepara o terreno para buscadores,
    redes sociais e navegadores.
    </p>

    <ol>
      <li>
        <strong><code class="html-tag">&lt;link <span class="html-attr">rel="canonical"</span>&gt;</code></strong>
        <p>
        Evita conteúdo duplicado. Se a mesma página puder ser acessada por
        <code>https://site.com/artigo</code> e
        <code>https://site.com/artigo?utm_source=instagram</code>, a tag <em>canonical</em> diz ao
        Google qual é a URL oficial.
        </p>
      </li>
      <li>
        <strong>Open Graph (<span class="html-attr">og:*</span>)</strong>
        <p>
        Controla a pré-visualização (título, descrição, imagem) quando alguém compartilha o seu link
        no WhatsApp, LinkedIn, Discord, Facebook etc.
        </p>
      </li>
      <li>
        <strong>JSON-LD básico (Dados Estruturados)</strong>
        <p>
        Um bloco <code class="html-tag">&lt;script <span class="html-attr">type="application/ld+json"</span>&gt;</code>
        que descreve o conteúdo no vocabulário do Schema.org. Isso habilita <em>rich results</em> no
        Google (estrelas de avaliação, data, autor, migalhas de pão).
        </p>
      </li>
      <li>
        <strong><code class="html-tag">&lt;noscript&gt;</code></strong>
        <p>
        Define um conteúdo alternativo exibido caso o usuário (ou ambiente restrito) esteja com
        JavaScript desativado.
        </p>
      </li>
    </ol>

    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">head</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">charset</span><span class="punct">=</span><span class="attr-val">"UTF-8"</span> <span class="punct">/&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"viewport"</span> <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"width=device-width, initial-scale=1.0"</span> <span class="punct">/&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">title</span><span class="punct">&gt;</span><span class="text-val">Guia de Semântica HTML | Blog Dev</span><span class="punct">&lt;/</span><span class="tag-name">title</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span>
    <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"description"</span>
    <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"Aprenda estrutura semântica, imagens responsivas, SEO técnico e acessibilidade prática."</span>
  <span class="punct">/&gt;</span>

  <span class="comment">&lt;!-- URL oficial (evita duplicidade em SEO) --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">link</span> <span class="attr-name">rel</span><span class="punct">=</span><span class="attr-val">"canonical"</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"https://blogdev.exemplo.com/semantica-html"</span> <span class="punct">/&gt;</span>

  <span class="comment">&lt;!-- Open Graph para redes sociais --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">property</span><span class="punct">=</span><span class="attr-val">"og:type"</span> <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"article"</span> <span class="punct">/&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">property</span><span class="punct">=</span><span class="attr-val">"og:title"</span> <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"Guia de Semântica HTML"</span> <span class="punct">/&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span>
    <span class="attr-name">property</span><span class="punct">=</span><span class="attr-val">"og:description"</span>
    <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"Estruture páginas legíveis por humanos, buscadores e leitores de tela."</span>
  <span class="punct">/&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">property</span><span class="punct">=</span><span class="attr-val">"og:url"</span> <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"https://blogdev.exemplo.com/semantica-html"</span> <span class="punct">/&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">property</span><span class="punct">=</span><span class="attr-val">"og:image"</span> <span class="attr-name">content</span><span class="punct">=</span><span class="attr-val">"https://blogdev.exemplo.com/og-semantica.jpg"</span> <span class="punct">/&gt;</span>

  <span class="comment">&lt;!-- Dados estruturados (JSON-LD) --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">script</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"application/ld+json"</span><span class="punct">&gt;</span>
    <span class="text-val">{
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Por que a Semântica HTML Importa?",
      "datePublished": "2027-01-01",
      "author": {
        "@type": "Person",
        "name": "Ana Silva"
      }
    }</span>
  <span class="punct">&lt;/</span><span class="tag-name">script</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">head</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">body</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">noscript</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span>
      <span class="text-val">Alguns recursos interativos desta página exigem JavaScript, mas todo o
      conteúdo do artigo continua disponível para leitura.</span>
    <span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">noscript</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">body</span><span class="punct">&gt;</span></code></pre>

    <hr>

    <h1>Acessibilidade Prática (a11y)</h1>

    <p>
    Acessibilidade não é um "extra" para o final do projeto; é garantir que o site funcione para
    pessoas que usam teclado, leitor de tela, alto contraste ou ampliação de fonte.
    </p>

    <h3>1. Ordem lógica de headings (<code class="html-tag">&lt;h1&gt;</code> a <code class="html-tag">&lt;h6&gt;</code>)</h3>
    <ul>
      <li>Use apenas um <code class="html-tag">&lt;h1&gt;</code> por página (o título principal).</li>
      <li>Não pule níveis (de <code class="html-tag">&lt;h2&gt;</code> vá para <code class="html-tag">&lt;h3&gt;</code>, nunca para <code class="html-tag">&lt;h4&gt;</code> só porque a fonte é menor). Para mudar o tamanho visual, use CSS.</li>
    </ul>

    <h3>2. Foco visível e navegação por teclado</h3>
    <p>
    Quem não usa mouse navega com <code>Tab</code> e <code>Shift + Tab</code>. Nunca faça
    <code>outline: none;</code> sem criar um substituto claro. O ideal é usar
    <code>:focus-visible</code>:
    </p>

    <pre class="html-code-box"><code><span class="comment">/* Mostra o anel de foco apenas para navegação via teclado */</span><span class="text-val">:focus-visible {
  outline: 3px solid #005fcc;
  outline-offset: 2px;
}</span></code></pre>

    <h3>3. <span class="html-attr">tabindex</span></h3>
    <ul>
      <li><span class="html-attr">tabindex="0"</span>: insere um elemento não-interativo na ordem natural do Tab (use com parcimônia; prefira <code class="html-tag">&lt;button&gt;</code> ou <code class="html-tag">&lt;a&gt;</code> nativos).</li>
      <li><span class="html-attr">tabindex="-1"</span>: impede o foco via Tab, mas permite focar via JavaScript (útil em modais ou avisos de erro).</li>
      <li>Evite valores positivos (<span class="html-attr">tabindex="1"</span>, 2...), pois quebram a ordem lógica de leitura da página.</li>
    </ul>

    <h3>4. <span class="html-attr">aria-label</span>, <span class="html-attr">aria-labelledby</span> e <span class="html-attr">aria-live</span></h3>
    <ul>
      <li><span class="html-attr">aria-label</span>: dá um nome acessível direto quando não há texto visível (ex.: botão só com ícone de lupa ou "X").</li>
      <li><span class="html-attr">aria-labelledby</span>: conecta um elemento ao <span class="html-attr">id</span> de um título que já existe na tela (tem prioridade sobre <span class="html-attr">aria-label</span>).</li>
      <li><span class="html-attr">aria-live</span>: avisa o leitor de tela quando uma região muda dinamicamente sem recarregar a página:
        <ul>
          <li><span class="html-attr">aria-live="polite"</span>: anuncia quando o leitor terminar o que está falando (ideal para notificações de sucesso ou contagem de itens).</li>
          <li><span class="html-attr">aria-live="assertive"</span>: interrompe imediatamente (use apenas para erros críticos).</li>
        </ul>
      </li>
    </ul>

    <pre class="html-code-box"><code><span class="comment">&lt;!-- Botão só com ícone: precisa de aria-label --&gt;</span><span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"button"</span> <span class="attr-name">aria-label</span><span class="punct">=</span><span class="attr-val">"Fechar janela"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">span</span> <span class="attr-name">aria-hidden</span><span class="punct">=</span><span class="attr-val">"true"</span><span class="punct">&gt;</span><span class="text-val">&amp;times;</span><span class="punct">&lt;/</span><span class="tag-name">span</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span><span class="comment">&lt;!-- Seção vinculada a um título existente --&gt;</span><span class="punct">&lt;</span><span class="tag-name">section</span> <span class="attr-name">aria-labelledby</span><span class="punct">=</span><span class="attr-val">"titulo-filtro"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">h2</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"titulo-filtro"</span><span class="punct">&gt;</span><span class="text-val">Filtrar resultados</span><span class="punct">&lt;/</span><span class="tag-name">h2</span><span class="punct">&gt;</span>
  <span class="comment">&lt;!-- controles --&gt;</span><span class="punct">&lt;/</span><span class="tag-name">section</span><span class="punct">&gt;</span><span class="comment">&lt;!-- Região dinâmica para feedback sem recarregar a página --&gt;</span><span class="punct">&lt;</span><span class="tag-name">div</span> <span class="attr-name">role</span><span class="punct">=</span><span class="attr-val">"status"</span> <span class="attr-name">aria-live</span><span class="punct">=</span><span class="attr-val">"polite"</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"mensagem-status"</span><span class="punct">&gt;</span>
  <span class="comment">&lt;!-- JS insere aqui: "3 artigos encontrados." --&gt;</span><span class="punct">&lt;/</span><span class="tag-name">div</span><span class="punct">&gt;</span></code></pre>

    <p>
    <strong>Primeira regra do ARIA:</strong> Se existe um elemento HTML nativo que já faz o trabalho
    (como <code class="html-tag">&lt;button&gt;</code>), use-o em vez de
    <code class="html-tag">&lt;div <span class="html-attr">role="button"</span>&gt;</code>.
    </p>

    <h3>5. Contraste de cores</h3>
    <p>
    Segundo as diretrizes WCAG (nível AA):
    </p>
    <ul>
      <li>Texto normal precisa de razão de contraste mínima de 4.5:1 em relação ao fundo.</li>
      <li>Texto grande (18pt ou 14pt em negrito) e componentes de interface (bordas de inputs, ícones) precisam de pelo menos 3:1.</li>
    </ul>

    <h3>6. Como testar na prática (DevTools + Leitor de Tela)</h3>
    <ol>
      <li><strong>Teste do Teclado (1 minuto):</strong> guarde o mouse e aperte <code>Tab</code> do início ao fim da página. Você consegue ver onde está o foco? Consegue abrir menus e fechar modais com <code>Esc</code>?</li>
      <li><strong>Chrome / Edge DevTools:</strong>
        <ul>
          <li>Inspecione um elemento e abra a aba <em>Accessibility</em> para ver a <em>Accessibility Tree</em> (como o leitor de tela enxerga aquele nó) e o contraste de cor.</li>
          <li>Na aba <em>Lighthouse</em>, rode uma auditoria de SEO e Accessibility.</li>
        </ul>
      </li>
      <li><strong>Leitor de tela real:</strong>
        <ul>
          <li>Windows: NVDA (gratuito).</li>
          <li>macOS / iOS: VoiceOver (nativo).</li>
          <li>Android: TalkBack (nativo).</li>
        </ul>
      </li>
    </ol>

    <hr>

    <!-- ================= EXERCÍCIO DE FIXAÇÃO ================= -->

    <h2>Exercício de Fixação</h2>
    <p>
    Observe o trecho abaixo e identifique 4 problemas de semântica, SEO ou acessibilidade antes de
    conferir o gabarito mentalmente:
    </p>

    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">div</span> <span class="attr-name">class</span><span class="punct">=</span><span class="attr-val">"topo"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">div</span> <span class="attr-name">class</span><span class="punct">=</span><span class="attr-val">"btn"</span> <span class="attr-name">onclick</span><span class="punct">=</span><span class="attr-val">"abrirMenu()"</span><span class="punct">&gt;</span><span class="text-val">☰</span><span class="punct">&lt;/</span><span class="tag-name">div</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">h1</span><span class="punct">&gt;</span><span class="text-val">Logo</span><span class="punct">&lt;/</span><span class="tag-name">h1</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">div</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">div</span> <span class="attr-name">class</span><span class="punct">=</span><span class="attr-val">"post"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">h1</span><span class="punct">&gt;</span><span class="text-val">Título do Artigo</span><span class="punct">&lt;/</span><span class="tag-name">h1</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">h4</span><span class="punct">&gt;</span><span class="text-val">Subtítulo</span><span class="punct">&lt;/</span><span class="tag-name">h4</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">img</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"grafico.png"</span> <span class="punct">/&gt;</span><span class="punct">&lt;/</span><span class="tag-name">div</span><span class="punct">&gt;</span></code></pre>

    <h3>Diagnóstico esperado</h3>
    <ol>
      <li><strong>Falta de landmarks:</strong> <code class="html-tag">&lt;div <span class="html-attr">class="topo"</span>&gt;</code> deveria ser <code class="html-tag">&lt;header&gt;</code> e <code class="html-tag">&lt;div <span class="html-attr">class="post"</span>&gt;</code> deveria ser <code class="html-tag">&lt;article&gt;</code> dentro de um <code class="html-tag">&lt;main&gt;</code>.</li>
      <li><strong>Elemento interativo incorreto:</strong> <code class="html-tag">&lt;div <span class="html-attr">class="btn"</span> <span class="attr-name">onclick</span><span class="punct">=</span><span class="attr-val">"..."</span>&gt;</code> não é focável por teclado nem anunciado como botão. Deve ser <code class="html-tag">&lt;button <span class="attr-name">type="button"</span> <span class="attr-name">aria-label="Abrir menu"</span>&gt;</code>.</li>
      <li><strong>Hierarquia de headings quebrada:</strong> há dois <code class="html-tag">&lt;h1&gt;</code> na mesma página (a logo não deve ser <code class="html-tag">&lt;h1&gt;</code> em uma página de artigo) e o nível pulou de <code class="html-tag">&lt;h1&gt;</code> direto para <code class="html-tag">&lt;h4&gt;</code> (deveria ser <code class="html-tag">&lt;h2&gt;</code>).</li>
      <li><strong>Imagem sem alt:</strong> <code class="html-tag">&lt;img <span class="html-attr">src="grafico.png"</span> <span class="punct">/&gt;</span></code> precisa de um texto alternativo descritivo (ou <code class="html-tag">&lt;figure&gt;</code> + <code class="html-tag">&lt;figcaption&gt;</code> se for um gráfico complexo).</li>
    </ol>













































































    <h2>CAPÍTULO 3 - Tipos modernos de <code class="html-tag">&lt;input&gt;</code></h2>

    <p>
    O elemento <code class="html-tag">&lt;input&gt;</code> deixa de ser apenas uma "caixa de texto"
    quando usamos o atributo <span class="html-attr">type</span>. Em navegadores modernos, esses tipos
    entregam:
    </p>
    <ul>
      <li>Teclados virtuais adaptados em dispositivos móveis (ex.: <code>@</code> em <code>email</code>, teclado numérico em <code>tel</code>/<code>number</code>).</li>
      <li>Controles visuais nativos (calendários, seletores de cor, <em>sliders</em>, busca com limpar).</li>
      <li>Validação semântica básica antes mesmo do envio.</li>
    </ul>

    <table border="1">
      <thead>
        <tr>
          <th>Tipo (<span class="html-attr">type</span>)</th>
          <th>Uso principal</th>
          <th>Atributos úteis</th>
          <th>Observações de UX / armadilhas</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>email</code></td>
          <td>E-mail</td>
          <td><span class="html-attr">multiple</span>, <span class="html-attr">pattern</span></td>
          <td>Valida formato básico, não garante caixa existente.</td>
        </tr>
        <tr>
          <td><code>url</code></td>
          <td>Endereço web</td>
          <td><span class="html-attr">placeholder</span></td>
          <td>Exige protocolo (<code>https://</code>) na validação nativa.</td>
        </tr>
        <tr>
          <td><code>tel</code></td>
          <td>Telefone</td>
          <td><span class="html-attr">pattern</span>, <span class="html-attr">inputmode</span></td>
          <td>Não valida formato sozinho (varia por país).</td>
        </tr>
        <tr>
          <td><code>number</code></td>
          <td>Números</td>
          <td><span class="html-attr">min</span>, <span class="html-attr">max</span>, <span class="html-attr">step</span></td>
          <td>Evite para CEP, CPF ou cartões (perde zeros à esquerda).</td>
        </tr>
        <tr>
          <td><code>range</code></td>
          <td>Faixa/slider</td>
          <td><span class="html-attr">min</span>, <span class="html-attr">max</span>, <span class="html-attr">step</span></td>
          <td>Não exibe o valor sozinho; combine com <code class="html-tag">&lt;output&gt;</code>.</td>
        </tr>
        <tr>
          <td><code>date</code> / <code>datetime-local</code></td>
          <td>Data / data+hora</td>
          <td><span class="html-attr">min</span>, <span class="html-attr">max</span>, <span class="html-attr">step</span></td>
          <td><code>datetime-local</code> não carrega fuso horário (<code>Z</code>).</td>
        </tr>
        <tr>
          <td><code>color</code></td>
          <td>Cor hexadecimal</td>
          <td>—</td>
          <td>Retorna <code>#rrggbb</code> em minúsculas.</td>
        </tr>
        <tr>
          <td><code>search</code></td>
          <td>Campo de busca</td>
          <td><span class="html-attr">results</span> (legado)</td>
          <td>Pode exibir botão de limpar no navegador.</td>
        </tr>
        <tr>
          <td><code>file</code></td>
          <td>Upload de arquivos</td>
          <td><span class="html-attr">accept</span>, <span class="html-attr">multiple</span>, <span class="html-attr">capture</span></td>
          <td><span class="html-attr">accept</span> é dica de UI, não segurança de servidor.</td>
        </tr>
      </tbody>
    </table>

    <h3>Exemplo comentado — Tipos modernos na prática</h3>
    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">form</span> <span class="attr-name">action</span><span class="punct">=</span><span class="attr-val">"/perfil"</span> <span class="attr-name">method</span><span class="punct">=</span><span class="attr-val">"post"</span> <span class="attr-name">enctype</span><span class="punct">=</span><span class="attr-val">"multipart/form-data"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"email"</span><span class="punct">&gt;</span><span class="text-val">E-mail</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"email"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"email"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"email"</span> <span class="attr-name">required</span> <span class="attr-name">autocomplete</span><span class="punct">=</span><span class="attr-val">"email"</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"site"</span><span class="punct">&gt;</span><span class="text-val">Portfólio</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"site"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"site"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"url"</span> <span class="attr-name">placeholder</span><span class="punct">=</span><span class="attr-val">"https://exemplo.com"</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"telefone"</span><span class="punct">&gt;</span><span class="text-val">Telefone</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"telefone"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"telefone"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"tel"</span> <span class="attr-name">pattern</span><span class="punct">=</span><span class="attr-val">"^\+?[0-9\s()-]{8,20}$"</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"idade"</span><span class="punct">&gt;</span><span class="text-val">Idade</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"idade"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"idade"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"number"</span> <span class="attr-name">min</span><span class="punct">=</span><span class="attr-val">"18"</span> <span class="attr-name">max</span><span class="punct">=</span><span class="attr-val">"120"</span> <span class="attr-name">step</span><span class="punct">=</span><span class="attr-val">"1"</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"nascimento"</span><span class="punct">&gt;</span><span class="text-val">Data de nascimento</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"nascimento"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"nascimento"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"date"</span> <span class="attr-name">max</span><span class="punct">=</span><span class="attr-val">"2010-12-31"</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"reuniao"</span><span class="punct">&gt;</span><span class="text-val">Horário preferencial</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"reuniao"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"reuniao"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"datetime-local"</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"cor"</span><span class="punct">&gt;</span><span class="text-val">Cor de destaque</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"cor"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"cor"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"color"</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"#2563eb"</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"busca"</span><span class="punct">&gt;</span><span class="text-val">Buscar projeto</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"busca"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"q"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"search"</span> <span class="attr-name">placeholder</span><span class="punct">=</span><span class="attr-val">"Digite uma palavra-chave"</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"anexos"</span><span class="punct">&gt;</span><span class="text-val">Documentos (PDF ou PNG)</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"anexos"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"anexos"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"file"</span> <span class="attr-name">accept</span><span class="punct">=</span><span class="attr-val">".pdf,image/png"</span> <span class="attr-name">multiple</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"submit"</span><span class="punct">&gt;</span><span class="text-val">Salvar</span><span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">form</span><span class="punct">&gt;</span></code></pre>

    <p>
    <strong>Nota didática sobre <span class="html-attr">enctype="multipart/form-data"</span>:</strong>
    Sempre que houver <code class="html-tag">&lt;input <span class="html-attr">type="file"</span>&gt;</code>, o
    <code class="html-tag">&lt;form&gt;</code> precisa desse <em>encoding</em> para enviar arquivos binários.
    </p>

    <hr>

    <!-- ================= 3.2 AGRUPAMENTO, RÓTULOS E INDICADORES ================= -->

    <h1> Agrupamento, rótulos e indicadores semânticos</h1>

    <p>
    Formulários acessíveis dependem de associação explícita entre rótulos e campos, além de
    elementos específicos para opções e valores calculados.
    </p>
    <ul>
      <li><code class="html-tag">&lt;label <span class="html-attr">for="..."</span>&gt;</code>: Conecta o texto ao <span class="html-attr">id</span> do controle. Clicar no rótulo foca o campo e leitores de tela anunciam o nome correto.</li>
      <li><code class="html-tag">&lt;fieldset&gt;</code> e <code class="html-tag">&lt;legend&gt;</code>: Agrupam campos relacionados (ex.: endereço, forma de pagamento). O <code class="html-tag">&lt;legend&gt;</code> funciona como o título do grupo.</li>
      <li><code class="html-tag">&lt;select&gt;</code> e <code class="html-tag">&lt;optgroup&gt;</code>: Listas fechadas de opções; <code class="html-tag">&lt;optgroup&gt;</code> organiza categorias dentro do menu.</li>
      <li><code class="html-tag">&lt;datalist&gt;</code>: Sugestões (<em>autocomplete</em>) para um <code class="html-tag">&lt;input&gt;</code>, sem impedir que o usuário digite algo fora da lista.</li>
      <li><code class="html-tag">&lt;output&gt;</code>: Exibe o resultado de um cálculo ou interação ligada ao formulário (<span class="html-attr">for="a b"</span>).</li>
      <li><code class="html-tag">&lt;meter&gt;</code>: Representa uma medição escalar dentro de um intervalo conhecido (ex.: senha forte, uso de disco).</li>
      <li><code class="html-tag">&lt;progress&gt;</code>: Representa o progresso de uma tarefa (ex.: envio de arquivo, etapas concluídas).</li>
    </ul>

    <h3>Exemplo comentado — Agrupamento, <code class="html-tag">&lt;datalist&gt;</code> e indicadores</h3>
    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">form</span> <span class="attr-name">oninput</span><span class="punct">=</span><span class="attr-val">"total.value = (Number(qtd.value || 0) * Number(preco.value || 0)).toFixed(2)"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">fieldset</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">legend</span><span class="punct">&gt;</span><span class="text-val">Dados de envio</span><span class="punct">&lt;/</span><span class="tag-name">legend</span><span class="punct">&gt;</span>

    <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"cidade"</span><span class="punct">&gt;</span><span class="text-val">Cidade</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"cidade"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"cidade"</span> <span class="attr-name">list</span><span class="punct">=</span><span class="attr-val">"cidades-sugeridas"</span> <span class="attr-name">autocomplete</span><span class="punct">=</span><span class="attr-val">"off"</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">datalist</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"cidades-sugeridas"</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">option</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"São Paulo"</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">option</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"Caraguatatuba"</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">option</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"Curitiba"</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">option</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"Recife"</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">datalist</span><span class="punct">&gt;</span>

    <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"plano"</span><span class="punct">&gt;</span><span class="text-val">Plano</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">select</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"plano"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"plano"</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">optgroup</span> <span class="attr-name">label</span><span class="punct">=</span><span class="attr-val">"Individuais"</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">option</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"free"</span><span class="punct">&gt;</span><span class="text-val">Gratuito</span><span class="punct">&lt;/</span><span class="tag-name">option</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">option</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"pro"</span><span class="punct">&gt;</span><span class="text-val">Pro</span><span class="punct">&lt;/</span><span class="tag-name">option</span><span class="punct">&gt;</span>
      <span class="punct">&lt;/</span><span class="tag-name">optgroup</span><span class="punct">&gt;</span>
      <span class="punct">&lt;</span><span class="tag-name">optgroup</span> <span class="attr-name">label</span><span class="punct">=</span><span class="attr-val">"Empresas"</span><span class="punct">&gt;</span>
        <span class="punct">&lt;</span><span class="tag-name">option</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"team"</span><span class="punct">&gt;</span><span class="text-val">Equipe</span><span class="punct">&lt;/</span><span class="tag-name">option</span><span class="punct">&gt;</span>
      <span class="punct">&lt;/</span><span class="tag-name">optgroup</span><span class="punct">&gt;</span>
    <span class="punct">&lt;/</span><span class="tag-name">select</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">fieldset</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">fieldset</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">legend</span><span class="punct">&gt;</span><span class="text-val">Simulação</span><span class="punct">&lt;/</span><span class="tag-name">legend</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"qtd"</span><span class="punct">&gt;</span><span class="text-val">Quantidade</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"qtd"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"qtd"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"number"</span> <span class="attr-name">min</span><span class="punct">=</span><span class="attr-val">"1"</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"2"</span><span class="punct">&gt;</span>

    <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"preco"</span><span class="punct">&gt;</span><span class="text-val">Preço unitário (R$)</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">input</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"preco"</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"preco"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"number"</span> <span class="attr-name">min</span><span class="punct">=</span><span class="attr-val">"0"</span> <span class="attr-name">step</span><span class="punct">=</span><span class="attr-val">"0.5"</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"49.90"</span><span class="punct">&gt;</span>

    <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">Total estimado: R$ </span><span class="punct">&lt;</span><span class="tag-name">output</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"total"</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"qtd preco"</span><span class="punct">&gt;</span><span class="text-val">99.80</span><span class="punct">&lt;/</span><span class="tag-name">output</span><span class="punct">&gt;&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">fieldset</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span>
    <span class="text-val">Meta mensal:</span>
    <span class="punct">&lt;</span><span class="tag-name">meter</span> <span class="attr-name">min</span><span class="punct">=</span><span class="attr-val">"0"</span> <span class="attr-name">max</span><span class="punct">=</span><span class="attr-val">"100"</span> <span class="attr-name">low</span><span class="punct">=</span><span class="attr-val">"30"</span> <span class="attr-name">high</span><span class="punct">=</span><span class="attr-val">"80"</span> <span class="attr-name">optimum</span><span class="punct">=</span><span class="attr-val">"90"</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"75"</span><span class="punct">&gt;</span><span class="text-val">75%</span><span class="punct">&lt;/</span><span class="tag-name">meter</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span>
    <span class="text-val">Etapa do cadastro:</span>
    <span class="punct">&lt;</span><span class="tag-name">progress</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"3"</span> <span class="attr-name">max</span><span class="punct">=</span><span class="attr-val">"4"</span><span class="punct">&gt;</span><span class="text-val">3 de 4</span><span class="punct">&lt;/</span><span class="tag-name">progress</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">form</span><span class="punct">&gt;</span></code></pre>

    <p>
    <strong>Diferença crucial (<code class="html-tag">&lt;meter&gt;</code> vs <code class="html-tag">&lt;progress&gt;</code>):</strong>
    Use <code class="html-tag">&lt;progress&gt;</code> para andamento de tarefa (0 até N) e
    <code class="html-tag">&lt;meter&gt;</code> para estado/medição (com limites <span class="html-attr">low</span>,
    <span class="html-attr">high</span> e <span class="html-attr">optimum</span>).
    </p>

    <hr>

 
    <h1> Validação nativa e pseudo-classes</h1>

    <p>
    O navegador avalia restrições declarativas antes do <em>submit</em>:
    </p>
    <ul>
      <li><span class="html-attr">required</span>: Campo obrigatório (não pode ficar vazio).</li>
      <li><span class="html-attr">pattern</span>: Expressão regular (aplicada ao valor inteiro; evite ambiguidades e sempre explique o formato ao usuário).</li>
      <li><span class="html-attr">min</span> / <span class="html-attr">max</span>: Limites numéricos ou de datas.</li>
      <li><span class="html-attr">minlength</span> / <span class="html-attr">maxlength</span>: Quantidade mínima e máxima de caracteres.</li>
      <li><span class="html-attr">step</span>: Incremento válido (ex.: <code>0.01</code> para centavos, <code>15</code> para minutos).</li>
      <li><code>:valid</code> e <code>:invalid</code>: Pseudo-classes CSS que refletem o estado atual de validação.</li>
      <li><span class="html-attr">novalidate</span> (no <code class="html-tag">&lt;form&gt;</code>) / <span class="html-attr">formnovalidate</span> (no <code class="html-tag">&lt;button&gt;</code>): Desliga a validação nativa — muito útil em botões como "Salvar rascunho" ou quando você controla mensagens via JS/servidor.</li>
    </ul>

    <h3>Exemplo comentado — Validação e feedback visual com CSS</h3>
    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">style</span><span class="punct">&gt;</span>
  <span class="text-val">.campo:user-invalid {
    border-color: #dc2626;
    outline: 2px solid rgba(220, 38, 38, 0.25);
  }

  .campo:valid {
    border-color: #16a34a;
  }</span><span class="punct">&lt;/</span><span class="tag-name">style</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">form</span> <span class="attr-name">action</span><span class="punct">=</span><span class="attr-val">"/cadastro"</span> <span class="attr-name">method</span><span class="punct">=</span><span class="attr-val">"post"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"usuario"</span><span class="punct">&gt;</span><span class="text-val">Usuário (3 a 16 letras/números)</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span>
    <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"usuario"</span>
    <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"usuario"</span>
    <span class="attr-name">class</span><span class="punct">=</span><span class="attr-val">"campo"</span>
    <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"text"</span>
    <span class="attr-name">required</span>
    <span class="attr-name">minlength</span><span class="punct">=</span><span class="attr-val">"3"</span>
    <span class="attr-name">maxlength</span><span class="punct">=</span><span class="attr-val">"16"</span>
    <span class="attr-name">pattern</span><span class="punct">=</span><span class="attr-val">"[A-Za-z0-9_]+"</span>
    <span class="attr-name">title</span><span class="punct">=</span><span class="attr-val">"Use apenas letras, números ou sublinhado (3 a 16 caracteres)."</span>
  <span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">label</span> <span class="attr-name">for</span><span class="punct">=</span><span class="attr-val">"valor"</span><span class="punct">&gt;</span><span class="text-val">Valor (múltiplo de 0,50)</span><span class="punct">&lt;/</span><span class="tag-name">label</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">input</span>
    <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"valor"</span>
    <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"valor"</span>
    <span class="attr-name">class</span><span class="punct">=</span><span class="attr-val">"campo"</span>
    <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"number"</span>
    <span class="attr-name">min</span><span class="punct">=</span><span class="attr-val">"1"</span>
    <span class="attr-name">max</span><span class="punct">=</span><span class="attr-val">"500"</span>
    <span class="attr-name">step</span><span class="punct">=</span><span class="attr-val">"0.5"</span>
    <span class="attr-name">required</span>
  <span class="punct">&gt;</span>

  <span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"submit"</span><span class="punct">&gt;</span><span class="text-val">Enviar cadastro</span><span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"submit"</span> <span class="attr-name">formnovalidate</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"acao"</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"rascunho"</span><span class="punct">&gt;</span>
    <span class="text-val">Salvar rascunho</span>
  <span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">form</span><span class="punct">&gt;</span></code></pre>

    <p>
    <strong>Dica de CSS moderno:</strong> Prefira <code>:user-invalid</code> (quando disponível) em vez
    de <code>:invalid</code> puro para não pintar campos de vermelho antes de o usuário interagir com
    eles.
    </p>

    <hr>

    <h1> Elementos interativos sem script</h1>

    <p>
    HTML moderno oferece padrões nativos para revelar conteúdo, modais e <em>popovers</em> com
    gerenciamento de foco e acessibilidade mais previsíveis.
    </p>
    <ol>
      <li><code class="html-tag">&lt;details&gt;</code> e <code class="html-tag">&lt;summary&gt;</code>: Acordeão/<em>disclosure</em> nativo. O primeiro <code class="html-tag">&lt;summary&gt;</code> vira o gatilho; o restante abre e fecha com o atributo <span class="html-attr">open</span>.</li>
      <li><code class="html-tag">&lt;dialog&gt;</code>: Janela modal (com <code>.showModal()</code>, fundo <code>::backdrop</code> e fechamento por <code>Esc</code>) ou não-modal (<code>.show()</code>). Formulários com <span class="html-attr">method="dialog"</span> fecham o diálogo ao enviar.</li>
      <li><strong>Popover API (<span class="html-attr">popover</span> + <span class="html-attr">popovertarget</span>):</strong> Camadas flutuantes (menus, dicas, popovers) controladas declarativamente por <span class="html-attr">popovertarget</span> e <span class="html-attr">popovertargetaction</span> (<code>toggle</code>, <code>show</code>, <code>hide</code>), com <em>light dismiss</em> (fechar ao clicar fora) nativo.</li>
    </ol>

    <h3>Exemplo comentado — Acordeão, <code class="html-tag">&lt;dialog&gt;</code> e popover</h3>
    <pre class="html-code-box"><code><span class="comment">&lt;!-- 1. Acordeão nativo --&gt;</span><span class="punct">&lt;</span><span class="tag-name">details</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">summary</span><span class="punct">&gt;</span><span class="text-val">Política de privacidade resumida</span><span class="punct">&lt;/</span><span class="tag-name">summary</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">Coletamos apenas os dados necessários para autenticar sua conta.</span><span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">details</span><span class="punct">&gt;</span><span class="comment">&lt;!-- 2. Popover declarativo --&gt;</span><span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"button"</span> <span class="attr-name">popovertarget</span><span class="punct">=</span><span class="attr-val">"ajuda-popover"</span><span class="punct">&gt;</span><span class="text-val">Ver atalhos</span><span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">div</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"ajuda-popover"</span> <span class="attr-name">popover</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">Use </span><span class="punct">&lt;</span><span class="tag-name">strong</span><span class="punct">&gt;</span><span class="text-val">Ctrl + K</span><span class="punct">&lt;/</span><span class="tag-name">strong</span><span class="punct">&gt;</span><span class="text-val"> para abrir a busca rápida.</span><span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"button"</span> <span class="attr-name">popovertarget</span><span class="punct">=</span><span class="attr-val">"ajuda-popover"</span> <span class="attr-name">popovertargetaction</span><span class="punct">=</span><span class="attr-val">"hide"</span><span class="punct">&gt;</span>
    <span class="text-val">Fechar</span>
  <span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">div</span><span class="punct">&gt;</span><span class="comment">&lt;!-- 3. Dialog modal (com apoio mínimo para abrir como modal) --&gt;</span><span class="punct">&lt;</span><span class="tag-name">dialog</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"confirmacao-dialog"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">form</span> <span class="attr-name">method</span><span class="punct">=</span><span class="attr-val">"dialog"</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">h2</span><span class="punct">&gt;</span><span class="text-val">Confirmar exclusão</span><span class="punct">&lt;/</span><span class="tag-name">h2</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">Essa ação removerá o rascunho selecionado.</span><span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"cancel"</span><span class="punct">&gt;</span><span class="text-val">Cancelar</span><span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">value</span><span class="punct">=</span><span class="attr-val">"confirm"</span><span class="punct">&gt;</span><span class="text-val">Confirmar</span><span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">form</span><span class="punct">&gt;</span><span class="punct">&lt;/</span><span class="tag-name">dialog</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"button"</span> <span class="attr-name">onclick</span><span class="punct">=</span><span class="attr-val">"document.getElementById('confirmacao-dialog').showModal()"</span><span class="punct">&gt;</span>
  <span class="text-val">Abrir modal</span><span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;</span><span class="punct">&lt;</span><span class="tag-name">style</span><span class="punct">&gt;</span>
  <span class="text-val">dialog::backdrop {
    background: rgba(15, 23, 42, 0.6);
  }</span><span class="punct">&lt;/</span><span class="tag-name">style</span><span class="punct">&gt;</span></code></pre>

    <hr>

    <!-- ================= EXERCÍCIOS DE FIXAÇÃO ================= -->

    <h2>Exercícios de fixação</h2>
    <ol>
      <li><strong>Escolha do controle:</strong> Por que usar <code class="html-tag">&lt;input <span class="html-attr">type="text"</span> <span class="html-attr">inputmode="numeric"</span>&gt;</code> em vez de <code class="html-tag">&lt;input <span class="html-attr">type="number"</span>&gt;</code> para um código postal (CEP)?</li>
      <li><strong>Validação:</strong> Como permitir que o usuário clique em "Voltar" ou "Salvar rascunho" sem disparar <span class="html-attr">required</span> e <span class="html-attr">pattern</span>?</li>
      <li><strong>Semântica:</strong> Em que cenário você combinaria <code class="html-tag">&lt;fieldset&gt;</code> com <code class="html-tag">&lt;legend&gt;</code> em vez de apenas um <code class="html-tag">&lt;h2&gt;</code> antes do campo?</li>
    </ol>

    <p>
    Se quiser, na próxima etapa podemos montar um formulário completo com CSS responsivo (incluindo
    estilização de <code>:user-invalid</code>, <code>::backdrop</code> e estados de foco) ou avançar
    para a Fase 4.
    </p>















































    <hr>


    <h2>CAPÍTULO 4 -  Recursos de Carregamento: <span class="html-attr">defer</span>, <span class="html-attr">async</span>, <span class="html-attr">preload</span>, <span class="html-attr">prefetch</span>, <span class="html-attr">preconnect</span> e <span class="html-attr">fetchpriority</span></h2>

    <p>
    Durante o <em>parsing</em> do HTML, o navegador constrói o DOM e, quando encontra uma tag
    <code class="html-tag">&lt;script&gt;</code> tradicional (bloqueante), pausa a construção do DOM
    até baixar e executar o JavaScript. Em páginas modernas, usamos atributos e <em>resource hints</em>
    para desacoplar rede, <em>parsing</em> e execução.
    </p>

    <h3>Comparativo rápido</h3>
    <table border="1">
      <thead>
        <tr>
          <th>Recurso</th>
          <th>Quando baixa</th>
          <th>Quando executa / aplica</th>
          <th>Caso de uso principal</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code class="html-tag">&lt;script&gt;</code> padrão</td>
          <td>Durante o <em>parse</em></td>
          <td>Imediatamente (bloqueia DOM)</td>
          <td>Casos raros legados; evitar em produção</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;script <span class="html-attr">async</span>&gt;</code></td>
          <td>Em paralelo ao <em>parse</em></td>
          <td>Assim que terminar o download (ordem imprevisível)</td>
          <td><em>Analytics</em>, scripts independentes</td>
        </tr>
        <tr>
          <td><code class="html-tag">&lt;script <span class="html-attr">defer</span>&gt;</code></td>
          <td>Em paralelo ao <em>parse</em></td>
          <td>Após o <em>parse</em> do HTML, em ordem de declaração</td>
          <td>Scripts da aplicação que dependem do DOM/ordem</td>
        </tr>
        <tr>
          <td><span class="html-attr">preload</span></td>
          <td>Alta prioridade na navegação atual</td>
          <td>Não executa sozinho; exige consumo (ex.: <code class="html-tag">&lt;link <span class="html-attr">as="script"</span>&gt;</code> ou fonte)</td>
          <td>Fonte crítica, CSS/JS <em>above-the-fold</em>, imagem LCP</td>
        </tr>
        <tr>
          <td><span class="html-attr">prefetch</span></td>
          <td>Baixa prioridade / tempo ocioso</td>
          <td>Para próximas navegações</td>
          <td>Próxima rota, <em>chunk</em> de modal/checkout</td>
        </tr>
        <tr>
          <td><span class="html-attr">preconnect</span></td>
          <td>Antecipado (DNS + TCP + TLS)</td>
          <td>N/A (prepara conexão)</td>
          <td>CDNs de fontes, APIs críticas de terceiros</td>
        </tr>
        <tr>
          <td><span class="html-attr">fetchpriority</span></td>
          <td>Ajusta prioridade relativa (<code>high</code>, <code>low</code>, <code>auto</code>)</td>
          <td>Segue o mecanismo do recurso</td>
          <td>Destacar imagem LCP ou rebaixar imagens secundárias</td>
        </tr>
      </tbody>
    </table>

    <h3>Código comentado</h3>
    <pre class="html-code-box"><code><span class="punct">&lt;!</span><span class="tag-name">doctype html</span><span class="punct">&gt;&lt;</span><span class="tag-name">html</span> <span class="attr-name">lang</span><span class="punct">=</span><span class="attr-val">"pt-BR"</span><span class="punct">&gt;&lt;</span><span class="tag-name">head</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">meta</span> <span class="attr-name">charset</span><span class="punct">=</span><span class="attr-val">"utf-8"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">title</span><span class="punct">&gt;</span><span class="text-val">Carregamento Moderno</span><span class="punct">&lt;/</span><span class="tag-name">title</span><span class="punct">&gt;</span>

  <span class="comment">&lt;!-- 1. Antecipa DNS, TCP e TLS para origens críticas --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">link</span> <span class="attr-name">rel</span><span class="punct">=</span><span class="attr-val">"preconnect"</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"https://fonts.gstatic.com"</span> <span class="attr-name">crossorigin</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">link</span> <span class="attr-name">rel</span><span class="punct">=</span><span class="attr-val">"preconnect"</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"https://api.exemplo.com"</span><span class="punct">&gt;</span>

  <span class="comment">&lt;!-- 2. Pré-carrega fonte crítica da navegação atual (evita FOIT/layout shift) --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">link</span> <span class="attr-name">rel</span><span class="punct">=</span><span class="attr-val">"preload"</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"/assets/inter-var.woff2"</span> <span class="attr-name">as</span><span class="punct">=</span><span class="attr-val">"font"</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"font/woff2"</span> <span class="attr-name">crossorigin</span><span class="punct">&gt;</span>

  <span class="comment">&lt;!-- 3. Pré-busca recurso provável da próxima página --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">link</span> <span class="attr-name">rel</span><span class="punct">=</span><span class="attr-val">"prefetch"</span> <span class="attr-name">href</span><span class="punct">=</span><span class="attr-val">"/checkout.html"</span> <span class="attr-name">as</span><span class="punct">=</span><span class="attr-val">"document"</span><span class="punct">&gt;</span>

  <span class="comment">&lt;!-- 4. Scripts: ordem garantida com defer; independência com async --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">script</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"/js/core.js"</span> <span class="attr-name">defer</span><span class="punct">&gt;&lt;/</span><span class="tag-name">script</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">script</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"/js/ui.js"</span> <span class="attr-name">defer</span><span class="punct">&gt;&lt;/</span><span class="tag-name">script</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">script</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"https://analytics.exemplo.com/tag.js"</span> <span class="attr-name">async</span><span class="punct">&gt;&lt;/</span><span class="tag-name">script</span><span class="punct">&gt;&lt;/</span><span class="tag-name">head</span><span class="punct">&gt;&lt;</span><span class="tag-name">body</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">main</span><span class="punct">&gt;</span>
    <span class="comment">&lt;!-- 5. Eleva prioridade da imagem principal (LCP) --&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">img</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"/img/hero.webp"</span> <span class="attr-name">alt</span><span class="punct">=</span><span class="attr-val">"Painel de telemetria"</span> <span class="attr-name">fetchpriority</span><span class="punct">=</span><span class="attr-val">"high"</span> <span class="attr-name">decoding</span><span class="punct">=</span><span class="attr-val">"async"</span><span class="punct">&gt;</span>

    <span class="comment">&lt;!-- 6. Reduz prioridade de miniaturas fora da dobra --&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">img</span> <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"/img/thumb-1.webp"</span> <span class="attr-name">alt</span><span class="punct">=</span><span class="attr-val">"Detalhe 1"</span> <span class="attr-name">loading</span><span class="punct">=</span><span class="attr-val">"lazy"</span> <span class="attr-name">fetchpriority</span><span class="punct">=</span><span class="attr-val">"low"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">main</span><span class="punct">&gt;&lt;/</span><span class="tag-name">body</span><span class="punct">&gt;&lt;/</span><span class="tag-name">html</span><span class="punct">&gt;</span></code></pre>

    <p>
    <strong>Atenção didática:</strong> <code class="html-tag">&lt;link <span class="html-attr">rel="preload"</span>&gt;</code>
    desperdiça banda (e gera aviso no console) se o recurso não for efetivamente usado poucos
    segundos depois. Para fontes, o <span class="html-attr">crossorigin</span> precisa bater com o
    comportamento CORS da requisição.
    </p>

    <hr>








    <h1> Atributos de Dados e Microdados: <span class="html-attr">data-*</span>, <span class="html-attr">hidden</span>, <span class="html-attr">inert</span>, <span class="html-attr">contenteditable</span>, <span class="html-attr">spellcheck</span> e <span class="html-attr">translate</span></h1>

    <p>
    O HTML oferece atributos globais para transportar metadados leves e controlar
    interatividade/acessibilidade sem recorrer a <em>hacks</em> de CSS ou JS.
    </p>
    <ul>
      <li><span class="html-attr">data-*</span>: guarda dados privados da aplicação no DOM (acessíveis via <code>element.dataset.userId</code> em <em>camelCase</em>). Não substitui estado complexo nem deve conter segredos.</li>
      <li><span class="html-attr">hidden</span>: oculta o elemento visualmente e da acessibilidade. Com <span class="html-attr">hidden="until-found"</span>, o navegador permite que o <em>Find in Page</em> (<code>Ctrl+F</code> / <code>Cmd+F</code>) localize o texto e dispare o evento <code>beforematch</code>.</li>
      <li><span class="html-attr">inert</span>: bloqueia foco de teclado, cliques, seleção e exposição na árvore de acessibilidade para uma subárvore inteira (ideal para o fundo atrás de um modal ou <em>drawer</em>).</li>
      <li><span class="html-attr">contenteditable</span>: torna o elemento editável (<code>"true"</code>, <code>"false"</code>, ou <code>"plaintext-only"</code> quando disponível). Exige cuidado com sanitização e acessibilidade.</li>
      <li><span class="html-attr">spellcheck</span>: controla verificação ortográfica (<code>"true"</code> / <code>"false"</code>).</li>
      <li><span class="html-attr">translate</span>: indica a tradutores automáticos (navegador/extensões) se o trecho deve ser traduzido (<code>"yes"</code> / <code>"no"</code>).</li>
    </ul>

    <h3>Código comentado</h3>
    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">section</span> <span class="attr-name">aria-label</span><span class="punct">=</span><span class="attr-val">"Editor de notas"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">article</span>
    <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"nota-1"</span>
    <span class="attr-name">data-nota-id</span><span class="punct">=</span><span class="attr-val">"402"</span>
    <span class="attr-name">data-categoria</span><span class="punct">=</span><span class="attr-val">"arquitetura"</span>
    <span class="attr-name">contenteditable</span><span class="punct">=</span><span class="attr-val">"plaintext-only"</span>
    <span class="attr-name">spellcheck</span><span class="punct">=</span><span class="attr-val">"true"</span>
    <span class="attr-name">translate</span><span class="punct">=</span><span class="attr-val">"yes"</span><span class="punct">&gt;</span>
    <span class="text-val">Revisar RFC de cache HTTP antes da reunião.</span>
  <span class="punct">&lt;/</span><span class="tag-name">article</span><span class="punct">&gt;</span>

  <span class="comment">&lt;!-- Marca/código que não deve ser traduzido automaticamente --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">Comando: </span><span class="punct">&lt;</span><span class="tag-name">code</span> <span class="attr-name">translate</span><span class="punct">=</span><span class="attr-val">"no"</span><span class="punct">&gt;</span><span class="text-val">npm run build</span><span class="punct">&lt;/</span><span class="tag-name">code</span><span class="punct">&gt;&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>

  <span class="comment">&lt;!-- Conteúdo recolhido que ainda pode ser achado via busca do navegador --&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">div</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"notas-arquivadas"</span> <span class="attr-name">hidden</span><span class="punct">=</span><span class="attr-val">"until-found"</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">p</span><span class="punct">&gt;</span><span class="text-val">Nota antiga #019: migração concluída.</span><span class="punct">&lt;/</span><span class="tag-name">p</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">div</span><span class="punct">&gt;&lt;/</span><span class="tag-name">section</span><span class="punct">&gt;&lt;!-- Fundo bloqueado enquanto um diálogo está aberto --&gt;&lt;</span><span class="tag-name">div</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"app-shell"</span> <span class="attr-name">inert</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">button</span> <span class="attr-name">type</span><span class="punct">=</span><span class="attr-val">"button"</span><span class="punct">&gt;</span><span class="text-val">Ação bloqueada</span><span class="punct">&lt;/</span><span class="tag-name">button</span><span class="punct">&gt;&lt;/</span><span class="tag-name">div</span><span class="punct">&gt;&lt;</span><span class="tag-name">script</span><span class="punct">&gt;</span>
  <span class="text-val">const nota = document.querySelector('#nota-1');
  console.log(nota.dataset.notaId);    // "402"
  console.log(nota.dataset.categoria); // "arquitetura"

  document.querySelector('#notas-arquivadas')
    .addEventListener('beforematch', (e) =&gt; {
      e.currentTarget.hidden = false;
    });</span><span class="punct">&lt;/</span><span class="tag-name">script</span><span class="punct">&gt;</span></code></pre>

    <p>
    <strong>Microdados (esclarecimento):</strong> Quando o programa menciona microdados, refere-se ao
    padrão HTML <em>Microdata</em> (<code>itemscope</code>, <code>itemtype</code>, <code>itemprop</code>)
    para embutir vocabulários como Schema.org diretamente nas tags. Na prática, JSON-LD
    (<code class="html-tag">&lt;script <span class="html-attr">type="application/ld+json"</span>&gt;</code>)
    costuma ser preferido por separar dados estruturados do <em>markup</em>, mas Microdata continua
    válido na especificação.
    </p>

    <hr>


    <h1> Templates e Componentes: <code class="html-tag">&lt;template&gt;</code>, <code class="html-tag">&lt;slot&gt;</code>, Custom Elements e Shadow DOM</h1>

    <p>
    A plataforma web permite criar componentes encapsulados sem depender de <em>frameworks</em>:
    </p>
    <ol>
      <li><code class="html-tag">&lt;template&gt;</code>: fragmento HTML inerte. Não renderiza na tela, não executa scripts embutidos até ser clonado e inserido no DOM.</li>
      <li><strong>Shadow DOM:</strong> cria uma árvore DOM isolada (com escopo de estilos e eventos), anexada via <code>attachShadow({ mode: 'open' })</code>.</li>
      <li><code class="html-tag">&lt;slot&gt;</code>: ponto de projeção dentro do Shadow DOM onde o conteúdo filho passado pelo usuário (<em>Light DOM</em>) é encaixado.</li>
      <li><strong>Custom Elements:</strong> registra uma tag personalizada (sempre com hífen, ex.: <code>cartao-alerta</code>) herdando de <code>HTMLElement</code>.</li>
    </ol>

    <h3>Código comentado</h3>
    <pre class="html-code-box"><code><span class="punct">&lt;</span><span class="tag-name">template</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"tmpl-alerta"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">style</span><span class="punct">&gt;</span>
    <span class="text-val">:host {
      display: block;
      border-left: 4px solid var(--cor-alerta, #0f766e);
      padding: 0.75rem 1rem;
      border-radius: 6px;
      font-family: system-ui, sans-serif;
    }
    ::slotted([slot="titulo"]) {
      font-weight: 700;
      display: block;
      margin-bottom: 0.25rem;
    }</span>
  <span class="punct">&lt;/</span><span class="tag-name">style</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">div</span> <span class="attr-name">role</span><span class="punct">=</span><span class="attr-val">"region"</span> <span class="attr-name">aria-label</span><span class="punct">=</span><span class="attr-val">"Alerta"</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">slot</span> <span class="attr-name">name</span><span class="punct">=</span><span class="attr-val">"titulo"</span><span class="punct">&gt;</span><span class="text-val">Aviso</span><span class="punct">&lt;/</span><span class="tag-name">slot</span><span class="punct">&gt;</span>
    <span class="punct">&lt;</span><span class="tag-name">slot</span><span class="punct">&gt;</span><span class="text-val">Conteúdo padrão do alerta.</span><span class="punct">&lt;/</span><span class="tag-name">slot</span><span class="punct">&gt;</span>
  <span class="punct">&lt;/</span><span class="tag-name">div</span><span class="punct">&gt;&lt;/</span><span class="tag-name">template</span><span class="punct">&gt;&lt;</span><span class="tag-name">cartao-alerta</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">span</span> <span class="attr-name">slot</span><span class="punct">=</span><span class="attr-val">"titulo"</span><span class="punct">&gt;</span><span class="text-val">Manutenção programada</span><span class="punct">&lt;/</span><span class="tag-name">span</span><span class="punct">&gt;</span>
  <span class="text-val">O serviço ficará indisponível por 5 minutos às 02:00.</span><span class="punct">&lt;/</span><span class="tag-name">cartao-alerta</span><span class="punct">&gt;&lt;</span><span class="tag-name">script</span><span class="punct">&gt;</span>
  <span class="text-val">class CartaoAlerta extends HTMLElement {
    constructor() {
      super();
      const shadow = this.attachShadow({ mode: 'open' });
      const template = document.querySelector('#tmpl-alerta');
      shadow.appendChild(template.content.cloneNode(true));
    }
  }

  customElements.define('cartao-alerta', CartaoAlerta);</span><span class="punct">&lt;/</span><span class="tag-name">script</span><span class="punct">&gt;</span></code></pre>

    <hr>


    <h1> Gráficos e Embed: <code class="html-tag">&lt;svg&gt;</code> Acessível, <code class="html-tag">&lt;canvas&gt;</code> e <code class="html-tag">&lt;iframe&gt;</code></h1>

    <p>
    Cada mídia tem um papel diferente:
    </p>
    <ul>
      <li><code class="html-tag">&lt;svg&gt;</code>: vetorial e parte do DOM. Ideal para ícones, diagramas e gráficos interativos. Para acessibilidade, use <span class="html-attr">role="img"</span>, <code class="html-tag">&lt;title&gt;</code> e <code class="html-tag">&lt;desc&gt;</code>, referenciados por <span class="html-attr">aria-labelledby</span>.</li>
      <li><code class="html-tag">&lt;canvas&gt;</code>: <em>bitmap</em> controlado por JavaScript. Excelente para jogos, partículas ou séries temporais de altíssima frequência, mas não expõe cada forma ao DOM por padrão — exige <em>fallback</em> textual e controles acessíveis externos.</li>
      <li><code class="html-tag">&lt;iframe&gt;</code>: isola outro documento. Sempre restrinja capacidades com <span class="html-attr">sandbox</span>, controle envio de origem com <span class="html-attr">referrerpolicy</span> e libere explicitamente recursos necessários (como câmera ou <em>fullscreen</em>) com <span class="html-attr">allow</span>.</li>
    </ul>

    <h3>Código comentado</h3>
    <pre class="html-code-box"><code><span class="comment">&lt;!-- 1. SVG acessível --&gt;</span><span class="punct">&lt;</span><span class="tag-name">svg</span> <span class="attr-name">width</span><span class="punct">=</span><span class="attr-val">"240"</span> <span class="attr-name">height</span><span class="punct">=</span><span class="attr-val">"60"</span> <span class="attr-name">viewBox</span><span class="punct">=</span><span class="attr-val">"0 0 240 60"</span> <span class="attr-name">role</span><span class="punct">=</span><span class="attr-val">"img"</span> <span class="attr-name">aria-labelledby</span><span class="punct">=</span><span class="attr-val">"svg-titulo svg-desc"</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">title</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"svg-titulo"</span><span class="punct">&gt;</span><span class="text-val">Crescimento de latência</span><span class="punct">&lt;/</span><span class="tag-name">title</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">desc</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"svg-desc"</span><span class="punct">&gt;</span><span class="text-val">Linha ascendente de 20 ms para 45 ms entre janeiro e março.</span><span class="punct">&lt;/</span><span class="tag-name">desc</span><span class="punct">&gt;</span>
  <span class="punct">&lt;</span><span class="tag-name">polyline</span> <span class="attr-name">fill</span><span class="punct">=</span><span class="attr-val">"none"</span> <span class="attr-name">stroke</span><span class="punct">=</span><span class="attr-val">"#0f766e"</span> <span class="attr-name">stroke-width</span><span class="punct">=</span><span class="attr-val">"3"</span> <span class="attr-name">points</span><span class="punct">=</span><span class="attr-val">"10,48 120,30 230,12"</span> <span class="punct">/&gt;&lt;/</span><span class="tag-name">svg</span><span class="punct">&gt;</span><span class="comment">&lt;!-- 2. Canvas com fallback e descrição --&gt;</span><span class="punct">&lt;</span><span class="tag-name">canvas</span> <span class="attr-name">id</span><span class="punct">=</span><span class="attr-val">"grafico-fps"</span> <span class="attr-name">width</span><span class="punct">=</span><span class="attr-val">"320"</span> <span class="attr-name">height</span><span class="punct">=</span><span class="attr-val">"120"</span> <span class="attr-name">aria-label</span><span class="punct">=</span><span class="attr-val">"Gráfico de quadros por segundo"</span><span class="punct">&gt;</span>
  <span class="text-val">Seu navegador não suporta canvas. Média recente: 60 FPS.</span><span class="punct">&lt;/</span><span class="tag-name">canvas</span><span class="punct">&gt;</span><span class="comment">&lt;!-- 3. Iframe endurecido --&gt;</span><span class="punct">&lt;</span><span class="tag-name">iframe</span>
  <span class="attr-name">src</span><span class="punct">=</span><span class="attr-val">"https://player.exemplo.com/embed/123"</span>
  <span class="attr-name">title</span><span class="punct">=</span><span class="attr-val">"Demonstração em vídeo"</span>
  <span class="attr-name">width</span><span class="punct">=</span><span class="attr-val">"560"</span>
  <span class="attr-name">height</span><span class="punct">=</span><span class="attr-val">"315"</span>
  <span class="attr-name">loading</span><span class="punct">=</span><span class="attr-val">"lazy"</span>
  <span class="attr-name">referrerpolicy</span><span class="punct">=</span><span class="attr-val">"strict-origin-when-cross-origin"</span>
  <span class="attr-name">sandbox</span><span class="punct">=</span><span class="attr-val">"allow-scripts allow-same-origin"</span>
  <span class="attr-name">allow</span><span class="punct">=</span><span class="attr-val">"fullscreen; picture-in-picture"</span><span class="punct">&gt;&lt;/</span><span class="tag-name">iframe</span><span class="punct">&gt;&lt;</span><span class="tag-name">script</span><span class="punct">&gt;</span>
  <span class="text-val">const ctx = document.querySelector('#grafico-fps').getContext('2d');
  ctx.fillStyle = '#111827';
  ctx.fillRect(20, 40, 80, 60);
  ctx.fillRect(120, 25, 80, 75);</span><span class="punct">&lt;/</span><span class="tag-name">script</span><span class="punct">&gt;</span></code></pre>

    <p>
    <strong>Cuidado com <span class="html-attr">sandbox</span>:</strong> Combinar
    <code>allow-scripts</code> e <code>allow-same-origin</code> no mesmo
    <code class="html-tag">&lt;iframe&gt;</code> de origem não confiável permite que o documento
    embutido remova a própria <em>sandbox</em> em certos cenários. Use
    <code>allow-same-origin</code> apenas quando o <em>embed</em> for da mesma origem ou de confiança
    explícita.
    </p>

    <hr>


    <h1> Auditoria: Lighthouse, W3C Nu Html Checker e Árvore de Acessibilidade</h1>

    <p>
    HTML válido e semântico reduz <em>bugs</em> silenciosos e melhora a engenharia de ponta a ponta:
    </p>
    <ol>
      <li><strong>W3C Nu Html Checker</strong> (CLI, API ou interface web): valida sintaxe, aninhamento proibido, atributos obsoletos e regras de conteúdo.</li>
      <li><strong>Lighthouse</strong> (DevTools ou CI): mede desempenho (LCP, INP, CLS), acessibilidade automatizada, boas práticas e SEO. Importante: testes automatizados pegam apenas uma fração dos problemas de acessibilidade; combine com navegação por teclado e leitor de tela.</li>
      <li><strong>Árvore de acessibilidade no navegador</strong> (Chrome/Edge/Firefox DevTools): confirma <code>role</code>, <code>name</code>, estados (<code>aria-expanded</code>, <code>inert</code>, <code>hidden</code>) e relações (<code>aria-labelledby</code>) que chegam às APIs do sistema operacional.</li>
    </ol>

    <h3>Exemplo de fluxo em terminal / CI</h3>
    <pre class="html-code-box"><code><span class="comment"># 1. Validação estrita de HTML (exemplo via vnu-jar / CLI)</span>
<span class="text-val">vnu --skip-non-html dist/</span>
<span class="comment"># 2. Auditoria automatizada com Lighthouse em modo headless</span>
<span class="text-val">npx lighthouse http://localhost:4173 --only-categories=performance,accessibility,best-practices --output=json --output-path=./lh-report.json</span></code></pre>

    <hr>

    <!-- ================= EXERCÍCIO DE FIXAÇÃO ================= -->

    <h2>Exercício de fixação (rápido)</h2>
    <p>
    Identifique o problema em:
    <code class="html-tag">&lt;script <span class="html-attr">async</span> <span class="html-attr">src="/app.js"</span>&gt;&lt;/script&gt;</code>
    quando <code>/app.js</code> faz <code>document.querySelector('#lista').append(...)</code> assumindo
    que o HTML já terminou de carregar. <strong>Resposta:</strong> <code>async</code> não garante que o
    DOM esteja completo nem a ordem entre múltiplos scripts; use <span class="html-attr">defer</span>
    (ou <code>type="module"</code>, que também é diferido por padrão).
    </p>

    <p>
    Se quiser aprofundar algum desses tópicos, posso montar um laboratório prático (por exemplo, um
    <em>Custom Element</em> completo com testes de acessibilidade ou um <em>checklist</em> de
    <em>tuning</em> de LCP/INP).
    </p>










  `
});