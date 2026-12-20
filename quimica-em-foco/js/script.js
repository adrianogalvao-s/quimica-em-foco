// QUÍMICA EM FOCO | Interações, filtros, questionário e progresso
const topics = [
 {id:"materia",title:"Matéria e suas propriedades",area:"geral",areaName:"QUÍMICA GERAL",icon:"◈",level:"basico",levelName:"Fundamental",description:"Entenda o que é matéria, como ela se apresenta e quais propriedades permitem caracterizá-la.",study:["Conceito de matéria, corpo e objeto","Estados físicos e mudanças de estado","Propriedades gerais e específicas","Fenômenos físicos e químicos"],tip:"Observe materiais do cotidiano e tente identificar propriedades como densidade, solubilidade, dureza e temperatura de fusão."},
 {id:"estrutura-atomica",title:"Estrutura atômica",area:"geral",areaName:"QUÍMICA GERAL",icon:"⚛",level:"basico",levelName:"Fundamental",description:"Conheça as partículas subatômicas e os modelos que explicam a constituição do átomo.",study:["Prótons, nêutrons e elétrons","Número atômico e número de massa","Íons, isótopos, isóbaros e isótonos","Evolução dos modelos atômicos"],tip:"Pratique a identificação de prótons, nêutrons e elétrons a partir da representação de diferentes átomos e íons."},
 {id:"tabela-periodica",title:"Tabela periódica",area:"inorganica",areaName:"QUÍMICA INORGÂNICA",icon:"▦",level:"basico",levelName:"Fundamental",description:"Aprenda a organização dos elementos e reconheça padrões de propriedades periódicas.",study:["Períodos e grupos ou famílias","Metais, ametais e gases nobres","Raio atômico e energia de ionização","Eletronegatividade e afinidade eletrônica"],tip:"Escolha dois elementos da mesma família e compare suas propriedades e aplicações."},
 {id:"ligacoes",title:"Ligações químicas",area:"inorganica",areaName:"QUÍMICA INORGÂNICA",icon:"⌬",level:"intermediario",levelName:"Intermediário",description:"Investigue como os átomos se unem e como as ligações influenciam as propriedades das substâncias.",study:["Ligação iônica e formação de íons","Ligação covalente e compartilhamento","Ligação metálica","Polaridade e geometria molecular"],tip:"Relacione o tipo de ligação com propriedades como condução elétrica, ponto de fusão e solubilidade."},
 {id:"funcoes-inorganicas",title:"Funções inorgânicas",area:"inorganica",areaName:"QUÍMICA INORGÂNICA",icon:"◉",level:"intermediario",levelName:"Intermediário",description:"Estude as principais classes de compostos inorgânicos e seus comportamentos.",study:["Ácidos e bases: conceitos e propriedades","Sais e óxidos","Nomenclatura e classificação","Reações de neutralização"],tip:"Identifique ácidos, bases e sais presentes em produtos e situações do cotidiano, sempre considerando segurança."},
 {id:"reacoes",title:"Reações químicas",area:"geral",areaName:"QUÍMICA GERAL",icon:"⇌",level:"basico",levelName:"Fundamental",description:"Compreenda como reagentes se transformam em produtos e como representar essas transformações.",study:["Evidências de transformações químicas","Equações químicas","Balanceamento de equações","Tipos de reações químicas"],tip:"Treine o balanceamento pelo método das tentativas e confira se o número de átomos é conservado."},
 {id:"estequiometria",title:"Estequiometria",area:"fisico",areaName:"FÍSICO-QUÍMICA",icon:"∑",level:"intermediario",levelName:"Intermediário",description:"Utilize relações quantitativas para calcular proporções entre reagentes e produtos.",study:["Mol e constante de Avogadro","Massa molar","Relações em equações balanceadas","Reagente limitante e rendimento"],tip:"Antes de calcular, balanceie a equação e transforme os dados para unidades compatíveis."},
 {id:"solucoes",title:"Soluções e concentração",area:"fisico",areaName:"FÍSICO-QUÍMICA",icon:"◌",level:"intermediario",levelName:"Intermediário",description:"Estude misturas homogêneas, formas de expressar concentração e processos de diluição.",study:["Soluto, solvente e solução","Concentração comum e molaridade","Diluição e mistura de soluções","Solubilidade e curvas de solubilidade"],tip:"Interprete rótulos de soluções e pratique cálculos com unidades, como g/L e mol/L."},
 {id:"termoquimica",title:"Termoquímica",area:"fisico",areaName:"FÍSICO-QUÍMICA",icon:"♨",level:"intermediario",levelName:"Intermediário",description:"Analise as trocas de energia envolvidas nas transformações físicas e químicas.",study:["Calor e temperatura","Processos endotérmicos e exotérmicos","Entalpia e variação de entalpia","Lei de Hess e energia de ligação"],tip:"Diferencie calor de temperatura e observe exemplos de processos que absorvem ou liberam energia."},
 {id:"cinetica",title:"Cinética química",area:"fisico",areaName:"FÍSICO-QUÍMICA",icon:"↗",level:"avancado",levelName:"Avançado",description:"Investigue a velocidade das reações e os fatores que podem modificá-la.",study:["Velocidade média de reação","Teoria das colisões","Energia de ativação","Efeito da concentração, temperatura e catalisadores"],tip:"Compare situações do cotidiano, como conservação de alimentos, para perceber fatores que alteram a velocidade das reações."},
 {id:"equilibrio",title:"Equilíbrio químico",area:"fisico",areaName:"FÍSICO-QUÍMICA",icon:"⇄",level:"avancado",levelName:"Avançado",description:"Compreenda sistemas reversíveis e as condições que influenciam o estado de equilíbrio.",study:["Reações reversíveis","Constantes Kc e Kp","Quociente de reação","Princípio de Le Chatelier"],tip:"Desenhe como mudanças de concentração, pressão e temperatura deslocam um equilíbrio químico."},
 {id:"organica-intro",title:"Introdução à Química Orgânica",area:"organica",areaName:"QUÍMICA ORGÂNICA",icon:"⌘",level:"basico",levelName:"Fundamental",description:"Conheça o carbono, suas possibilidades de ligação e as representações de compostos orgânicos.",study:["Características do carbono","Cadeias carbônicas","Classificação das cadeias","Fórmulas molecular, estrutural e em bastão"],tip:"Observe estruturas de moléculas simples e identifique quantos carbonos e heteroátomos aparecem."},
 {id:"funcoes-organicas",title:"Funções orgânicas",area:"organica",areaName:"QUÍMICA ORGÂNICA",icon:"◇",level:"intermediario",levelName:"Intermediário",description:"Reconheça grupos funcionais e relacione estruturas orgânicas a propriedades e aplicações.",study:["Hidrocarbonetos","Álcoois, fenóis e éteres","Aldeídos, cetonas e ácidos carboxílicos","Ésteres, aminas e amidas"],tip:"Monte uma tabela com grupo funcional, representação geral, nomenclatura e um exemplo de uso."},
 {id:"isomeria",title:"Isomeria",area:"organica",areaName:"QUÍMICA ORGÂNICA",icon:"◇",level:"avancado",levelName:"Avançado",description:"Estude compostos com a mesma fórmula molecular e diferentes arranjos estruturais ou espaciais.",study:["Isomeria plana: cadeia, posição e função","Isomeria geométrica","Isomeria óptica","Relação entre estrutura e propriedades"],tip:"Desenhe pares de estruturas e verifique se representam compostos diferentes ou apenas formas de representar a mesma molécula."},
 {id:"eletroquimica",title:"Eletroquímica",area:"fisico",areaName:"FÍSICO-QUÍMICA",icon:"ϟ",level:"avancado",levelName:"Avançado",description:"Explore reações de oxirredução e sua aplicação em pilhas, baterias e processos eletrolíticos.",study:["Número de oxidação (NOX)","Oxidação e redução","Pilhas e potencial de célula","Eletrólise e aplicações"],tip:"Ao estudar uma pilha, identifique ânodo, cátodo, sentido dos elétrons e reação global."},
 {id:"quimica-ambiental",title:"Química ambiental",area:"ambiental",areaName:"QUÍMICA AMBIENTAL",icon:"♧",level:"intermediario",levelName:"Intermediário",description:"Relacione processos químicos a questões ambientais e ao desenvolvimento sustentável.",study:["Composição e qualidade da água","Poluição atmosférica","Ciclos biogeoquímicos","Tratamento de água e resíduos"],tip:"Escolha um problema ambiental local e investigue quais processos químicos estão envolvidos e quais soluções são possíveis."}
];

