const quizLengths = [5, 10, 15, 20],
  quizTimes = [5, 10, 15, 20, 30];
let deck = [],
  correctIndex,
  choices = new Map(),
  started,
  newsWaiting = false;
function shuffled(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function quizBank(s) {
  return s.level === "medium" ? mediumBank : newsBank;
}
function dealQuiz() {
  // Favor the least recently seen questions, with one story per match.
  let history = [];
  try {
    const saved = JSON.parse(localStorage.getItem("ms.news.2027-01"));
    if (Array.isArray(saved)) history = saved;
  } catch {}
  const pool = shuffled(quizBank(state)).sort(
    (a, b) => history.indexOf(a[2]) - history.indexOf(b[2]),
  );
  // Two local questions per five, never adjacent across blocks.
  const local = pool.filter(x => x[1] === "Burgos");
  const general = pool.filter(x => x[1] !== "Burgos");
  const recent = [];
  deck = [];
  while (deck.length < state.total) {
    const pairs = [[0,2],[0,3],[0,4],[1,3],[1,4],[2,4]];
    const slots = shuffled(pairs).find(([first]) => first || deck[deck.length - 1]?.[1] !== "Burgos");
    for (let i = 0; i < 5; i++) {
      if (slots.includes(i)) {
        deck.push(local.shift());
        continue;
      }
      const index = general.findIndex(x => !recent.includes(x[1]));
      const [question] = general.splice(Math.max(0, index), 1);
      recent.push(question[1]);
      if (recent.length > 4) recent.shift();
      deck.push(question);
    }
  }
}
function nextQuiz() {
  const [story, category, question, ...answers] = deck[state.round++];
  const order = shuffled([0, 1, 2, 3]);
  correctIndex = order.indexOf(0);
  choices.clear();
  state.phase = "question";
  state.epoch = ++rev;
  state.card = {
    category,
    question,
    options: order.map((i) => answers[i]),
    received: 0,
  };
  started = now();
  deadline = started + state.seconds * 1000;
  try {
    const history = JSON.parse(localStorage.getItem("ms.news.2027-01") || "[]");
    localStorage.setItem(
      "ms.news.2027-01",
      JSON.stringify([...history.filter((t) => t !== question), question]),
    );
  } catch {}
}
function revealQuiz() {
  if (state.phase !== "question") return;
  state.phase = "solution";
  state.epoch = ++rev;
  deadline = 0;
  const counts = [0, 0, 0, 0];
  for (const p of players) {
    const choice = choices.get(p.id);
    if (!choice) continue;
    counts[choice.index]++;
    p.score += choice.points;
  }
  Object.assign(state.card, {
    correct: correctIndex,
    counts,
    story: deck[state.round - 1][0],
  });
}
function quizAction(p, type, value, epoch, admin) {
  if (
    type === "start" &&
    admin &&
    state.phase === "lobby" &&
    active().length >= 2
  ) {
    players.forEach((p) => {
      p.out = false;
      p.score = 0;
      delete p.group;
    });
    state.round = 0;
    hands = {};
    lock = null;
    dealQuiz();
    nextQuiz();
  } else if (epoch !== state.epoch) return;
  else if (
    type === "answer" &&
    p?.online &&
    state.phase === "question" &&
    !choices.has(p.id) &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= 3 &&
    now() <= deadline
  ) {
    const fraction = Math.min(1, (deadline - now()) / (state.seconds * 1000));
    choices.set(p.id, {
      index: value,
      points: value === correctIndex ? 500 + Math.round(500 * fraction) : 0,
    });
    state.card.received = choices.size;
    if (active().every((p) => choices.has(p.id))) revealQuiz();
  } else if (type === "advance" && admin && state.phase === "solution") {
    if (state.round < deck.length) nextQuiz();
    else {
      state.phase = "podium";
      state.epoch = ++rev;
      delete state.card;
      choices.clear();
    }
  } else return;
  sync();
}
function quizPrivate(id) {
  const choice = choices.get(id);
  return choice
    ? {
        choice: choice.index,
        ...(state.phase === "solution" ? { earned: choice.points } : {}),
      }
    : {};
}
function switchGame(kind) {
  send("game", kind);
}
function quizSettings(s, admin) {
  const level = s.level === "medium" ? "medium" : "easy";
  const selector = (id, items, current, unit) =>
    `<select id="${id}" ${admin ? "" : "disabled"} onchange="send('quizconfig',[+document.getElementById('qty').value,+document.getElementById('duration').value,document.getElementById('difficulty').value])">${items.map((n) => `<option value="${n}" ${n === current ? "selected" : ""}>${n} ${unit}</option>`).join("")}</select>`;
  return `<label>Dificultad<select id="difficulty" ${admin ? "" : "disabled"} onchange="send('quizconfig',[+document.getElementById('qty').value,+document.getElementById('duration').value,this.value])"><option value="easy" ${level==="easy"?"selected":""}>Fácil</option><option value="medium" ${level==="medium"?"selected":""}>Intermedio</option></select></label><div class="qsettings">${selector("qty", quizLengths, s.total, "preguntas")}${selector("duration", quizTimes, s.seconds, "segundos")}</div><p>Elige una de cuatro opciones. Cada acierto suma de 500 a 1.000 puntos según tu rapidez.</p><small>${quizBank(s).length} preguntas · 2 de cada 5 sobre Burgos</small>`;
}
function quizRanking(s) {
  const order = [...s.all].sort((a, b) => b.score - a.score);
  let rank = 0;
  return `<div class="qrank">${order
    .map((p, i) => {
      if (!i || order[i - 1].score !== p.score) rank = i + 1;
      return `<div class="${p.id === s.you ? "mine" : ""}"><b>${rank}º</b> ${portrait(p.photo) || p.face} <span>${esc(p.name)}${p.online ? "" : " · sin conexión"}</span><b>${p.score} pts</b></div>`;
    })
    .join("")}</div>`;
}
function quizView(s, admin) {
  const c = s.card,
    live = s.phase === "question",
    player = s.you != null;
  const canAnswer = live && player && s.choice == null && !newsWaiting;
  const podium = s.phase === "podium";
  if (podium) {
    const high = Math.max(...s.all.map((p) => p.score)),
      leaders = s.all.filter((p) => p.score === high);
    root.innerHTML = `<section class="quiz"><span class="tag">Clasificación final · ${s.total} preguntas</span><h1>${high ? "🏆 " + leaders.map((p) => esc(p.name)).join(" · ") : "¡Nadie ha acertado!"}</h1>${admin ? button("Volver a la sala", "send('reset')", "primary") : ""}${quizRanking(s)}</section>`;
    return;
  }
  const answered = s.choice != null;
  const progress = live
    ? `<b id="clock">${Math.max(0, Math.ceil((s.deadline - s.now) / 1000))} s</b>`
    : "Solución";
  const tiles = c.options
    .map((option, i) => {
      let right = c.correct === i,
        mine = s.choice === i;
      const cls =
        "qoption opt" +
        i +
        (mine ? " selected" : "") +
        (!live ? (right ? " right" : " faded") : "");
      const title = `<b>${"ABCD"[i]}</b><span>${esc(option)}</span>${live ? (mine ? " ✓" : "") : `<em>${right ? "✓ " : ""}${c.counts[i]} ${c.counts[i] === 1 ? "voto" : "votos"}</em>`}`;
      return canAnswer
        ? button(title, "quizAnswer(" + i + ")", cls)
        : `<div class="${cls}">${title}</div>`;
    })
    .join("");
  let feedback = "";
  if (live)
    feedback =
      (player
        ? (answered
            ? "Respuesta registrada · " + "ABCD"[s.choice]
            : newsWaiting
              ? "Enviando…"
              : "Elige tu respuesta") + " · "
        : "") +
      c.received +
      " de " +
      s.all.length +
      " han respondido";
  else {
    const url = newsSources[c.story];
    feedback =
      (player
        ? (!answered
            ? "Sin respuesta"
            : s.earned
              ? "¡Acierto! +" + s.earned + " pts"
              : "No has acertado") + " · "
        : "") +
      "Correcta: " +
      "ABCD"[c.correct] +
      " · " +
      esc(c.options[c.correct]);
    if (url)
      feedback += ` · <a target="_blank" rel="noopener noreferrer" href="${url}">Fuente ↗</a>`;
  }
  root.innerHTML = `<section class="quiz"><div class="qbar"><span class="tag">${s.round} / ${s.total} · ${esc(c.category)}</span><strong>${progress}</strong></div><h1>${esc(c.question)}</h1><div class="qgrid">${tiles}</div><p aria-live="polite">${feedback}</p>
 ${!live && admin ? button(s.round === s.total ? "Ver clasificación final" : "Siguiente pregunta →", "send('advance')", "primary") : ""}
 ${!live ? quizRanking(s) : ""}
 ${admin ? `<div class="row">${button("Cerrar concurso", "if(confirm('¿Volver a la sala y borrar los puntos?'))send('reset')", "small")}</div>` : ""}</section>`;
}
function quizAnswer(index) {
  if (newsWaiting || view.choice != null || view.phase !== "question") return;
  const current = view.epoch;
  newsWaiting = true;
  render(view);
  send("answer", index);
  setTimeout(() => {
    if (view.epoch === current && view.choice == null && newsWaiting) {
      newsWaiting = false;
      render(view);
    }
  }, 3500);
}
