
// ========================================
// MENU PARA CELULARES
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const aberto = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", aberto);
  menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  menuToggle.textContent = aberto ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    menuToggle.textContent = "☰";
  });
});


// ========================================
// MODO CLARO E MODO ESCURO
// ========================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const modoEscuro = document.body.classList.contains("dark");

  themeToggle.textContent = modoEscuro ? "☀️" : "🌙";
  themeToggle.setAttribute(
    "aria-label",
    modoEscuro ? "Ativar modo claro" : "Ativar modo escuro"
  );
});


// ========================================
// BARRA DE PROGRESSO DA LEITURA
// ========================================

const readingProgress = document.getElementById("readingProgress");
const backToTop = document.getElementById("backToTop");

function atualizarPagina() {
  const alturaTotal =
    document.documentElement.scrollHeight - window.innerHeight;

  const progresso = alturaTotal > 0
    ? (window.scrollY / alturaTotal) * 100
    : 0;

  readingProgress.style.width = `${progresso}%`;

  if (window.scrollY > 350) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
}

window.addEventListener("scroll", atualizarPagina);
window.addEventListener("resize", atualizarPagina);

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

atualizarPagina();


// ========================================
// QUIZ DE SEGURANÇA DIGITAL
// ========================================

const perguntas = [
  {
    pergunta: "Qual atitude ajuda a criar uma senha mais segura?",
    alternativas: [
      "Usar a mesma senha em todos os aplicativos.",
      "Criar uma senha longa e exclusiva para cada conta.",
      "Usar apenas a data de nascimento."
    ],
    correta: 1,
    explicacao: "Senhas longas e exclusivas ajudam a proteger suas contas. Evite reutilizar a mesma senha em diferentes serviços."
  },
  {
    pergunta: "Uma pessoa conhecida pede dinheiro por um número novo. O que fazer?",
    alternativas: [
      "Transferir o dinheiro imediatamente.",
      "Enviar seus dados pessoais para confirmar.",
      "Confirmar o pedido por uma ligação ou outro canal conhecido."
    ],
    correta: 2,
    explicacao: "Sempre confirme a identidade da pessoa antes de fazer uma transferência. Golpistas podem se passar por familiares e amigos."
  },
  {
    pergunta: "Para que serve a autenticação em dois fatores?",
    alternativas: [
      "Adicionar uma segunda etapa de confirmação ao acesso.",
      "Deixar a senha visível para facilitar o login.",
      "Substituir todas as atualizações do celular."
    ],
    correta: 0,
    explicacao: "Ela acrescenta uma camada de proteção, exigindo outra confirmação além da senha."
  },
  {
    pergunta: "O que fazer ao receber um link suspeito?",
    alternativas: [
      "Clicar para descobrir o que acontece.",
      "Compartilhar com todos os contatos.",
      "Não clicar e verificar a mensagem por um canal oficial."
    ],
    correta: 2,
    explicacao: "Links suspeitos podem levar a páginas falsas ou maliciosas. Verifique a origem antes de acessar qualquer endereço."
  }
];

let perguntaAtual = 0;
let pontuacao = 0;
let respostaSelecionada = false;

const questionArea = document.getElementById("questionArea");
const questionCounter = document.getElementById("questionCounter");
const scorePreview = document.getElementById("scorePreview");
const quizProgress = document.getElementById("quizProgress");
const nextQuestion = document.getElementById("nextQuestion");
const restartQuiz = document.getElementById("restartQuiz");
const quizResult = document.getElementById("quizResult");

