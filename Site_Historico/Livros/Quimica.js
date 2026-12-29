// ==========================================================================
// LIVRO 17 — QUÍMICA (DALTON, THOMSON E RUTHERFORD; SEM BOHR)
// ==========================================================================
livros.push({
  id: 17,
  titulo: "Quimica",
  capa: "capas/Quimica/Quimica.jpeg",
  conteudo: `
    <div class="quimica-style">
      <!-- ==================== CAPÍTULO 01: MODELOS ATÔMICOS ==================== -->
      <h2>CAPÍTULO 01 — MODELOS ATÔMICOS</h2>

      <h3>Introdução</h3>
      <p>
      Desde a Antiguidade, o ser humano procura compreender do que a matéria é formada.
      Todos os corpos são constituídos por partículas extremamente pequenas chamadas
      átomos. Ao longo da história, diferentes cientistas desenvolveram modelos para
      explicar sua estrutura, dando origem aos modelos atômicos.
      </p>  

      <h3>Modelo Atômico de Dalton</h3>
      <figure class="figura-livro figura-esquerda">
        <img src="capas/Quimica/Dalton.jpeg" alt="Modelo atômico de Dalton">
        <figcaption>Dalton</figcaption>
      </figure>
      <p>
      John Dalton propôs que o átomo era uma esfera maciça, indivisível e indestrutível.
      Segundo sua teoria, átomos de um mesmo elemento possuem as mesmas características,
      enquanto átomos de elementos diferentes possuem massas diferentes.
      </p>
      <div class="clear"></div>

      <h3>Modelo Atômico de Thomson</h3>
      <figure class="figura-livro figura-direita">
        <img src="capas/Quimica/Thomson.jpeg" alt="Modelo atômico de Thomson">
        <figcaption>Thomson</figcaption>
      </figure>
      <p>
      Após descobrir o elétron, Thomson concluiu que o átomo possuía estrutura interna.
      Seu modelo descrevia uma esfera de carga positiva contendo elétrons distribuídos
      em seu interior, conhecido como modelo do pudim de passas.
      </p>
      <div class="clear"></div>

      <h3>Modelo Atômico de Rutherford</h3>
      <figure class="figura-livro figura-esquerda">
        <img src="capas/Quimica/Rutherford.jpeg" alt="Modelo atômico de Rutherford">
        <figcaption>Rutherford</figcaption>
      </figure>
      <p>
      Com o experimento da lâmina de ouro, Rutherford demonstrou que o átomo possui um
      pequeno núcleo positivo, concentrando praticamente toda sua massa, enquanto a maior
      parte do volume do átomo é formada por espaço vazio.
      </p>
      <div class="clear"></div>

      <h3>Modelo Atômico de Bohr</h3>
      <figure class="figura-livro figura-direita">
        <img src="capas/Quimica/Bohr.jpeg" alt="Modelo atômico de Rutherford">
        <figcaption>Bohr</figcaption>
      </figure>
      <p>
      Bohr propôs que os elétrons ocupam níveis de energia definidos ao redor do núcleo.
      Eles podem absorver energia para mudar de nível e liberá-la na forma de luz ao
      retornar para níveis inferiores.
      </p>

      <h3>Modelo Quântico</h3>
      <p>
      O modelo quântico estabelece que os elétrons não percorrem órbitas fixas. Eles são
      encontrados em regiões chamadas orbitais, representadas por nuvens eletrônicas que
      indicam a probabilidade de localização dessas partículas.
      </p>

      <h3>Conclusão</h3>
      <p>
      Os modelos atômicos evoluíram conforme novos experimentos foram realizados. Cada
      modelo ampliou o conhecimento sobre a estrutura da matéria e contribuiu para a
      construção do modelo quântico, utilizado atualmente pela ciência.
      </p>

      <hr>

      <!-- ==================== CAPÍTULO 02: LIGAÇÕES QUÍMICAS ==================== -->
      <h2>CAPÍTULO 02 — LIGAÇÕES QUÍMICAS</h2>

      <h3>Introdução</h3>
      <p>
      As ligações químicas são as forças responsáveis por unir os átomos para formar moléculas e compostos. Elas surgem porque os átomos procuram atingir maior estabilidade eletrônica, normalmente completando a camada de valência.
      </p>

      <h3>Ligação Iônica</h3>
      <p>
      A ligação iônica ocorre entre um metal e um ametal por meio da transferência de elétrons.
      </p>
      <p>
      Exemplo:
      <span class="formula">Na</span> transfere um elétron para
      <span class="formula">Cl</span>.
      </p>
      <div class="reacao">
      Na + Cl → Na<sup>+</sup> + Cl<sup>-</sup>
      </div>
      <p>
      O composto formado é o
      <span class="formula">NaCl</span>.
      </p>

      <h3>Ligação Covalente</h3>
      <p>
      Na ligação covalente ocorre o compartilhamento de elétrons entre ametais.
      </p>
      <p>
      Exemplos:
      <span class="formula">H<sub>2</sub>O</span>,
      <span class="formula">CO<sub>2</sub></span>,
      <span class="formula">O<sub>2</sub></span>,
      <span class="formula">N<sub>2</sub></span>.
      </p>

      <h3>Ligação Metálica</h3>
      <p>
      A ligação metálica ocorre entre metais. Os elétrons ficam livres para circular pela estrutura, formando o chamado mar de elétrons, responsável pela elevada condutividade elétrica e térmica.
      </p>

      <h3>Comparação</h3>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Ligação</th>
              <th>Entre</th>
              <th>Elétrons</th>
              <th>Exemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Iônica</td>
              <td>Metal + Ametal</td>
              <td>Transferência</td>
              <td><span class="formula">NaCl</span></td>
            </tr>
            <tr>
              <td>Covalente</td>
              <td>Ametal + Ametal</td>
              <td>Compartilhamento</td>
              <td><span class="formula">H<sub>2</sub>O</span></td>
            </tr>
            <tr>
              <td>Metálica</td>
              <td>Metal + Metal</td>
              <td>Livres</td>
              <td>Fe, Cu, Al</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Resumo</h3>
      <ul>
        <li>Ligação iônica: transferência de elétrons.</li>
        <li>Ligação covalente: compartilhamento de elétrons.</li>
        <li>Ligação metálica: elétrons livres (mar de elétrons).</li>
      </ul>

      <hr>

      <!-- ==================== CAPÍTULO 03: GRUPOS FUNCIONAIS ==================== -->
      <h2>CAPÍTULO 03 — GRUPOS FUNCIONAIS</h2>

      <p>
      A Química Orgânica estuda os compostos formados principalmente por carbono.
      Os grupos funcionais permitem identificar a função química de uma substância e
      prever suas propriedades.
      </p>

      <h3>Hidrocarbonetos</h3>
      <div class="grupo">Grupo funcional: Apenas Carbono e Hidrogênio</div>
      <p>
      Os hidrocarbonetos são compostos constituídos exclusivamente por carbono e hidrogênio.
      São a principal matéria-prima dos combustíveis fósseis.
      </p>
      <div class="exemplo">
        <b>Exemplo</b><br>
        Fórmula molecular: <span class="formula">CH<sub>4</sub></span><br>
        Fórmula condensada: <span class="formula">CH<sub>4</sub></span>
      </div>

      <h3>Álcoois</h3>
      <div class="grupo">Grupo funcional: –OH</div>
      <p>
      Os álcoois possuem uma hidroxila ligada a um carbono saturado.
      </p>
      <div class="exemplo">
        <b>Etanol</b><br>
        Fórmula molecular: <span class="formula">C<sub>2</sub>H<sub>6</sub>O</span><br>
        Condensada: <span class="formula">CH<sub>3</sub>CH<sub>2</sub>OH</span>
      </div>

      <h3>Aldeídos</h3>
      <div class="grupo">Grupo funcional: –CHO</div>
      <p>
      Possuem a carbonila localizada na extremidade da cadeia carbônica.
      </p>
      <div class="exemplo">
        <span class="formula">HCHO</span>
      </div>

      <h3>Cetonas</h3>
      <div class="grupo">Grupo funcional: &gt;C=O</div>
      <p>
      A carbonila fica entre dois carbonos.
      </p>
      <div class="exemplo">
        <span class="formula">CH<sub>3</sub>COCH<sub>3</sub></span>
      </div>

      <h3>Ácidos Carboxílicos</h3>
      <div class="grupo">Grupo funcional: –COOH</div>
      <p>
      Possuem o grupo carboxila e apresentam caráter ácido.
      </p>
      <div class="exemplo">
        <span class="formula">CH<sub>3</sub>COOH</span>
      </div>

      <h3>Formas de Representação</h3>

      <h4>Fórmula Molecular</h4>
      <div class="representacao">
        <span class="formula">H<sub>2</sub>O</span><br>
        <span class="formula">CO<sub>2</sub></span><br>
        <span class="formula">C<sub>2</sub>H<sub>6</sub>O</span>
      </div>
      <p>Mostra apenas a quantidade de átomos presentes na molécula.</p>

      <h4>Fórmula Estrutural</h4>
      <pre class="estrutura">
H   H
|   |
H-C-C-O-H
|   |
H   H
      </pre>
      <p>Representa todas as ligações químicas.</p>

      <h4>Fórmula Condensada</h4>
      <div class="representacao">
        <span class="formula">CH<sub>3</sub>CH<sub>2</sub>OH</span><br>
        <span class="formula">CH<sub>3</sub>COOH</span>
      </div>
      <p>Agrupa os átomos sem desenhar todas as ligações.</p>

      <h4>Fórmula Simplificada</h4>
      <pre class="estrutura">
 /\\
/  \\
      </pre>
      <p>Cada vértice representa um átomo de carbono.</p>

      <h4>Fórmula Espacial</h4>
      <p>
      Representa a molécula em três dimensões utilizando linhas, cunhas cheias e cunhas tracejadas.
      </p>
      <div class="obs">
        <b>Importante</b>
        <p>A fórmula espacial é muito utilizada para compreender a geometria molecular e a estereoquímica.</p>
      </div>

      <h3>Comparação</h3>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Representação</th>
              <th>O que mostra</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Molecular</td>
              <td>Quantidade de átomos.</td>
            </tr>
            <tr>
              <td>Estrutural</td>
              <td>Todas as ligações.</td>
            </tr>
            <tr>
              <td>Condensada</td>
              <td>Ligações resumidas.</td>
            </tr>
            <tr>
              <td>Simplificada</td>
              <td>Cadeia carbônica.</td>
            </tr>
            <tr>
              <td>Espacial</td>
              <td>Geometria tridimensional.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="resumo">
        <h3>Resumo</h3>
        <ul>
          <li>Hidrocarbonetos → Apenas carbono e hidrogênio.</li>
          <li>Álcoois → Grupo <span class="formula">–OH</span>.</li>
          <li>Aldeídos → Grupo <span class="formula">–CHO</span>.</li>
          <li>Cetonas → Grupo <span class="formula">&gt;C=O</span>.</li>
          <li>Ácidos carboxílicos → Grupo <span class="formula">–COOH</span>.</li>
        </ul>
      </div>

      <hr>

      <!-- ==================== CAPÍTULO 04: NOMENCLATURA ORGÂNICA ==================== -->
      <h2>CAPÍTULO 04 — NOMENCLATURA DAS FÓRMULAS ORGÂNICAS</h2>

      <p>
      A nomenclatura química é o sistema utilizado para dar nomes aos compostos de forma padronizada. Essas regras são definidas pela IUPAC (União Internacional de Química Pura e Aplicada) e permitem que qualquer cientista identifique uma substância apenas pelo seu nome.
      </p>
      <p>
      Na Química Orgânica, o nome de uma molécula é formado pela combinação de três partes: o prefixo, o infixo e o sufixo. Cada uma delas fornece uma informação específica sobre a estrutura da molécula.
      </p>

      <h3>Estrutura da Nomenclatura</h3>
      <p>O nome de um composto orgânico é formado pela seguinte estrutura:</p>
      <p class="estrutura">Prefixo + Infixo + Sufixo</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Parte</th>
              <th>Indica</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Prefixo</td>
              <td>Quantidade de carbonos da cadeia principal.</td>
            </tr>
            <tr>
              <td>Infixo</td>
              <td>Tipo de ligação entre os carbonos.</td>
            </tr>
            <tr>
              <td>Sufixo</td>
              <td>Grupo funcional presente na molécula.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Prefixos</h3>
      <p>O prefixo informa quantos átomos de carbono existem na cadeia principal.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Carbonos</th>
              <th>Prefixo</th>
              <th>Exemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>Met</td><td>Metano</td></tr>
            <tr><td>2</td><td>Et</td><td>Etano</td></tr>
            <tr><td>3</td><td>Prop</td><td>Propano</td></tr>
            <tr><td>4</td><td>But</td><td>Butano</td></tr>
            <tr><td>5</td><td>Pent</td><td>Pentano</td></tr>
            <tr><td>6</td><td>Hex</td><td>Hexano</td></tr>
            <tr><td>7</td><td>Hept</td><td>Heptano</td></tr>
            <tr><td>8</td><td>Oct</td><td>Octano</td></tr>
            <tr><td>9</td><td>Non</td><td>Nonano</td></tr>
            <tr><td>10</td><td>Dec</td><td>Decano</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Infixos</h3>
      <p>O infixo indica o tipo de ligação existente entre os carbonos da cadeia.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Ligação</th>
              <th>Infixo</th>
              <th>Exemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Apenas simples</td><td>an</td><td>Etano</td></tr>
            <tr><td>Uma dupla</td><td>en</td><td>Eteno</td></tr>
            <tr><td>Uma tripla</td><td>in</td><td>Etino</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Sufixos</h3>
      <p>O sufixo identifica o grupo funcional presente no composto.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Grupo Funcional</th>
              <th>Sufixo</th>
              <th>Exemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Hidrocarboneto</td><td>o</td><td>Metano</td></tr>
            <tr><td>Álcool</td><td>ol</td><td>Etanol</td></tr>
            <tr><td>Aldeído</td><td>al</td><td>Etanal</td></tr>
            <tr><td>Cetona</td><td>ona</td><td>Propanona</td></tr>
            <tr><td>Ácido Carboxílico</td><td>oico</td><td>Ácido etanoico</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Como Nomear um Composto</h3>
      <p>Para descobrir o nome de uma substância orgânica, siga três etapas:</p>
      <ol>
        <li>Conte a quantidade de carbonos da cadeia principal.</li>
        <li>Verifique se há ligações simples, duplas ou triplas.</li>
        <li>Identifique o grupo funcional da molécula.</li>
      </ol>
      <p>A união dessas três informações forma o nome oficial do composto.</p>

      <h3>Exemplos</h3>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Fórmula</th>
              <th>Nome</th>
              <th>Justificativa</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="formula">CH<sub>4</sub></span></td><td>Metano</td><td>1 carbono, ligação simples, hidrocarboneto.</td></tr>
            <tr><td><span class="formula">C<sub>2</sub>H<sub>6</sub></span></td><td>Etano</td><td>2 carbonos, ligação simples.</td></tr>
            <tr><td><span class="formula">C<sub>2</sub>H<sub>4</sub></span></td><td>Eteno</td><td>2 carbonos, ligação dupla.</td></tr>
            <tr><td><span class="formula">C<sub>2</sub>H<sub>2</sub></span></td><td>Etino</td><td>2 carbonos, ligação tripla.</td></tr>
            <tr><td><span class="formula">CH<sub>3</sub>OH</span></td><td>Metanol</td><td>Álcool com 1 carbono.</td></tr>
            <tr><td><span class="formula">CH<sub>3</sub>CH<sub>2</sub>OH</span></td><td>Etanol</td><td>Álcool com 2 carbonos.</td></tr>
            <tr><td><span class="formula">CH<sub>3</sub>CHO</span></td><td>Etanal</td><td>Aldeído.</td></tr>
            <tr><td><span class="formula">CH<sub>3</sub>COCH<sub>3</sub></span></td><td>Propanona</td><td>Cetona.</td></tr>
            <tr><td><span class="formula">CH<sub>3</sub>COOH</span></td><td>Ácido etanoico</td><td>Ácido carboxílico.</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Nomes Populares</h3>
      <p>Alguns compostos possuem nomes populares amplamente utilizados no dia a dia.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Nome Oficial</th>
              <th>Nome Popular</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Metanal</td><td>Formaldeído</td></tr>
            <tr><td>Propanona</td><td>Acetona</td></tr>
            <tr><td>Etanol</td><td>Álcool etílico</td></tr>
            <tr><td>Ácido etanoico</td><td>Ácido acético</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Resumo</h3>
      <p>
      A nomenclatura dos compostos orgânicos é formada por três partes: prefixo, infixo e sufixo. O prefixo informa a quantidade de carbonos, o infixo indica o tipo de ligação entre eles e o sufixo identifica o grupo funcional. Conhecer essas regras permite interpretar e nomear corretamente a maioria dos compostos estudados na Química Orgânica.
      </p>

      <hr>

      <!-- ==================== CAPÍTULO 05: FUNÇÕES INORGÂNICAS ==================== -->
      <h2>CAPÍTULO 05 — FUNÇÕES INORGÂNICAS</h2>

      <p>
      As funções inorgânicas são grupos de substâncias que apresentam propriedades químicas semelhantes devido à presença de determinados íons ou características estruturais em comum. O estudo dessas funções permite compreender inúmeras reações químicas presentes na natureza, na indústria e no cotidiano.
      </p>
      <p>Segundo a teoria de Arrhenius, as funções inorgânicas são divididas em quatro grandes grupos:</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Função</th>
              <th>Característica Principal</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Ácidos</td><td>Liberam íons H<sup>+</sup> em solução aquosa.</td></tr>
            <tr><td>Bases</td><td>Liberam íons OH<sup>-</sup> em solução aquosa.</td></tr>
            <tr><td>Sais</td><td>São formados pela reação entre um ácido e uma base.</td></tr>
            <tr><td>Óxidos</td><td>São compostos binários formados por oxigênio e outro elemento.</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Ácidos</h3>
      <p>
      Os ácidos são substâncias que, quando dissolvidas em água, sofrem ionização e liberam íons hidrogênio (H<sup>+</sup>). Esses íons são responsáveis pelas propriedades características dos ácidos.
      </p>
      <p>
      Os ácidos estão presentes em diversos produtos do cotidiano, como o ácido acético do vinagre, o ácido cítrico das frutas e o ácido clorídrico encontrado no estômago.
      </p>
      <div class="obs">
        <b>Importante</b>
        <p>Segundo Arrhenius, somente substâncias capazes de liberar H<sup>+</sup> em água são consideradas ácidos.</p>
      </div>

      <h3>Características dos Ácidos</h3>
      <ul>
        <li>Possuem sabor azedo (nunca devem ser provados em laboratório).</li>
        <li>Apresentam pH menor que 7.</li>
        <li>Conduzem corrente elétrica quando dissolvidos em água.</li>
        <li>Alteram a cor de indicadores ácido-base.</li>
        <li>Reagem com bases formando sais e água.</li>
        <li>Podem reagir com metais liberando gás hidrogênio.</li>
      </ul>

      <h3>Classificação dos Ácidos</h3>
      <p>Os ácidos podem ser classificados conforme a presença ou ausência de oxigênio em sua composição.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Descrição</th>
              <th>Exemplos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hidrácidos</td>
              <td>Não possuem oxigênio.</td>
              <td><span class="formula">HCl</span>, <span class="formula">HF</span>, <span class="formula">HBr</span></td>
            </tr>
            <tr>
              <td>Oxiácidos</td>
              <td>Possuem oxigênio.</td>
              <td><span class="formula">H<sub>2</sub>SO<sub>4</sub></span>, <span class="formula">HNO<sub>3</sub></span>, <span class="formula">H<sub>3</sub>PO<sub>4</sub></span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Força dos Ácidos</h3>
      <p>
      Nem todos os ácidos liberam a mesma quantidade de íons H<sup>+</sup>. Dependendo da facilidade com que sofrem ionização, eles podem ser classificados como fortes ou fracos.
      </p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Classificação</th>
              <th>Característica</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Ácidos fortes</td><td>Ionizam quase totalmente em água.</td></tr>
            <tr><td>Ácidos moderados</td><td>Ionizam parcialmente.</td></tr>
            <tr><td>Ácidos fracos</td><td>Ionizam apenas uma pequena parte das moléculas.</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Principais Ácidos Fortes</h3>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Fórmula</th>
              <th>Nome</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="formula">HCl</span></td><td>Ácido clorídrico</td></tr>
            <tr><td><span class="formula">HBr</span></td><td>Ácido bromídrico</td></tr>
            <tr><td><span class="formula">HI</span></td><td>Ácido iodídrico</td></tr>
            <tr><td><span class="formula">HNO<sub>3</sub></span></td><td>Ácido nítrico</td></tr>
            <tr><td><span class="formula">HClO<sub>4</sub></span></td><td>Ácido perclórico</td></tr>
            <tr><td><span class="formula">H<sub>2</sub>SO<sub>4</sub></span></td><td>Ácido sulfúrico</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Ionização dos Ácidos</h3>
      <p>Ionização é o processo pelo qual um ácido molecular produz íons quando dissolvido em água.</p>
      <div class="exemplo">
        <h4>Exemplo</h4>
        <p class="reacao">HCl + H<sub>2</sub>O → H<sub>3</sub>O<sup>+</sup> + Cl<sup>-</sup></p>
        <p>Observe que o ácido clorídrico libera íons H<sup>+</sup>, formando o íon hidrônio (H<sub>3</sub>O<sup>+</sup>).</p>
      </div>

      <h3>Grau de Ionização</h3>
      <p>O grau de ionização indica a porcentagem de moléculas que realmente sofreram ionização em solução aquosa.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Grau de Ionização</th>
              <th>Classificação</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Maior que 50%</td><td>Ácido forte</td></tr>
            <tr><td>Entre 5% e 50%</td><td>Ácido moderado</td></tr>
            <tr><td>Menor que 5%</td><td>Ácido fraco</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Nomenclatura dos Ácidos</h3>
      <p>Os ácidos recebem nomes diferentes conforme sejam hidrácidos ou oxiácidos.</p>

      <h4>Hidrácidos</h4>
      <p>A nomenclatura segue a regra:</p>
      <p class="estrutura">Ácido + nome do elemento + ídrico</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Fórmula</th>
              <th>Nome</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="formula">HF</span></td><td>Ácido fluorídrico</td></tr>
            <tr><td><span class="formula">HCl</span></td><td>Ácido clorídrico</td></tr>
            <tr><td><span class="formula">HBr</span></td><td>Ácido bromídrico</td></tr>
            <tr><td><span class="formula">HI</span></td><td>Ácido iodídrico</td></tr>
            <tr><td><span class="formula">H<sub>2</sub>S</span></td><td>Ácido sulfídrico</td></tr>
          </tbody>
        </table>
      </div>

      <h4>Oxiácidos</h4>
      <p>Os oxiácidos recebem nomes conforme o número de oxidação do elemento central.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Terminação</th>
              <th>Exemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>-ico</td><td>Ácido sulfúrico</td></tr>
            <tr><td>-oso</td><td>Ácido sulfuroso</td></tr>
          </tbody>
        </table>
      </div>

      <h4>Principais Oxiácidos</h4>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Fórmula</th>
              <th>Nome</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="formula">H<sub>2</sub>SO<sub>4</sub></span></td><td>Ácido sulfúrico</td></tr>
            <tr><td><span class="formula">H<sub>2</sub>SO<sub>3</sub></span></td><td>Ácido sulfuroso</td></tr>
            <tr><td><span class="formula">HNO<sub>3</sub></span></td><td>Ácido nítrico</td></tr>
            <tr><td><span class="formula">HNO<sub>2</sub></span></td><td>Ácido nitroso</td></tr>
            <tr><td><span class="formula">H<sub>3</sub>PO<sub>4</sub></span></td><td>Ácido fosfórico</td></tr>
            <tr><td><span class="formula">H<sub>2</sub>CO<sub>3</sub></span></td><td>Ácido carbônico</td></tr>
          </tbody>
        </table>
      </div>

      <div class="resumo">
        <h3>Resumo</h3>
        <ul>
          <li>Ácidos liberam H<sup>+</sup> em água.</li>
          <li>Podem ser hidrácidos ou oxiácidos.</li>
          <li>São classificados em fortes, moderados e fracos.</li>
          <li>Sofrem ionização quando dissolvidos em água.</li>
          <li>Possuem regras próprias de nomenclatura.</li>
        </ul>
      </div>

      <hr>

      <!-- ==================== CAPÍTULO 06: TERMOQUÍMICA ==================== -->
      <h2>CAPÍTULO 06 — TERMOQUÍMICA, COMBUSTÃO E TRANSIÇÕES ELETRÔNICAS</h2>

      <p>
      A Química estuda não apenas a composição das substâncias, mas também a energia envolvida nas transformações químicas. Sempre que uma reação ocorre, há troca de energia entre o sistema e o ambiente. Essa energia pode ser liberada ou absorvida, influenciando diretamente o comportamento da reação.
      </p>
      <p>
      O estudo dessas transformações energéticas recebe o nome de <strong>Termoquímica</strong>. Esse ramo da Química é essencial para compreender fenômenos como a combustão dos combustíveis, o funcionamento dos motores, a produção de energia elétrica, a respiração celular e diversos processos industriais.
      </p>
      <p>
      Neste capítulo serão abordados os conceitos de entalpia, reações endotérmicas e exotérmicas, cálculo da variação de entalpia, combustão e as transições eletrônicas responsáveis pelas diferentes cores observadas no teste de chama.
      </p>

      <h3>O que é Termoquímica?</h3>
      <p>
      A Termoquímica é o ramo da Química que estuda o calor envolvido nas reações químicas e nas transformações físicas da matéria.
      </p>
      <p>
      Quando ocorre uma reação química, as ligações químicas existentes nos reagentes são rompidas e novas ligações são formadas. Durante esse processo ocorre troca de energia, normalmente na forma de calor.
      </p>
      <p>
      Essa energia pode ser liberada para o ambiente ou absorvida dele, dependendo da reação.
      </p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Tipo de reação</th>
              <th>Troca de energia</th>
              <th>ΔH</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Exotérmica</td><td>Libera calor.</td><td>Negativo (ΔH &lt; 0)</td></tr>
            <tr><td>Endotérmica</td><td>Absorve calor.</td><td>Positivo (ΔH &gt; 0)</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Sistema e Vizinhança</h3>
      <p>Para facilitar o estudo da energia, divide-se o universo em duas partes.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Termo</th>
              <th>Definição</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Sistema</td><td>Parte que está sendo estudada.</td></tr>
            <tr><td>Vizinhança</td><td>Tudo que está ao redor do sistema.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="exemplo">
        <h4>Exemplo</h4>
        <p>Ao aquecer um recipiente contendo água:</p>
        <ul>
          <li>A água representa o sistema.</li>
          <li>O recipiente, o fogo e o ambiente representam a vizinhança.</li>
        </ul>
      </div>

      <h3>Reações Exotérmicas</h3>
      <p>
      As reações exotérmicas são aquelas que liberam energia para o ambiente. Como consequência, ocorre aumento da temperatura da vizinhança.
      </p>
      <p>
      Nesse tipo de reação, a energia dos produtos é menor do que a energia dos reagentes, pois parte da energia foi liberada durante a reação.
      </p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Exemplo</th>
              <th>Aplicação</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Combustão da gasolina</td><td>Movimento dos veículos.</td></tr>
            <tr><td>Queima da madeira</td><td>Aquecimento.</td></tr>
            <tr><td>Respiração celular</td><td>Produção de energia no organismo.</td></tr>
            <tr><td>Explosões</td><td>Liberação rápida de energia.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="obs">
        <h4>Importante</h4>
        <p>Nas reações exotérmicas a variação de entalpia é negativa (ΔH &lt; 0), indicando que houve liberação de energia.</p>
      </div>

      <h3>Reações Endotérmicas</h3>
      <p>
      As reações endotérmicas absorvem energia do ambiente para ocorrer. Os produtos armazenam mais energia do que os reagentes.
      </p>
      <p>
      Sem fornecimento contínuo de energia, esse tipo de reação normalmente não acontece.
      </p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Exemplo</th>
              <th>Aplicação</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Fotossíntese</td><td>Produção de glicose pelas plantas.</td></tr>
            <tr><td>Derretimento do gelo</td><td>Mudança de estado físico.</td></tr>
            <tr><td>Evaporação da água</td><td>Ciclo da água.</td></tr>
            <tr><td>Decomposição do calcário</td><td>Produção de cimento.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="obs">
        <h4>Importante</h4>
        <p>Nas reações endotérmicas a variação de entalpia é positiva (ΔH &gt; 0), indicando absorção de energia.</p>
      </div>

      <h3>Entalpia (H)</h3>
      <p>A entalpia representa a quantidade de energia armazenada em uma substância sob pressão constante.</p>
      <p>Como não é possível medir a entalpia absoluta, utiliza-se apenas sua variação durante uma reação química.</p>
      <p>Essa variação recebe o nome de <strong>variação de entalpia</strong> e é representada pelo símbolo ΔH.</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Símbolo</th>
              <th>Significado</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>H</td><td>Entalpia.</td></tr>
            <tr><td>Δ</td><td>Variação.</td></tr>
            <tr><td>ΔH</td><td>Variação da entalpia.</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Cálculo da Variação de Entalpia</h3>
      <p>A variação de entalpia é obtida pela diferença entre a entalpia dos produtos e a entalpia dos reagentes.</p>
      <p class="estrutura">ΔH = H(produtos) − H(reagentes)</p>
      <div class="tabela-scroll">
        <table>
          <thead>
            <tr>
              <th>Resultado</th>
              <th>Tipo de reação</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>ΔH &lt; 0</td><td>Exotérmica.</td></tr>
            <tr><td>ΔH &gt; 0</td><td>Endotérmica.</td></tr>
            <tr><td>ΔH = 0</td><td>Não há variação de energia.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="exemplo">
        <h4>Exemplo Resolvido</h4>
        <p>Uma reação apresenta:</p>
        <p>Produtos = 350 kJ</p>
        <p>Reagentes = 500 kJ</p>
        <p class="estrutura">ΔH = 350 − 500 = −150 kJ</p>
        <p>Como ΔH &lt; 0, a reação é exotérmica.</p>
      </div>

      <h3>Combustão e Transições Eletrônicas</h3>
      <p>
      Na combustão, um combustível reage com o comburente (geralmente o oxigênio), liberando calor e luz. Quando átomos são aquecidos, elétrons absorvem energia e saltam para níveis mais altos; ao retornarem, emitem fótons com comprimentos de onda característicos (base do teste de chama).
      </p>

      <div class="resumo">
        <h3>Resumo do Capítulo</h3>
        <ul>
          <li>Exotérmica: ΔH &lt; 0 (libera calor).</li>
          <li>Endotérmica: ΔH &gt; 0 (absorve calor).</li>
          <li>ΔH = H(produtos) − H(reagentes).</li>
          <li>Transições eletrônicas explicam a emissão de luz no teste de chama.</li>
        </ul>
      </div>
    </div>
  `
});