const topicGrid = document.getElementById("topicGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const emptyState = document.getElementById("emptyState");
const showMoreBtn = document.getElementById("showMoreBtn");
let activeFilter = "todos";
let showAll = false;
let selectedTopicId = null;
let studied = new Set(JSON.parse(localStorage.getItem("qef-studied") || "[]"));

const levelLabel = level => ({basico:"Fundamental",intermediario:"Intermediário",avancado:"Avançado"}[level] || level);
function renderTopics(){
  const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  let filtered = topics.filter(t => (activeFilter === "todos" || t.area === activeFilter) &&
    [t.title,t.description,t.areaName,...t.study].join(" ").toLocaleLowerCase("pt-BR").includes(term));
  const visible = showAll ? filtered : filtered.slice(0,6);
  topicGrid.innerHTML = visible.map(t => `
    <article class="topic-card">
      <div class="topic-card-top"><span class="topic-icon">${t.icon}</span><span class="topic-area">${t.areaName}</span></div>
      <h3>${t.title}</h3><p>${t.description}</p>
      <div class="topic-card-bottom"><span class="difficulty">${levelLabel(t.level)}</span><button class="topic-open" data-topic="${t.id}">Ver guia <span>↗</span></button></div>
    </article>`).join("");
  emptyState.hidden = filtered.length !== 0;
  showMoreBtn.hidden = filtered.length <= 6;
  showMoreBtn.innerHTML = showAll ? 'Mostrar menos <span>↑</span>' : 'Ver todos os conteúdos <span>↓</span>';
  updateProgress();
}
filterButtons.forEach(btn => btn.addEventListener("click",()=>{
  filterButtons.forEach(b=>b.classList.remove("selected"));
  btn.classList.add("selected");activeFilter=btn.dataset.filter;showAll=false;renderTopics();
}));
searchInput.addEventListener("input",()=>{showAll=false;renderTopics()});
showMoreBtn.addEventListener("click",()=>{showAll=!showAll;renderTopics()});
document.querySelectorAll("[data-filter-link]").forEach(link=>link.addEventListener("click",()=>{
  const filter=link.dataset.filterLink;
  // A trilha seleciona o nível correspondente e mantém a biblioteca acessível.
  searchInput.value="";
  activeFilter="todos";
  filterButtons.forEach(b=>b.classList.toggle("selected",b.dataset.filter==="todos"));
  showAll=true;renderTopics();
  setTimeout(()=>document.getElementById("conteudos").scrollIntoView({behavior:"smooth"}),30);
}));

const dialog=document.getElementById("topicDialog");
function openTopic(id){
  const t=topics.find(item=>item.id===id);if(!t)return;
  selectedTopicId=id;
  document.getElementById("dialogCategory").textContent=`${t.areaName} · ${levelLabel(t.level).toUpperCase()}`;
  document.getElementById("dialogTitle").textContent=t.title;
  document.getElementById("dialogDescription").textContent=t.description;
  document.getElementById("dialogTopics").innerHTML=t.study.map(item=>`<li>${item}</li>`).join("");
  document.getElementById("dialogTip").textContent=t.tip;
  const markBtn=document.getElementById("markStudiedBtn");
  markBtn.textContent=studied.has(id)?"Remover dos estudados ✓":"Marcar como estudado ✓";
  dialog.showModal();
}
topicGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-topic]");if(btn)openTopic(btn.dataset.topic)});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.getElementById("markStudiedBtn").addEventListener("click",()=>{
  if(studied.has(selectedTopicId))studied.delete(selectedTopicId);else studied.add(selectedTopicId);
  localStorage.setItem("qef-studied",JSON.stringify([...studied]));
  updateProgress();openTopic(selectedTopicId);
});
function updateProgress(){
  const total=topics.length,done=topics.filter(t=>studied.has(t.id)).length,pct=Math.round(done/total*100);
  document.getElementById("progressCount").textContent=`${done} de ${total} assuntos`;
  document.getElementById("progressPercent").textContent=`${pct}%`;
  document.getElementById("progressBar").style.width=`${pct}%`;
  document.getElementById("progressMessage").textContent=done===0?"Comece escolhendo um conteúdo para estudar.":done===total?"Parabéns! Você marcou todos os assuntos como estudados.":`Muito bem! Você já concluiu ${done} ${done===1?"assunto":"assuntos"}. Continue avançando.`;
}