function mostrarPergunta() {
  const pergunta = perguntas[perguntaAtual];

  respostaSelecionada = false;

  questionCounter.textContent =
    `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

  scorePreview.textContent = `Acertos: ${pontuacao}`;

  quizProgress.style.width =
    `${((perguntaAtual + 1) / perguntas.length) * 100}%`;

  let alternativasHTML = "";

  pergunta.alternativas.forEach((alternativa, indice) => {
    alternativasHTML += `
      <label class="answer-option">
        <input type="radio" name="resposta" value="${indice}">
        <span>${alternativa}</span>
      </label>
    `;
  });

  questionArea.innerHTML = `
    <h3 class="question-title">${pergunta.pergunta}</h3>
    <div class="answer-list">
      ${alternativasHTML}
    </div>
    <p id="feedbackResposta" aria-live="polite"></p>
  `;

  nextQuestion.textContent =
    perguntaAtual === perguntas.length - 1
      ? "Ver resultado"
      : "Confirmar resposta";
}

function confirmarResposta() {
  if (respostaSelecionada) {
    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
      mostrarPergunta();
    } else {
      mostrarResultado();
    }

    return;
  }

  const marcada = document.querySelector(
    'input[name="resposta"]:checked'
  );

  if (!marcada) {
    const feedback = document.getElementById("feedbackResposta");
    feedback.textContent = "Selecione uma alternativa antes de continuar.";
    feedback.style.color = "#b83232";
    return;
  }

  const resposta = Number(marcada.value);
  const pergunta = perguntas[perguntaAtual];
  const acertou = resposta === pergunta.correta;

  if (acertou) {
    pontuacao++;
  }

  respostaSelecionada = true;

  const feedback = document.getElementById("feedbackResposta");

  feedback.innerHTML = `
    <strong>${acertou ? "✓ Resposta correta!" : "✗ Não foi dessa vez."}</strong>
    <br>
    ${pergunta.explicacao}
  `;

  feedback.style.color = acertou ? "#168052" : "#b83232";

  document.querySelectorAll('input[name="resposta"]').forEach(input => {
    input.disabled = true;
  });

  scorePreview.textContent = `Acertos: ${pontuacao}`;

  nextQuestion.textContent =
    perguntaAtual === perguntas.length - 1
      ? "Ver resultado"
      : "Próxima pergunta";
}

function mostrarResultado() {
  questionArea.innerHTML = "";
  nextQuestion.hidden = true;
  questionCounter.textContent = "Quiz finalizado";
  scorePreview.textContent = `${pontuacao} de ${perguntas.length} acertos`;
  quizProgress.style.width = "100%";

  let mensagem = "";
  let emoji = "";

  if (pontuacao === 4) {
    mensagem = "Excelente! Você demonstrou um ótimo conhecimento sobre segurança digital.";
    emoji = "🏆";
  } else if (pontuacao >= 2) {
    mensagem = "Muito bem! Você já conhece vários cuidados importantes. Continue aprendendo!";
    emoji = "👏";
  } else {
    mensagem = "Não desanime! Revise o conteúdo do site e tente novamente. Aprender também faz parte da proteção.";
    emoji = "📚";
  }

  quizResult.innerHTML = `
    <h3>${emoji} Resultado final</h3>
    <p><strong>Você acertou ${pontuacao} de ${perguntas.length} perguntas.</strong></p>
    <p>${mensagem}</p>
    <p>Continue colocando em prática os cuidados de segurança digital no seu dia a dia!</p>
  `;

  quizResult.hidden = false;
}

function reiniciarQuiz() {
  perguntaAtual = 0;
  pontuacao = 0;
  respostaSelecionada = false;

  quizResult.hidden = true;
  quizResult.innerHTML = "";

  nextQuestion.hidden = false;

  mostrarPergunta();
}

nextQuestion.addEventListener("click", confirmarResposta);
restartQuiz.addEventListener("click", reiniciarQuiz);

mostrarPergunta();


// ========================================
// LINK DO FORMULÁRIO DE AVALIAÇÃO
// ========================================

const formularioLink = document.getElementById("formularioLink");

formularioLink.addEventListener("click", event => {
  if (
    formularioLink.getAttribute("href").includes("COLE_AQUI")
  ) {
    event.preventDefault();

    alert(
      "O formulário ainda não foi configurado. " +
      "Substitua o endereço pelo link do seu Google Forms."
    );
  }
});
