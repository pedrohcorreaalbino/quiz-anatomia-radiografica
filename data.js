// Banco de Questões — Anatomia Radiográfica (Imaginologia I - Prof. Me. Larissa Rocha)
const CATEGORIES = [
  { id: "todos", label: "Todos os Temas", icon: "grid" },
  { id: "dentes", label: "Dentes e Periodonto", icon: "tooth" },
  { id: "maxila", label: "Maxila (Periapical)", icon: "maxila" },
  { id: "mandibula", label: "Mandíbula (Periapical)", icon: "mandibula" },
  { id: "oclusal", label: "Radiografias Oclusais", icon: "oclusal" },
  { id: "exercicios", label: "Exercícios da Aula (A–F)", icon: "exam" },
  { id: "cefalometrica", label: "Telerradiografia de Perfil", icon: "profile" }
];

const QUESTIONS = [
  // ==================== DENTES E PERIODONTO ====================
  {
    id: "d1",
    category: "dentes",
    exam: "Radiografia Periapical — Dentes",
    prompt: "Qual estrutura anatômica está indicada pela seta vermelha?",
    image: "images/dente_esmalte.webp",
    revealImage: "images/dente_esmalte_destaque.webp",
    answer: "Esmalte",
    accepted: ["esmalte", "esmalte dentario", "esmalte dental"],
    explanation: "Tecido de maior mineralização do dente, apresentando radiograficamente a imagem mais radiopaca dos tecidos dentários. Recobre toda a coroa e sua espessura diminui em direção à junção amelo-cementária."
  },
  {
    id: "d2",
    category: "dentes",
    exam: "Radiografia Periapical — Dentes",
    prompt: "Qual tecido dentário está indicado pela seta vermelha?",
    image: "images/dente_dentina.webp",
    revealImage: "images/dente_dentina_destaque.webp",
    answer: "Dentina",
    accepted: ["dentina"],
    explanation: "Recoberta pelo esmalte na porção coronária e pelo cemento na raiz. Possui menor grau de mineralização que o esmalte (menos radiopaca), correspondendo à maior porção radiopaca do órgão dentário."
  },
  {
    id: "d3",
    category: "dentes",
    exam: "Radiografia Periapical — Dentes",
    prompt: "Qual tecido dentário radicular está indicado pela seta vermelha?",
    image: "images/dente_cemento.webp",
    revealImage: "images/dente_cemento_destaque.webp",
    answer: "Cemento",
    accepted: ["cemento", "cemento radicular"],
    explanation: "Recobre a dentina na porção radicular. Possui radiopacidade semelhante à da dentina e espessura extremamente fina, sendo radiograficamente impossível distingui-los."
  },
  {
    id: "d4",
    category: "dentes",
    exam: "Radiografia Periapical — Dentes",
    prompt: "Qual estrutura radiolúcida está indicada pela seta vermelha?",
    image: "images/dente_polpa.webp",
    revealImage: "images/dente_polpa_destaque.webp",
    answer: "Polpa",
    accepted: ["polpa", "polpa dentaria", "polpa dental", "camara pulpar", "cavidade pulpar"],
    explanation: "Onde estão situados os elementos nutritivos do órgão dentário. Corresponde a uma área radiolúcida na coroa que se afila nas raízes (condutos radiculares)."
  },
  {
    id: "d5",
    category: "dentes",
    exam: "Radiografia Periapical — Periodonto",
    prompt: "Qual estrutura radiolúcida delgada contornando a raiz está indicada pela seta?",
    image: "images/dente_lp.webp",
    revealImage: "images/dente_lp_destaque.webp",
    answer: "Espaço do Ligamento Periodontal",
    accepted: [
      "espaco do ligamento periodontal",
      "espaco pericementario",
      "espaco do lp",
      "ligamento periodontal",
      "espaco periodontal"
    ],
    explanation: "Observado radiograficamente como uma linha radiolúcida delgada que contorna a periferia das raízes dentárias (também chamado de Espaço Pericementário)."
  },
  {
    id: "d6",
    category: "dentes",
    exam: "Radiografia Periapical — Periodonto",
    prompt: "Qual linha radiopaca contínua está indicada pela seta vermelha?",
    image: "images/dente_lamina_dura.webp",
    answer: "Lâmina Dura",
    accepted: ["lamina dura", "cortical ossea alveolar", "cortical alveolar"],
    explanation: "Cortical óssea alveolar que envolve a porção radicular como uma linha radiopaca contínua contornando o espaço do ligamento periodontal. Sua descontinuidade é o primeiro sinal radiográfico de alteração periapical."
  },

  // ==================== MAXILA (PERIAPICAL) ====================
  {
    id: "mx1",
    category: "maxila",
    exam: "Periapical — Incisivos Centrais Superiores",
    prompt: "Quais cavidades radiolúcidas acima dos ápices estão indicadas pelas setas?",
    image: "images/maxila_fossas_nasais.webp",
    revealImage: "images/maxila_fossas_nasais_destaque.webp",
    answer: "Fossas Nasais",
    accepted: ["fossas nasais", "fossa nasal", "cavidade nasal", "cavidades nasais"],
    explanation: "Aparecem acima dos ápices dos incisivos centrais superiores como imagens radiolúcidas separadas por uma faixa radiopaca (septo nasal). O assoalho aparece como linha radiopaca contínua."
  },
  {
    id: "mx2",
    category: "maxila",
    exam: "Periapical — Incisivos Centrais Superiores",
    prompt: "Qual saliência óssea radiopaca em forma de V está indicada pela seta?",
    image: "images/maxila_espinha_nasal_ant.webp",
    answer: "Espinha Nasal Anterior",
    accepted: ["espinha nasal anterior", "ena", "espinha nasal"],
    explanation: "Saliência óssea localizada na região mediana da borda inferior da cavidade nasal, vista na linha média como uma imagem radiopaca em forma de V."
  },
  {
    id: "mx3",
    category: "maxila",
    exam: "Periapical — Incisivos Superiores",
    prompt: "Qual sobreposição de tecido mole está destacada em laranja na radiografia?",
    image: "images/maxila_sombra_narina.webp",
    answer: "Sombra da Narina",
    accepted: ["sombra da narina", "narina", "sombra do nariz", "sombra nasal"],
    explanation: "Equivale à sobreposição da narina nos incisivos superiores, provocando aumento da radiopacidade nessa região. Mais evidenciada em pacientes edêntulos."
  },
  {
    id: "mx4",
    category: "maxila",
    exam: "Periapical — Incisivos Centrais Superiores",
    prompt: "Qual estrutura radiolúcida ovalada entre as raízes está indicada pela seta?",
    image: "images/maxila_forame_incisivo.webp",
    revealImage: "images/maxila_forame_incisivo_destaque.webp",
    answer: "Forame Incisivo",
    accepted: ["forame incisivo", "forame nasopalatino", "canal incisivo"],
    explanation: "Encontrado entre as raízes dos incisivos centrais superiores como imagem radiolúcida ovalada ou arredondada; representa a abertura do canal incisivo para a cavidade bucal."
  },
  {
    id: "mx5",
    category: "maxila",
    exam: "Periapical — Região Posterior de Maxila",
    prompt: "Qual cavidade paranasal está indicada pela seta vermelha?",
    image: "images/maxila_seio_top.webp",
    answer: "Seio Maxilar",
    accepted: ["seio maxilar", "assoalho do seio maxilar"],
    explanation: "Trata-se da mais ampla cavidade paranasal. Radiograficamente apresenta-se radiolúcido, com corticais radiopacas e assoalho curvilíneo (sinuoso)."
  },
  {
    id: "mx6",
    category: "maxila",
    exam: "Periapical — Canino / Pré-molar Superior",
    prompt: "Qual cavidade radiolúcida de assoalho curvilíneo está indicada pela seta?",
    image: "images/maxila_seio_bot.webp",
    answer: "Seio Maxilar",
    accepted: ["seio maxilar", "assoalho do seio maxilar"],
    explanation: "Seio maxilar na região de transição com a fossa nasal (onde se forma o Y Invertido de Ennis). Seu assoalho é curvilíneo/sinuoso."
  },
  {
    id: "mx7",
    category: "maxila",
    exam: "Periapical — Reparos Anatômicos",
    prompt: "O que representam as linhas radiolúcidas indicadas pelo número 1 (em destaque laranja)?",
    image: "images/maxila_canais_nutrientes.webp",
    answer: "Canais Nutrientes",
    accepted: ["canais nutrientes", "canal nutriente", "canais nutrintes"],
    explanation: "Correspondem aos trajetos intraósseos de arteríolas e veias. Apresentam-se como linhas radiolúcidas, mais comuns entre as raízes dos incisivos inferiores e dentro dos seios maxilares."
  },
  {
    id: "mx8",
    category: "maxila",
    exam: "Periapical — Molares Superiores",
    prompt: "Qual espessa linha radiopaca em forma de U ou V está indicada pela seta?",
    image: "images/maxila_proc_zigomatico_1.webp",
    answer: "Processo Zigomático da Maxila",
    accepted: ["processo zigomatico da maxila", "processo zigomatico"],
    explanation: "Aparece na radiografia periapical de molares superiores como uma espessa linha radiopaca em forma de U ou V sobreposta à região dos molares."
  },
  {
    id: "mx9",
    category: "maxila",
    exam: "Periapical — Molares Superiores",
    prompt: "Qual estrutura radiopaca em forma de U/V sobreposta aos ápices está indicada pela seta?",
    image: "images/maxila_proc_zigomatico_2.webp",
    answer: "Processo Zigomático da Maxila",
    accepted: ["processo zigomatico da maxila", "processo zigomatico"],
    explanation: "O processo zigomático da maxila aparece em forma de U ou V radiopaco sobreposto à região de molares superiores, dependendo da incidência radiográfica."
  },
  {
    id: "mx10",
    category: "maxila",
    exam: "Periapical — Molares Superiores",
    prompt: "Qual região mais posterior do processo alveolar da maxila está indicada pela seta?",
    image: "images/maxila_tuber.webp",
    answer: "Túber da Maxila",
    accepted: ["tuber da maxila", "tuberosidade da maxila", "tuber"],
    explanation: "Corresponde à região mais posterior do processo alveolar da maxila, com resistência frágil, podendo ser ocupada pela extensão do seio maxilar."
  },
  {
    id: "mx11",
    category: "maxila",
    exam: "Periapical — Molares Superiores",
    prompt: "Qual imagem radiopaca cônica (único reparo mandibular visível na maxila) está indicada pela seta?",
    image: "images/maxila_proc_coronoide.webp",
    answer: "Processo Coronoide da Mandíbula",
    accepted: ["processo coronoide da mandibula", "processo coronoide", "projecao do processo coronoide da mandibula", "projecao do processo coronoide"],
    explanation: "Imagem radiopaca cônica de contornos nítidos abaixo ou sobreposta ao túber da maxila, visível quando o paciente abre muito a boca. É o único reparo da mandíbula que pode aparecer em periapicais de maxila."
  },

  // ==================== MANDÍBULA (PERIAPICAL) ====================
  {
    id: "md1",
    category: "mandibula",
    exam: "Periapical — Molares Inferiores",
    prompt: "Qual linha radiopaca está destacada pelo número 1 (quadrado vermelho)?",
    image: "images/mand_linha_obliqua_1.webp",
    answer: "Linha Oblíqua",
    accepted: ["linha obliqua", "linha obliqua externa"],
    explanation: "Linha radiopaca em continuidade com a borda anterior do ramo da mandíbula, vista nas periapicais de molares inferiores cruzando o terço cervical das raízes."
  },
  {
    id: "md2",
    category: "mandibula",
    exam: "Periapical — Molares Inferiores",
    prompt: "Qual estrutura radiopaca cruzando o terço cervical está marcada com o número 1 em vermelho?",
    image: "images/mand_linha_obliqua_2.webp",
    answer: "Linha Oblíqua",
    accepted: ["linha obliqua", "linha obliqua externa"],
    explanation: "A linha oblíqua continua a borda anterior do ramo mandibular e cruza radiograficamente o terço cervical das raízes dos molares inferiores."
  },
  {
    id: "md3",
    category: "mandibula",
    exam: "Periapical — Região Posterior de Mandíbula",
    prompt: "Qual linha radiopaca superior está marcada com o número 1 em vermelho?",
    image: "images/mand_linha_obliqua_3.webp",
    answer: "Linha Oblíqua",
    accepted: ["linha obliqua", "linha obliqua externa"],
    explanation: "Mais superior e mais evidente que a linha milo-hioidea (2) e a base da mandíbula (3)."
  },
  {
    id: "md4",
    category: "mandibula",
    exam: "Periapical — Molares Inferiores",
    prompt: "Qual linha radiopaca está destacada pelo número 2 (quadrado vermelho)?",
    image: "images/mand_linha_milo_1.webp",
    answer: "Linha Milo-hioidea",
    accepted: ["linha milo-hioidea", "linha milohioidea", "linha milo hioidea", "linha obliqua interna"],
    explanation: "Apresenta-se como uma linha radiopaca bem abaixo e menos evidente que a linha oblíqua, muitas vezes coincidente com o teto do canal mandibular."
  },
  {
    id: "md5",
    category: "mandibula",
    exam: "Periapical — Mandíbula Edêntula",
    prompt: "Qual linha radiopaca intermediária está destacada pelo número 2 em vermelho?",
    image: "images/mand_linha_milo_2.webp",
    answer: "Linha Milo-hioidea",
    accepted: ["linha milo-hioidea", "linha milohioidea", "linha milo hioidea", "linha obliqua interna"],
    explanation: "Fica posicionada abaixo da linha oblíqua (1) e acima da base da mandíbula (3), sendo menos evidente que a linha oblíqua."
  },
  {
    id: "md6",
    category: "mandibula",
    exam: "Periapical — Molares Inferiores",
    prompt: "Qual espessa faixa radiolúcida delimitada por linhas radiopacas está no número 2 em vermelho?",
    image: "images/mand_canal_1.webp",
    answer: "Canal Mandibular",
    accepted: ["canal mandibular", "canal da mandibula"],
    explanation: "Observado na região de molares inferiores como uma espessa linha/faixa radiolúcida delimitada superior e inferiormente por linhas radiopacas."
  },
  {
    id: "md7",
    category: "mandibula",
    exam: "Periapical — Molares Inferiores",
    prompt: "Qual estrutura radiolúcida está destacada pelo número 3 (quadrado vermelho)?",
    image: "images/mand_canal_2.webp",
    answer: "Canal Mandibular",
    accepted: ["canal mandibular", "canal da mandibula"],
    explanation: "O canal mandibular percorre o corpo da mandíbula abaixo dos ápices dos molares inferiores, delimitado por duas corticais radiopacas."
  },
  {
    id: "md8",
    category: "mandibula",
    exam: "Periapical — Incisivos Inferiores",
    prompt: "Qual faixa intensamente radiopaca está destacada pelo número 2 em vermelho?",
    image: "images/mand_base_1.webp",
    answer: "Base da Mandíbula",
    accepted: ["base da mandibula", "borda inferior da mandibula", "cortical basal"],
    explanation: "Pode aparecer em qualquer periapical mandibular dependendo da posição do filme e angulação, apresentando-se como uma linha intensamente radiopaca."
  },
  {
    id: "md9",
    category: "mandibula",
    exam: "Periapical — Região Anterior/Pré-molares Inferiores",
    prompt: "Qual estrutura intensamente radiopaca está marcada com o número 1 em vermelho?",
    image: "images/mand_base_2.webp",
    answer: "Base da Mandíbula",
    accepted: ["base da mandibula", "borda inferior da mandibula"],
    explanation: "A base da mandíbula corresponde à borda inferior mandibular, vista como uma faixa espessa e intensamente radiopaca."
  },
  {
    id: "md10",
    category: "mandibula",
    exam: "Periapical — Pré-molares Inferiores",
    prompt: "Qual imagem radiolúcida arredondada está indicada pelo número 1 em vermelho?",
    image: "images/mand_forame_mentual_1.webp",
    answer: "Forame Mentual",
    accepted: ["forame mentual", "forame mentoniano"],
    explanation: "Imagem radiolúcida arredondada ou ovalada entre as raízes ou sobreposta aos ápices dos pré-molares inferiores. Atenção: pode ser confundida com lesão periapical!"
  },
  {
    id: "md11",
    category: "mandibula",
    exam: "Periapical — Pré-molares Inferiores",
    prompt: "Qual reparo anatômico radiolúcido está destacado no quadrado vermelho 1?",
    image: "images/mand_forame_mentual_2.webp",
    answer: "Forame Mentual",
    accepted: ["forame mentual", "forame mentoniano"],
    explanation: "O forame mentual (ou mentoniano) projeta-se próximo aos ápices dos pré-molares inferiores, podendo simular uma lesão periapical."
  },
  {
    id: "md12",
    category: "mandibula",
    exam: "Periapical — Incisivos Inferiores",
    prompt: "Qual pequena área radiolúcida arredondada está destacada no quadrado vermelho?",
    image: "images/mand_foramina_lingual.webp",
    answer: "Foramina Lingual",
    accepted: ["foramina lingual", "forame lingual"],
    explanation: "Apresenta-se radiograficamente no centro da área radiopaca correspondente às espinhas genianas, como uma pequena área radiolúcida arredondada."
  },
  {
    id: "md13",
    category: "mandibula",
    exam: "Periapical — Incisivos Inferiores",
    prompt: "Qual condensação óssea radiopaca em forma de pirâmide está marcada pelos números 1 (em laranja)?",
    image: "images/mand_protuberancia_mentual.webp",
    answer: "Protuberância Mentual",
    accepted: ["protuberancia mentual", "protuberancia mentoniana"],
    explanation: "Condensação óssea nas periapicais de incisivos inferiores (e eventualmente caninos), vista como linha radiopaca espessa em forma de pirâmide cuja base é a base da mandíbula."
  },

  // ==================== RADIOGRAFIAS OCLUSAIS ====================
  {
    id: "oc1",
    category: "oclusal",
    exam: "Radiografia Oclusal — Maxila Total",
    prompt: "Qual estrutura radiolúcida arredondada (4 a 7 mm) na região de 1ºs molares está indicada pelas setas?",
    image: "images/oclusal_canal_nasolacrimal.webp",
    answer: "Canal Naso-lacrimal",
    accepted: ["canal naso-lacrimal", "canal nasolacrimal", "canal naso lacrimal", "ducto nasolacrimal"],
    explanation: "Na oclusal de maxila total, aparece na região de primeiros molares como uma imagem radiolúcida, arredondada, geralmente bem delimitada, com 4 a 7 mm de diâmetro."
  },
  {
    id: "oc2",
    category: "oclusal",
    exam: "Radiografia Oclusal — Maxila Total",
    prompt: "Qual cavidade radiolúcida bilateral está indicada pelas setas vermelhas?",
    image: "images/oclusal_seio_maxilar.webp",
    answer: "Seio Maxilar",
    accepted: ["seio maxilar", "seios maxilares"],
    explanation: "Na oclusal total de maxila, apresenta-se como imagem radiolúcida uni ou bilateral, simétrica ou não, podendo se estender em direção à linha média."
  },
  {
    id: "oc3",
    category: "oclusal",
    exam: "Radiografia Oclusal — Maxila Total",
    prompt: "Qual estrutura radiopaca na linha média está indicada pela seta vermelha?",
    image: "images/oclusal_septo_nasal.webp",
    answer: "Septo Nasal",
    accepted: ["septo nasal"],
    explanation: "Divide as cavidades (fossas) nasais, apresentando-se como uma imagem radiopaca bem definida situada na linha média."
  },
  {
    id: "oc4",
    category: "oclusal",
    exam: "Radiografia Oclusal — Maxila Total",
    prompt: "Quais áreas radiolúcidas divididas pelo septo estão indicadas pelas setas?",
    image: "images/oclusal_fossas_nasais.webp",
    answer: "Fossas Nasais",
    accepted: ["fossas nasais", "fossa nasal", "cavidade nasal", "cavidades nasais"],
    explanation: "As fossas nasais aparecem na oclusal total de maxila como duas amplas imagens radiolúcidas separadas medianamente pelo septo nasal."
  },
  {
    id: "oc5",
    category: "oclusal",
    exam: "Radiografia Oclusal — Mandíbula Total",
    prompt: "Qual estrutura anatômica está indicada pelas setas vermelhas na oclusal de mandíbula?",
    image: "images/oclusal_canal_mandibular.webp",
    answer: "Canal Mandibular",
    accepted: ["canal mandibular", "canal da mandibula"],
    explanation: "Na radiografia oclusal total de mandíbula, o canal mandibular pode ser identificado acompanhando o trajeto lateral do corpo mandibular."
  },
  {
    id: "oc6",
    category: "oclusal",
    exam: "Radiografia Oclusal — Mandíbula Total",
    prompt: "Qual região anterior da mandíbula está indicada pelas setas vermelhas?",
    image: "images/oclusal_protuberancia_mentoniana.webp",
    answer: "Protuberância Mentoniana",
    accepted: ["protuberancia mentoniana", "protuberancia mentual"],
    explanation: "Na oclusal total de mandíbula, a protuberância mentoniana aparece como proeminência radiopaca na região anterior (sínfise/mento)."
  },
  {
    id: "oc7",
    category: "oclusal",
    exam: "Radiografia Oclusal — Mandíbula Total",
    prompt: "Qual contorno radiopaco externo da mandíbula está indicado pelas setas?",
    image: "images/oclusal_base_mandibula.webp",
    answer: "Base da Mandíbula",
    accepted: ["base da mandibula", "borda inferior da mandibula"],
    explanation: "Na oclusal total de mandíbula, a base (cortical inferior) aparece como uma espessa faixa radiopaca contornando externamente o arco mandibular."
  },

  // ==================== EXERCÍCIOS DA AULA ("VAMOS EXERCITAR!") ====================
  {
    id: "ex01a",
    category: "exercicios",
    exam: "Exercício 01 — Periapical Anterior",
    prompt: "Identifique a estrutura marcada pela letra A:",
    image: "images/ex01_a_esmalte.webp",
    answer: "Esmalte",
    accepted: ["esmalte", "esmalte dentario"],
    explanation: "A letra A aponta para a camada mais externa e mais radiopaca da coroa dentária: o Esmalte."
  },
  {
    id: "ex01b",
    category: "exercicios",
    exam: "Exercício 01 — Periapical Anterior",
    prompt: "Identifique a estrutura marcada pela letra B:",
    image: "images/ex01_b_dentina.webp",
    answer: "Dentina",
    accepted: ["dentina"],
    explanation: "A letra B está sobre a Dentina, logo abaixo do esmalte, com radiopacidade intermediária."
  },
  {
    id: "ex01c",
    category: "exercicios",
    exam: "Exercício 01 — Periapical Anterior",
    prompt: "Identifique a estrutura marcada pela letra C:",
    image: "images/ex01_c_polpa.webp",
    answer: "Polpa",
    accepted: ["polpa", "polpa dentaria", "canal radicular", "cavidade pulpar"],
    explanation: "A letra C indica a área radiolúcida central no interior do dente: a Polpa (conduto/câmara pulpar)."
  },
  {
    id: "ex01d",
    category: "exercicios",
    exam: "Exercício 01 — Periapical Anterior",
    prompt: "Identifique a estrutura marcada pela letra D:",
    image: "images/ex01_d_cemento.webp",
    answer: "Cemento",
    accepted: ["cemento", "cemento radicular"],
    explanation: "A letra D indica a superfície externa da porção radicular recoberta pelo Cemento."
  },
  {
    id: "ex01e",
    category: "exercicios",
    exam: "Exercício 01 — Periapical Anterior",
    prompt: "Identifique a estrutura marcada pela letra E:",
    image: "images/ex01_e_lp.webp",
    answer: "Espaço do Ligamento Periodontal",
    accepted: ["espaco do lp", "espaco do ligamento periodontal", "espaco pericementario", "ligamento periodontal"],
    explanation: "A letra E aponta para a linha radiolúcida delgada entre a raiz e o osso alveolar: o Espaço do LP (Espaço Pericementário)."
  },
  {
    id: "ex01f",
    category: "exercicios",
    exam: "Exercício 01 — Periapical Anterior",
    prompt: "Identifique a estrutura marcada pela letra F:",
    image: "images/ex01_f_lamina_dura.webp",
    answer: "Lâmina Dura",
    accepted: ["lamina dura", "cortical ossea alveolar", "cortical alveolar"],
    explanation: "A letra F indica a linha radiopaca contínua que contorna o espaço do ligamento periodontal: a Lâmina Dura."
  },
  {
    id: "ex02a",
    category: "exercicios",
    exam: "Exercício 02 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra A:",
    image: "images/ex02_a_hamulo.webp",
    answer: "Hâmulo Pterigoideo",
    accepted: ["hamulo pterigoideo", "hamulo pterigoide", "hamulo"],
    explanation: "A letra A aponta para a pequena projeção óssea posterior ao túber da maxila: o Hâmulo Pterigoideo."
  },
  {
    id: "ex02b",
    category: "exercicios",
    exam: "Exercício 02 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra B:",
    image: "images/ex02_b_seio_maxilar.webp",
    answer: "Seio Maxilar",
    accepted: ["seio maxilar"],
    explanation: "A letra B está na ampla área radiolúcida acima dos molares superiores: o Seio Maxilar."
  },
  {
    id: "ex02c",
    category: "exercicios",
    exam: "Exercício 02 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra C:",
    image: "images/ex02_c_osso_zigomatico.webp",
    answer: "Osso Zigomático",
    accepted: ["osso zigomatico", "projecao do osso zigomatico", "zigomatico"],
    explanation: "A letra C indica a projeção radiopaca difusa que se estende posteriormente a partir do processo zigomático: o Osso Zigomático."
  },
  {
    id: "ex02d",
    category: "exercicios",
    exam: "Exercício 02 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra D:",
    image: "images/ex02_d_proc_zigomatico.webp",
    answer: "Processo Zigomático da Maxila",
    accepted: ["processo zigomatico da maxila", "processo zigomatico"],
    explanation: "A letra D aponta para a espessa linha radiopaca em forma de U: o Processo Zigomático da Maxila."
  },
  {
    id: "ex02e",
    category: "exercicios",
    exam: "Exercício 02 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra E:",
    image: "images/ex02_e_tuber.webp",
    answer: "Túber da Maxila",
    accepted: ["tuber da maxila", "tuberosidade da maxila", "tuber"],
    explanation: "A letra E indica a porção mais posterior do processo alveolar da maxila: o Túber da Maxila."
  },
  {
    id: "ex02f",
    category: "exercicios",
    exam: "Exercício 02 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra F:",
    image: "images/ex02_f_proc_coronoide.webp",
    answer: "Processo Coronoide da Mandíbula",
    accepted: ["processo coronoide da mandibula", "processo coronoide", "projecao do processo coronoide da mandibula"],
    explanation: "A letra F indica a projeção radiopaca cônica abaixo do túber: o Processo Coronoide da Mandíbula."
  },
  {
    id: "ex03a",
    category: "exercicios",
    exam: "Exercício 03 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra A:",
    image: "images/ex03_a_seio_maxilar.webp",
    answer: "Seio Maxilar",
    accepted: ["seio maxilar"],
    explanation: "A letra A indica o Seio Maxilar, delimitado por sua cortical inferior radiopaca sinuosa."
  },
  {
    id: "ex04a",
    category: "exercicios",
    exam: "Exercício 04 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra A:",
    image: "images/ex04_a_seio_maxilar.webp",
    answer: "Seio Maxilar",
    accepted: ["seio maxilar"],
    explanation: "A letra A aponta para o interior radiolúcido do Seio Maxilar."
  },
  {
    id: "ex04b",
    category: "exercicios",
    exam: "Exercício 04 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra B:",
    image: "images/ex04_b_proc_zigomatico.webp",
    answer: "Processo Zigomático da Maxila",
    accepted: ["processo zigomatico da maxila", "processo zigomatico"],
    explanation: "A letra B está na imagem radiopaca em forma de U/V: Processo Zigomático da Maxila."
  },
  {
    id: "ex04c",
    category: "exercicios",
    exam: "Exercício 04 — Molares Superiores",
    prompt: "Identifique a estrutura marcada pela letra C:",
    image: "images/ex04_c_proc_coronoide.webp",
    answer: "Processo Coronoide da Mandíbula",
    accepted: ["processo coronoide da mandibula", "processo coronoide"],
    explanation: "A letra C indica a imagem cônica radiopaca na região posterior inferior da radiografia: Processo Coronoide da Mandíbula."
  },
  {
    id: "ex05a",
    category: "exercicios",
    exam: "Exercício 05 — Região de Canino Superior",
    prompt: "Identifique a estrutura marcada pela letra A:",
    image: "images/ex05_a_seio_maxilar.webp",
    answer: "Seio Maxilar",
    accepted: ["seio maxilar"],
    explanation: "A letra A aponta para o Seio Maxilar, localizado posteriormente ao canino."
  },
  {
    id: "ex05b",
    category: "exercicios",
    exam: "Exercício 05 — Região de Canino Superior",
    prompt: "Identifique a estrutura marcada pela letra B:",
    image: "images/ex05_b_fossa_nasal.webp",
    answer: "Fossa Nasal",
    accepted: ["fossa nasal", "fossas nasais", "cavidade nasal"],
    explanation: "A letra B está na região anterior superior, correspondendo à Fossa Nasal (Cavidade Nasal)."
  },
  {
    id: "ex05c",
    category: "exercicios",
    exam: "Exercício 05 — Região de Canino Superior",
    prompt: "Identifique a linha radiopaca de junção marcada pela letra C:",
    image: "images/ex05_c_y_ennis.webp",
    answer: "Y Invertido de Ennis",
    accepted: ["y invertido de ennis", "y de ennis", "ipsilon invertido de ennis"],
    explanation: "O Y Invertido de Ennis é formado pelo cruzamento do assoalho da fossa nasal com a parede anterior do seio maxilar na região de canino superior."
  },
  {
    id: "ex06a",
    category: "exercicios",
    exam: "Exercício 06 — Incisivos Superiores",
    prompt: "Identifique a estrutura radiolúcida marcada pela letra A:",
    image: "images/ex06_a_forame_incisivo.webp",
    answer: "Forame Incisivo",
    accepted: ["forame incisivo", "forame nasopalatino"],
    explanation: "A letra A aponta para o Forame Incisivo, área radiolúcida ovalada entre as raízes dos incisivos centrais superiores."
  },
  {
    id: "ex06b",
    category: "exercicios",
    exam: "Exercício 06 — Incisivos Superiores",
    prompt: "Identifique a faixa de radiopacidade sobreposta marcada pela letra B:",
    image: "images/ex06_b_sombra_narina.webp",
    answer: "Sombra da Narina",
    accepted: ["sombra da narina", "narina", "sombra nasal"],
    explanation: "A letra B indica a Sombra da Narina, sobreposição de tecido mole que aumenta a radiopacidade na região dos incisivos superiores."
  },
  {
    id: "ex07a",
    category: "exercicios",
    exam: "Exercício 07 — Incisivos Superiores",
    prompt: "Identifique as cavidades marcadas pelas letras A:",
    image: "images/ex07_a_fossas_nasais.webp",
    answer: "Fossas Nasais",
    accepted: ["fossas nasais", "fossa nasal", "cavidade nasal", "cavidades nasais"],
    explanation: "As letras A indicam as duas cavidades radiolúcidas superiores: as Fossas Nasais."
  },
  {
    id: "ex07b",
    category: "exercicios",
    exam: "Exercício 07 — Incisivos Superiores",
    prompt: "Identifique a faixa radiopaca vertical marcada pela letra B:",
    image: "images/ex07_b_septo_nasal.webp",
    answer: "Septo Nasal",
    accepted: ["septo nasal"],
    explanation: "A letra B indica o Septo Nasal, faixa radiopaca mediana que divide as duas fossas nasais."
  },
  {
    id: "ex07c",
    category: "exercicios",
    exam: "Exercício 07 — Incisivos Superiores",
    prompt: "Identifique a saliência radiopaca em V marcada pela letra C:",
    image: "images/ex07_c_espinha_nasal.webp",
    answer: "Espinha Nasal Anterior",
    accepted: ["espinha nasal anterior", "ena"],
    explanation: "A letra C indica a Espinha Nasal Anterior, localizada na base do septo nasal na linha média."
  },
  {
    id: "ex07d",
    category: "exercicios",
    exam: "Exercício 07 — Incisivos Superiores",
    prompt: "Identifique a linha radiolúcida vertical mediana marcada pela letra D:",
    image: "images/ex07_d_sutura_intermaxilar.webp",
    answer: "Sutura Intermaxilar",
    accepted: ["sutura intermaxilar", "sutura palatina mediana"],
    explanation: "A letra D indica a Sutura Intermaxilar, linha radiolúcida de contorno irregular entre os incisivos centrais superiores, melhor vista em jovens."
  },
  {
    id: "ex07e",
    category: "exercicios",
    exam: "Exercício 07 — Incisivos Superiores",
    prompt: "Identifique a sobreposição marcada pela letra E:",
    image: "images/ex07_e_sombra_narina.webp",
    answer: "Sombra da Narina",
    accepted: ["sombra da narina", "narina", "sombra nasal"],
    explanation: "A letra E aponta para o contorno curvo radiopaco da Sombra da Narina sobreposto às raízes dos incisivos."
  },
  {
    id: "ex08a",
    category: "exercicios",
    exam: "Exercício 08 — Molares Inferiores",
    prompt: "Identifique a linha radiopaca superior marcada pela letra A:",
    image: "images/ex08_a_linha_obliqua.webp",
    answer: "Linha Oblíqua",
    accepted: ["linha obliqua", "linha obliqua externa"],
    explanation: "A letra A indica a Linha Oblíqua, continuando a borda anterior do ramo mandibular."
  },
  {
    id: "ex08b",
    category: "exercicios",
    exam: "Exercício 08 — Molares Inferiores",
    prompt: "Identifique a linha radiopaca inferior marcada pela letra B:",
    image: "images/ex08_b_linha_milo.webp",
    answer: "Linha Milo-hioidea",
    accepted: ["linha milo-hioidea", "linha milohioidea", "linha milo hioidea"],
    explanation: "A letra B aponta para a Linha Milo-hioidea, situada abaixo da linha oblíqua."
  },
  {
    id: "ex09a",
    category: "exercicios",
    exam: "Exercício 09 — Molar Inferior",
    prompt: "Identifique a linha radiopaca marcada pela letra A:",
    image: "images/ex09_a_linha_obliqua.webp",
    answer: "Linha Oblíqua",
    accepted: ["linha obliqua", "linha obliqua externa"],
    explanation: "A letra A está sobre a Linha Oblíqua, na altura do terço cervical do molar inferior."
  },
  {
    id: "ex09b",
    category: "exercicios",
    exam: "Exercício 09 — Molar Inferior",
    prompt: "Identifique a linha radiopaca marcada pela letra B:",
    image: "images/ex09_b_linha_milo.webp",
    answer: "Linha Milo-hioidea",
    accepted: ["linha milo-hioidea", "linha milohioidea", "linha milo hioidea"],
    explanation: "A letra B indica a Linha Milo-hioidea, abaixo da linha oblíqua e próxima ao teto do canal mandibular."
  },
  {
    id: "ex09c",
    category: "exercicios",
    exam: "Exercício 09 — Molar Inferior",
    prompt: "Identifique a faixa radiolúcida marcada pela letra C:",
    image: "images/ex09_c_canal_mandibular.webp",
    answer: "Canal Mandibular",
    accepted: ["canal mandibular", "canal da mandibula"],
    explanation: "A letra C indica o Canal Mandibular, faixa radiolúcida delimitada superior e inferiormente por linhas radiopacas."
  },
  {
    id: "ex11a",
    category: "exercicios",
    exam: "Exercício 11 — Pré-molares Inferiores",
    prompt: "Identifique a área radiolúcida marcada pela letra A:",
    image: "images/ex11_a_forame_mentoniano.webp",
    answer: "Forame Mentoniano",
    accepted: ["forame mentoniano", "forame mentual"],
    explanation: "A letra A indica o Forame Mentoniano (Forame Mentual), imagem radiolúcida arredondada na região dos pré-molares inferiores."
  },
  {
    id: "ex12a",
    category: "exercicios",
    exam: "Exercício 12 — Pré-molares Inferiores",
    prompt: "Identifique a estrutura radiolúcida próxima ao ápice marcada pela letra A:",
    image: "images/ex12_a_forame_mentoniano.webp",
    answer: "Forame Mentoniano",
    accepted: ["forame mentoniano", "forame mentual"],
    explanation: "A letra A aponta para o Forame Mentoniano (Mentual), que pode se sobrepor ao ápice do pré-molar e simular lesão periapical."
  },
  {
    id: "ex14a",
    category: "exercicios",
    exam: "Exercício 14 — Incisivos Inferiores",
    prompt: "Identifique a condensação radiopaca marcada pelas letras A:",
    image: "images/ex14_a_protuberancia.webp",
    answer: "Protuberância Mentoniana",
    accepted: ["protuberancia mentoniana", "protuberancia mentual"],
    explanation: "As letras A indicam a Protuberância Mentoniana (Mentual), condensação óssea radiopaca em forma de pirâmide na região anterior da mandíbula."
  },
  {
    id: "ex14b",
    category: "exercicios",
    exam: "Exercício 14 — Incisivos Inferiores",
    prompt: "Identifique a borda intensamente radiopaca marcada pela letra B:",
    image: "images/ex14_b_base_mandibula.webp",
    answer: "Base da Mandíbula",
    accepted: ["base da mandibula", "borda inferior da mandibula"],
    explanation: "A letra B indica a Base da Mandíbula na borda inferior da radiografia."
  },
  {
    id: "ex16a",
    category: "exercicios",
    exam: "Exercício 16 — Incisivos Inferiores",
    prompt: "Identifique o pequeno ponto radiolúcido central marcado pela letra A:",
    image: "images/ex16_a_foramina_lingual.webp",
    answer: "Foramina Lingual",
    accepted: ["foramina lingual", "forame lingual"],
    explanation: "A letra A indica a Foramina Lingual, pequeno ponto radiolúcido circundado pela área radiopaca das espinhas genianas."
  },

  // ==================== TELERRADIOGRAFIA DE PERFIL / CEFALOMÉTRICA ====================
  {
    id: "cf1",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Traçado Anatômico",
    prompt: "Qual estrutura está destacada em rosa no traçado cefalométrico?",
    image: "images/cef_perfil_mole.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "Perfil Mole",
    accepted: ["perfil mole", "perfil mole labios nariz e couro cabeludo", "tecido mole"],
    explanation: "Perfil Mole (Lábios, Nariz e Couro Cabeludo): contorno externo dos tecidos moles faciais visível na telerradiografia de perfil."
  },
  {
    id: "cf2",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Traçado Anatômico",
    prompt: "Qual curvatura do perfil mole está destacada em rosa?",
    image: "images/cef_s_nariz.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "S do Nariz",
    accepted: ["s do nariz", "esse do nariz"],
    explanation: "S do Nariz: curvatura em formato de 'S' formada pela base do nariz e o lábio superior no perfil mole."
  },
  {
    id: "cf3",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Crânio",
    prompt: "Qual superfície craniana está destacada em rosa?",
    image: "images/cef_calota_ext.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Calota Craniana (Superfície Externa)",
    accepted: ["calota craniana superficie externa", "calota craniana", "superficie externa da calota craniana", "calota craniana ext"],
    explanation: "Calota Craniana — Superfície Externa (cortical externa dos ossos frontal, parietais e occipital)."
  },
  {
    id: "cf4",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Crânio",
    prompt: "Qual superfície craniana está destacada em rosa?",
    image: "images/cef_calota_int.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Calota Craniana (Superfície Interna)",
    accepted: ["calota craniana superficie interna", "calota craniana", "superficie interna da calota craniana", "calota craniana int"],
    explanation: "Calota Craniana — Superfície Interna (tábua interna que delimita a cavidade craniana)."
  },
  {
    id: "cf5",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Crânio",
    prompt: "Qual saliência posterior do crânio está destacada em rosa?",
    image: "images/cef_eminencia_occipital.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Eminência Occipital Externa",
    accepted: ["eminencia occipital externa", "protuberancia occipital externa", "eminencia occipital"],
    explanation: "Eminência Occipital Externa: proeminência óssea localizada na região póstero-inferior do osso occipital."
  },
  {
    id: "cf6",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Crânio",
    prompt: "Qual osso da região anterior do crânio está destacado em rosa?",
    image: "images/cef_osso_frontal.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "Osso Frontal",
    accepted: ["osso frontal", "frontal"],
    explanation: "Osso Frontal: forma a região da testa e abriga o seio frontal em sua porção ântero-inferior."
  },
  {
    id: "cf7a",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Fossas Cranianas",
    prompt: "Qual fossa craniana está destacada em ROSA?",
    image: "images/cef_fossas_cranio.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Fossa Anterior do Crânio",
    accepted: ["fossa anterior do cranio", "fossa anterior", "fossa craniana anterior"],
    explanation: "Fossa Anterior do Crânio (em rosa): porção mais anterior da cavidade craniana (amarelo = média; verde = posterior)."
  },
  {
    id: "cf7b",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Fossas Cranianas",
    prompt: "Qual fossa craniana está destacada em AMARELO?",
    image: "images/cef_fossas_cranio.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Fossa Média do Crânio",
    accepted: ["fossa media do cranio", "fossa media", "fossa craniana media"],
    explanation: "Fossa Média do Crânio (em amarelo): localizada entre a fossa anterior (rosa) e a fossa posterior (verde)."
  },
  {
    id: "cf7c",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Fossas Cranianas",
    prompt: "Qual fossa craniana está destacada em VERDE?",
    image: "images/cef_fossas_cranio.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Fossa Posterior do Crânio",
    accepted: ["fossa posterior do cranio", "fossa posterior", "fossa craniana posterior"],
    explanation: "Fossa Posterior do Crânio (em verde): porção mais posterior e inferior da cavidade craniana."
  },
  {
    id: "cf8",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Base do Crânio",
    prompt: "Qual depressão no osso esfenoide está destacada em rosa?",
    image: "images/cef_sela_turcica.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Sela Túrcica",
    accepted: ["sela turcica", "sela turca"],
    explanation: "Sela Túrcica: depressão em formato de sela no corpo do esfenoide que aloja a glândula hipófise; ponto cefalométrico fundamental (Ponto S)."
  },
  {
    id: "cf9",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Base do Crânio",
    prompt: "Quais projeções ósseas ao redor da sela túrcica estão destacadas em rosa?",
    image: "images/cef_processos_clinoides.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Processos Clinoides",
    accepted: ["processos clinoides", "processo clinoide", "clinoides"],
    explanation: "Processos Clinoides (anteriores e posteriores): projeções ósseas que delimitam superiormente a sela túrcica."
  },
  {
    id: "cf10",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Base do Crânio",
    prompt: "Qual estrutura imediatamente anterior à sela túrcica está destacada em rosa?",
    image: "images/cef_jugo_esfenoidal.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Jugo Esfenoidal / Tubérculo da Sela",
    accepted: ["jugo esfenoidal", "tuberculo da sela", "jugo esfenoidal tuberculo da sela", "jugo esfenoidal - tuberculo da sela"],
    explanation: "Jugo Esfenoidal / Tubérculo da Sela: superfície lisa do esfenoide situada logo à frente da sela túrcica."
  },
  {
    id: "cf11",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Base do Crânio",
    prompt: "Qual linha óssea na fossa craniana anterior está destacada em rosa?",
    image: "images/cef_lamina_crivosa.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Lâmina Horizontal Crivosa do Etmoide",
    accepted: ["lamina horizontal crivosa do etmoide", "lamina crivosa do etmoide", "lamina crivosa", "lamina horizontal do etmoide"],
    explanation: "Lâmina Horizontal Crivosa do Etmoide: localizada no assoalho da fossa craniana anterior, acima da cavidade nasal."
  },
  {
    id: "cf12",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Órbita e Face",
    prompt: "Qual parede superior da cavidade orbitária está destacada em rosa?",
    image: "images/cef_teto_orbita.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "Teto da Órbita",
    accepted: ["teto da orbita", "teto orbitario"],
    explanation: "Teto da Órbita: linha curva formada pela porção orbital do osso frontal, delimitando superiormente a órbita."
  },
  {
    id: "cf13",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Seios Paranasais",
    prompt: "Qual cavidade pneumática no osso frontal está destacada em rosa?",
    image: "images/cef_seio_frontal.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "Seio Frontal",
    accepted: ["seio frontal"],
    explanation: "Seio Frontal: cavidade aérea paranasal localizada no interior do osso frontal, acima da raiz do nariz."
  },
  {
    id: "cf14",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Face",
    prompt: "Qual estrutura óssea nasal está destacada em rosa?",
    image: "images/cef_ossos_nariz.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Ossos Próprios do Nariz",
    accepted: ["ossos proprios do nariz", "osso nasal", "ossos nasais"],
    explanation: "Ossos Próprios do Nariz: pequenos ossos triangulares que formam o dorso ósseo superior do nariz (articulam-se com o frontal no ponto Násio)."
  },
  {
    id: "cf15",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Face",
    prompt: "Qual região anterior da cavidade nasal está destacada em rosa?",
    image: "images/cef_abertura_piriforme.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Abertura Piriforme",
    accepted: ["abertura piriforme"],
    explanation: "Abertura Piriforme: abertura óssea anterior da cavidade nasal em formato de pera."
  },
  {
    id: "cf16",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Maxila",
    prompt: "Qual prolongamento ascendente da maxila está destacado em rosa?",
    image: "images/cef_proc_frontal_maxila.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "Processo Frontal da Maxila",
    accepted: ["processo frontal da maxila", "processo frontal"],
    explanation: "Processo Frontal da Maxila: projeta-se superiormente articulando-se com o osso frontal e os ossos próprios do nariz."
  },
  {
    id: "cf17",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Órbita",
    prompt: "Qual contorno em forma de 'C' está destacado em rosa?",
    image: "images/cef_contorno_orbita.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "Contorno da Órbita",
    accepted: ["contorno da orbita", "orbita", "rebordo orbitario", "assoalho da orbita"],
    explanation: "Contorno da Órbita: delimita anterior e inferiormente a cavidade orbitária (onde se localiza o ponto cefalométrico Orbitário)."
  },
  {
    id: "cf18",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Base do Crânio",
    prompt: "Qual seio paranasal logo abaixo da sela túrcica está destacado em rosa?",
    image: "images/cef_seio_esfenoidal.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Seio Esfenoidal",
    accepted: ["seio esfenoidal"],
    explanation: "Seio Esfenoidal: cavidade pneumática situada no interior do corpo do osso esfenoide, diretamente abaixo e à frente da sela túrcica."
  },
  {
    id: "cf19",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Osso Temporal",
    prompt: "Qual pequena estrutura ovalada posterior ao côndilo está destacada em rosa?",
    image: "images/cef_conduto_auditivo.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "Conduto Auditivo Externo",
    accepted: ["conduto auditivo externo", "meato acustico externo", "porio"],
    explanation: "Conduto Auditivo Externo (Meato Acústico Externo): referência anatômica para o ponto cefalométrico Pório (Po)."
  },
  {
    id: "cf20",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Osso Temporal",
    prompt: "Qual região pneumatizada posterior ao conduto auditivo está destacada em rosa?",
    image: "images/cef_mastoide.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Processo Mastoide e Células Mastoideas",
    accepted: ["processo mastoide e celulas mastoideas", "processo mastoide", "celulas mastoideas", "mastoide"],
    explanation: "Processo Mastoide e Células Mastoideas: porção posterior do osso temporal com aspecto aerado (múltiplas pequenas cavidades radiolúcidas)."
  },
  {
    id: "cf21",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Osso Temporal",
    prompt: "Qual linha superior sobre o processo mastoide está destacada em rosa?",
    image: "images/cef_petrosa_temporal.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Porção Superior da Petrosa do Temporal",
    accepted: ["porcao superior da petrosa do temporal", "petrosa do temporal", "porcao petrosa do temporal", "rochedo do temporal"],
    explanation: "Porção Superior da Petrosa do Temporal (borda superior do rochedo): estrutura densa na base do crânio."
  },
  {
    id: "cf22",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Base do Crânio",
    prompt: "Qual estrutura articulada com a 1ª vértebra cervical está destacada em rosa?",
    image: "images/cef_condilos_occipital.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Côndilos do Occipital",
    accepted: ["condilos do occipital", "condilo do occipital", "condilos occipitais"],
    explanation: "Côndilos do Occipital: superfícies articulares na base do osso occipital que se articulam com o atlas (C1)."
  },
  {
    id: "cf23",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Face Média",
    prompt: "Qual imagem em forma de gota invertida atrás da maxila está destacada em rosa?",
    image: "images/cef_fissura_pterigomaxilar.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Fissura Pterigomaxilar",
    accepted: ["fissura pterigomaxilar", "fissura esfenopalatina", "fissura pterigomaxilar ou esfenopalatina", "fossa pterigomaxilar"],
    explanation: "Fissura Pterigomaxilar (ou Esfenopalatina): espaço em forma de gota invertida entre a tuberosidade da maxila e o processo pterigoide."
  },
  {
    id: "cf24",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Maxila",
    prompt: "Qual contorno posterior da maxila está destacado em rosa?",
    image: "images/cef_tuberosidade_maxila.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Tuberosidade ou Túber da Maxila",
    accepted: ["tuberosidade ou tuber", "tuberosidade ou tuber da maxila", "tuber da maxila", "tuberosidade da maxila", "tuber"],
    explanation: "Tuberosidade ou Túber da Maxila: limite posterior do processo alveolar superior, logo atrás dos últimos molares."
  },
  {
    id: "cf25",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Maxila",
    prompt: "Qual cavidade paranasal está destacada em rosa?",
    image: "images/cef_seio_maxilar.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Contorno do Seio Maxilar",
    accepted: ["contorno do seio maxilar", "seio maxilar"],
    explanation: "Contorno do Seio Maxilar: grande cavidade aérea acima das raízes dos pré-molares e molares superiores."
  },
  {
    id: "cf26",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Maxila",
    prompt: "Qual estrutura em forma de 'V' ou 'J' sobreposta ao seio maxilar está destacada em rosa?",
    image: "images/cef_proc_zigomatico.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Processo Zigomático da Maxila",
    accepted: ["processo zigomatico da maxila", "processo zigomatico"],
    explanation: "Processo Zigomático da Maxila (ou 'key ridge'): aparece em formato de U/V espesso sobreposto à porção inferior do seio maxilar."
  },
  {
    id: "cf27",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Maxila",
    prompt: "Qual estrutura horizontal que separa cavidade nasal e bucal está destacada em rosa?",
    image: "images/cef_palato_duro.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Palato Duro",
    accepted: ["palato duro", "palato osseo"],
    explanation: "Palato Duro: estende-se da Espinha Nasal Anterior (ENA) até a Espinha Nasal Posterior (ENP), formando o assoalho nasal e teto da cavidade bucal."
  },
  {
    id: "cf28",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Maxila",
    prompt: "Qual projeção pontiaguda na extremidade anterior do palato duro está destacada em rosa?",
    image: "images/cef_espinha_nasal_ant.webp",
    revealImage: "images/cef_ref_rx1.webp",
    answer: "Espinha Nasal Anterior",
    accepted: ["espinha nasal anterior", "ena"],
    explanation: "Espinha Nasal Anterior (ENA): projeção óssea pontiaguda na margem anterior inferior da cavidade nasal."
  },
  {
    id: "cf29",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Mandíbula",
    prompt: "Qual grande porção mandibular está destacada em rosa?",
    image: "images/cef_corpo_ramo_mandibula.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Corpo e Ramo da Mandíbula",
    accepted: ["corpo e ramo da mandibula", "mandibula", "corpo e ramo mandibular"],
    explanation: "Corpo e Ramo da Mandíbula: compreende a porção horizontal (corpo) e a porção vertical ascendente (ramo) unidas pelo ângulo mandibular."
  },
  {
    id: "cf30",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Mandíbula",
    prompt: "Qual extremidade articular superior da mandíbula está destacada em rosa?",
    image: "images/cef_cabeca_pescoco_condilo.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Cabeça e Pescoço do Côndilo",
    accepted: ["cabeca e pescoco do condilo", "condilo da mandibula", "condilo mandibular", "condilo"],
    explanation: "Cabeça e Pescoço do Côndilo (processo condilar): porção póstero-superior do ramo da mandíbula que participa da ATM."
  },
  {
    id: "cf31",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Mandíbula",
    prompt: "Qual depressão entre o côndilo e o processo coronoide está destacada em rosa?",
    image: "images/cef_incisura_mandibular.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Incisura Mandibular",
    accepted: ["incisura mandibular", "incisura da mandibula", "chanfradura sigmoide"],
    explanation: "Incisura Mandibular: concavidade superior do ramo da mandíbula situada entre o processo coronoide (anterior) e o côndilo (posterior)."
  },
  {
    id: "cf32",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Mandíbula",
    prompt: "Qual projeção triangular anterior no topo do ramo mandibular está destacada em rosa?",
    image: "images/cef_proc_coronoide.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Processo Coronoide",
    accepted: ["processo coronoide", "processo coronoide da mandibula"],
    explanation: "Processo Coronoide: projeção óssea triangular ântero-superior do ramo da mandíbula (inserção do músculo temporal)."
  },
  {
    id: "cf33",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Mandíbula",
    prompt: "Qual trajeto tubular no interior da mandíbula está destacado em rosa?",
    image: "images/cef_canal_mandibular.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Canal Mandibular",
    accepted: ["canal mandibular", "canal da mandibula"],
    explanation: "Canal Mandibular: percorre o ramo e o corpo da mandíbula conduzindo o feixe vásculo-nervoso alveolar inferior."
  },
  {
    id: "cf34",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Mandíbula",
    prompt: "Qual porção anterior em forma de gota da mandíbula está destacada em rosa?",
    image: "images/cef_sinfise_mandibular.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Sínfise Mandibular",
    accepted: ["sinfise mandibular", "sinfise mentoniana", "sinfise mentual", "sinfise"],
    explanation: "Sínfise Mandibular: região mediana anterior do corpo mandibular (mento), onde se localizam pontos cefalométricos como Pogônio, Gnátio e Mentoniano."
  },
  {
    id: "cf35",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Coluna Cervical",
    prompt: "Quais estruturas ósseas posteriores ao pescoço estão destacadas em rosa?",
    image: "images/cef_vertebras.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Vértebras",
    accepted: ["vertebras", "vertebras cervicais", "coluna cervical"],
    explanation: "Vértebras Cervicais (C1/Atlas, C2/Áxis, C3, etc.): importantes inclusive na avaliação da maturação óssea cervical."
  },
  {
    id: "cf36",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Região Cervical",
    prompt: "Qual osso ímpar abaixo da mandíbula está destacado em rosa?",
    image: "images/cef_osso_hioide.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Osso Hioide",
    accepted: ["osso hioide", "hioide"],
    explanation: "Osso Hioide: osso móvel em forma de U localizado na região anterior do pescoço, abaixo do corpo da mandíbula."
  },
  {
    id: "cf37",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Vias Aéreas",
    prompt: "Qual faixa radiolúcida das vias aéreas está destacada em rosa?",
    image: "images/cef_espaco_aereo.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Espaço Aéreo Nasofaríngeo",
    accepted: ["espaco aereo nasofaringeo", "espaco aereo", "vias aereas", "faringe", "nasofaringe"],
    explanation: "Espaço Aéreo Nasofaríngeo: coluna de ar posterior à cavidade nasal, palato mole e língua, avaliada para diagnóstico de obstruções respiratórias."
  },
  {
    id: "cf38",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Tecidos Moles",
    prompt: "Qual contorno muscular na cavidade bucal está destacado em rosa?",
    image: "images/cef_dorso_lingua.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Dorso da Língua",
    accepted: ["dorso da lingua", "lingua"],
    explanation: "Dorso da Língua: limite anterior da orofaringe, visível como uma curva suave de tecido mole."
  },
  {
    id: "cf39",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Vias Aéreas",
    prompt: "Qual contorno vertical posterior da faringe está destacado em rosa?",
    image: "images/cef_parede_post_faringe.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Parede Posterior da Faringe",
    accepted: ["parede posterior da faringe", "parede posterior faringea"],
    explanation: "Parede Posterior da Faringe: delimita posteriormente o espaço aéreo faríngeo, logo à frente das vértebras cervicais."
  },
  {
    id: "cf40",
    category: "cefalometrica",
    exam: "Telerradiografia de Perfil — Tecidos Moles",
    prompt: "Qual prolongamento posterior do palato está destacado em rosa?",
    image: "images/cef_palato_mole.webp",
    revealImage: "images/cef_ref_rx2.webp",
    answer: "Palato Mole",
    accepted: ["palato mole", "veu palatino"],
    explanation: "Palato Mole: continuação posterior de tecido mole do palato duro que se projeta em direção à faringe."
  }
];