// Questionário de revisão: respostas e feedback são demonstrativos e introdutórios.
const questions=[
 {q:"Qual partícula apresenta carga elétrica negativa?",a:["Próton","Nêutron","Elétron","Núcleo"],correct:2,why:"O elétron possui carga negativa. O próton tem carga positiva e o nêutron não possui carga elétrica."},
 {q:"Qual é a fórmula química da água?",a:["CO₂","H₂O","O₂","NaCl"],correct:1,why:"A molécula de água é formada por dois átomos de hidrogênio e um átomo de oxigênio."},
 {q:"Uma solução com pH menor que 7, a 25 °C, é geralmente classificada como:",a:["Ácida","Básica","Neutra","Metálica"],correct:0,why:"Em condições usuais, pH abaixo de 7 indica caráter ácido; pH 7 é neutro e acima de 7 é básico."},
 {q:"Qual processo representa uma transformação química?",a:["Derretimento do gelo","Evaporação da água","Queima de papel","Quebra de vidro"],correct:2,why:"Na queima do papel, novas substâncias são formadas. Nos outros exemplos, ocorrem mudanças físicas."},
 {q:"Qual elemento químico tem símbolo O?",a:["Ouro","Ósmio","Oxigênio","Prata"],correct:2,why:"O símbolo químico O representa o elemento oxigênio."}
];
let questionIndex=0,answered=false;
function renderQuestion(){
  const q=questions[questionIndex];answered=false;
  document.getElementById("questionCount").textContent=`QUESTÃO ${String(questionIndex+1).padStart(2,"0")} / 05`;
  document.getElementById("quizProgress").style.width=`${(questionIndex+1)/questions.length*100}%`;
  document.getElementById("questionText").textContent=q.q;
  document.getElementById("quizFeedback").textContent="";
  document.getElementById("quizFeedback").className="quiz-feedback";
  document.getElementById("nextQuestion").disabled=true;
  document.getElementById("nextQuestion").innerHTML=questionIndex===questions.length-1?'Recomeçar <span>↻</span>':'Próxima questão <span>→</span>';
  document.getElementById("answerList").innerHTML=q.a.map((a,i)=>`<button class="answer-option" data-answer="${i}"><span class="option-letter">${"ABCD"[i]}</span>${a}</button>`).join("");
}
document.getElementById("answerList").addEventListener("click",e=>{
  const btn=e.target.closest("[data-answer]");if(!btn||answered)return;
  answered=true;const q=questions[questionIndex],choice=Number(btn.dataset.answer);
  [...document.querySelectorAll(".answer-option")].forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===choice)b.classList.add("wrong")});
  const feedback=document.getElementById("quizFeedback");
  feedback.textContent=(choice===q.correct?"Muito bem! Resposta correta. ":"Não foi dessa vez. ")+q.why;
  if(choice!==q.correct)feedback.classList.add("error");
  document.getElementById("nextQuestion").disabled=false;
});
document.getElementById("nextQuestion").addEventListener("click",()=>{
  questionIndex=(questionIndex+1)%questions.length;renderQuestion();
});

// Menu responsivo, ano automático e navegação por teclado para busca.
const menuToggle=document.getElementById("menuToggle"),mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
document.getElementById("currentYear").textContent=new Date().getFullYear();
document.addEventListener("keydown",e=>{
  if(e.key==="/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName) && !dialog.open){e.preventDefault();searchInput.focus()}
});
renderTopics();renderQuestion();
