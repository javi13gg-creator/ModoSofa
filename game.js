const $ = (s) => document.querySelector(s),
  root = $("#app"),
  faces = Array.from("🐯🐼🐵🐸🐙🦊🐱🐶🐨🐰🐲🐷"),
  pick = (a) => a[Math.floor(Math.random() * a.length)],
  now = () => Date.now(),
  esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;"),
  button = (s, f, c = "", d = false) =>
    `<button class="${c}" onclick="${f}" ${d ? "disabled" : ""}>${s}</button>`;
let peer,
  link,
  host = false,
  room = "",
  icon = 0,
  qr = "",
  timer,
  toast,
  ctx,
  me,
  view,
  offset = 0,
  muted = false;
const modes = [
    "Clásico",
    "Contrarreloj",
    "Torneo",
    "Equipos",
    "Eliminación",
    "Caos",
  ],
  rulesText = [
    "Gana quien se quede sin letras.",
    "45 segundos. Gana la mano con menos puntos.",
    "Rondas acumuladas hasta 40 puntos. Gana la puntuación más baja.",
    "Dos equipos alternos por orden de entrada. Compartís letras.",
    "Al terminar cada ronda sale la mano con más puntos.",
    "Cada cambio de tema trae una sorpresa.",
  ];
function say(t) {
  clearTimeout(toast);
  $("#notice").textContent = t;
  toast = setTimeout(() => ($("#notice").textContent = ""), 4200);
}
function unlock() {
  try {
    ctx ??= new AudioContext();
    ctx.resume();
  } catch {}
}
function beep(f) {
  if (!ctx || muted) return;
  let o = ctx.createOscillator(),
    g = ctx.createGain();
  o.frequency.value = f;
  g.gain.value = 0.09;
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 0.23);
}
function tile(x, y, a, c, l) {
  return `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-78" y="-98" width="172" height="218" rx="26" fill="#221c3c"/><rect x="-86" y="-109" width="172" height="218" rx="26" fill="${c}"/><text stroke="none" fill="#221c3c" text-anchor="middle" font-size="128" font-weight="950" y="25">${l}</text><path d="M-25 46v8m50-8v8m-36 4q11 17 22 0" fill="none"/></g>`;
}
function home() {
  root.innerHTML = `<section class="hero"><div><span class="tag">2 – 20 jugadores</span><h1>¡Suelta<br>la <span style="color:var(--purple)">letra!</span></h1><p>Cinco letras en tu móvil, un tema en la tele. ¡Di tu respuesta antes que los demás!</p><div class="row">${button("Crear sala ↗", "createRoom()", "primary")}${button("Unirme", "joinForm()")}</div></div><svg class="art" viewBox="0 0 550 460" stroke="#221c3c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path fill="#bba7ff" stroke="none" d="M78 310C-48 137 144 18 325 53S600 282 445 381 138 420 78 310"/><path fill="#ffcc57" d="M80 27l11 36 36 10-36 11-11 38-11-38-37-11 37-10zM464 326l10 34 31 9-31 9-10 33-10-33-32-9 32-9z"/><path d="M438 102l23-43m-3 61 48-22M80 361l-31 24M102 378l-9 37"/>${tile(151, 230, -22, "#ff8368", "A")}${tile(393, 215, 19, "#ffcf53", "Z")}${tile(270, 250, -6, "#dafa73", "M")}</svg></section>`;
}
function joinForm(code = "") {
  root.innerHTML = `<form class="box" onsubmit="join(event)"><h2>${params.has("gestion") ? "Gestión y mando" : "Entra en la sala"}</h2>${params.has("gestion") ? "<small>Entra primero para gestionar los perfiles y jugar. Abre la pantalla TV antes para ver el código.</small>" : ""}<label>Código de la tele<input id="code" maxlength="6" required pattern="[a-zA-Z0-9]{6}" style="text-transform:uppercase" value="${code}"></label><label>Tu nombre<input id="name" required maxlength="16" autocomplete="given-name"></label>${photoControl("self")}<small>Foto opcional y visible en la sala. Si no tienes foto, elige un avatar.</small><div class="row">${faces.map((f, i) => button(f, "choose(" + i + ")", "avatar " + (i === icon ? "picked" : ""))).join("")}</div><button class="primary">Entrar →</button></form>`;
  setPicture("self", selectedPhoto);
  document.querySelectorAll(".avatar").forEach((b) => (b.type = "button"));
}
function choose(i) {
  setPicture("self", "");
  icon = i;
  $(".picked").classList.remove("picked");
  document.querySelectorAll(".avatar")[i].classList.add("picked");
}
const players = [],
  channels = new Map(),
  used = new Set();
let state = { phase: "lobby", mode: 0, pack: 0, round: 0 },
  hands = {},
  votes = {},
  skips = new Set(),
  deadline = 0,
  lock,
  rev = 0;
const active = () => players.filter((p) => p.online && !p.out),
  groups = () => [...new Set(active().map((p) => p.group))],
  weight = (l) => ("BFHJUVZ".includes(l) ? 3 : "DGLNR".includes(l) ? 2 : 1),
  points = (a) => a.reduce((n, l) => n + weight(l), 0);
function createRoom() {
  unlock();
  host = true;
  document.addEventListener("pointerdown", unlock, { once: true });
  room = Array.from({ length: 6 }, () =>
    pick("ABCDEFGHJKLMNPQRSTUVWXYZ23456789"),
  ).join("");
  root.innerHTML = "<h2>Abriendo sala…</h2>";
  peer = new Peer("modosofa-" + room);
  peer.on("open", async () => {
    qr = await QRCode.toDataURL(new URL("./?s=" + room, location.href).href, {
      width: 410,
      margin: 3,
    });
    sync();
  });
  peer.on("connection", (c) => {
    let p;
    c.on("data", (m) => {
      if (!m || typeof m !== "object") return;
      if (p) {
        if (channels.get(p.id) === c) action(p, m);
        return;
      }
      if (
        m.type !== "join" ||
        typeof m.key !== "string" ||
        !/^[a-f0-9]{32}$/.test(m.key)
      )
        return;
      let old = players.find((x) => x.key === m.key),
        name = String(m.name || "")
          .trim()
          .slice(0, 16);
      if (
        !old &&
        (state.phase !== "lobby" ||
          players.length >= 20 ||
          !name ||
          players.some((x) => x.name.toLowerCase() === name.toLowerCase()))
      )
        return c.send({
          error:
            "Sala en juego, llena o nombre repetido. Prueba otro nombre o código.",
        });
      p = old || {
        id: ++rev,
        key: m.key,
        name,
        face: (Number.isInteger(m.icon) && faces[m.icon]) || faces[0],
        photo: validPhoto(m.photo) || roster.get(normalized(name))?.photo || "",
        score: 0,
      };
      if (!old) players.push(p);
      else if (validPhoto(m.photo)) p.photo = m.photo;
      channels.set(p.id, c);
      p.online = true;
      sync();
    });
    c.on("close", () => {
      if (p && channels.get(p.id) === c) {
        p.online = false;
        channels.delete(p.id);
        if (state.phase === "lobby") players.splice(players.indexOf(p), 1);
        sync();
      }
    });
  });
  peer.on("error", (e) => {
    if (!qr)
      root.innerHTML =
        "<h2>No se pudo abrir la sala</h2>" +
        button("Reintentar", "location.reload()");
    say("Comprueba Internet y el acceso a PeerJS.");
  });
  peer.on("disconnected", () =>
    setTimeout(() => {
      if (!peer.destroyed) peer.reconnect();
    }, 1500),
  );
}
function join(e) {
  e.preventDefault();
  if (photoBusy) return say("Espera a que se procese la foto.");
  unlock();
  room = $("#code").value.toUpperCase();
  let name = $("#name").value.trim();
  if (!name) return say("Escribe tu nombre");
  let key = (sessionStorage[room] ??= Array.from(
    crypto.getRandomValues(new Uint8Array(16)),
    (b) => b.toString(16).padStart(2, "0"),
  ).join(""));
  function connect(attempt) {
    const instance = new Peer();
    peer = instance;
    let channel,
      timeout,
      joined = false,
      stage = "servicio",
      negotiating = false;
    root.innerHTML = `<section class="box"><span class="tag">Sala ${room}</span><h2>${attempt ? "Reintentando…" : "Conectando…"}</h2><p id="progress">Contactando con el servicio de salas…</p><button id="cancelJoin">Cancelar</button></section>`;
    function stop(message, retry = true) {
      if (peer !== instance) return;
      clearTimeout(timeout);
      peer = null;
      link = null;
      instance.destroy();
      $("#profiles").close();
      if (retry && (!attempt || joined)) return connect(1);
      joinForm(room);
      $("#name").value = name;
      if (message) {
        const note = document.createElement("p");
        note.setAttribute("role", "alert");
        note.textContent = message;
        root.querySelector("h2").after(note);
      }
    }
    function failure() {
      if (joined) return stop("Se perdió la conexión con la sala.");
      if (!navigator.onLine)
        return stop("El móvil está sin conexión. Comprueba la wifi.", false);
      if (stage === "servicio")
        return stop(
          "No se pudo contactar con PeerJS. Revisa Internet y abre esta página en Chrome.",
        );
      if (stage === "registro")
        return stop(
          "El mando conectó, pero la sala no confirmó tu entrada. Comprueba que la tablet sigue activa.",
        );
      stop(
        negotiating
          ? "La tablet respondió, pero no se pudo abrir la conexión WebRTC. Prueba con la misma wifi y revisa el permiso de red local."
          : "No llegó respuesta de la sala. Comprueba el código y que la tablet tenga abierta la partida.",
      );
    }
    $("#cancelJoin").onclick = () => stop("", false);
    function wait(ms) {
      clearTimeout(timeout);
      timeout = setTimeout(failure, ms);
    }
    wait(10000);
    instance.on("error", (err) => {
      if (peer !== instance) return;
      if (joined && channel?.open) return;
      if (err.type === "peer-unavailable")
        return stop(
          "La sala " +
            room +
            " no está disponible. Comprueba el código actual en la tele.",
        );
      if (err.type === "browser-incompatible")
        return stop(
          "Este navegador no admite WebRTC. Abre el mando en Chrome.",
          false,
        );
      failure();
    });
    instance.on("open", () => {
      if (peer !== instance || channel) return;
      stage = "enlace";
      $("#progress").textContent = "Buscando la pantalla de la sala…";
      // Keep direct candidates and add TCP variants of PeerJS's own TURN URLs on retry.
      const config = instance.options?.config;
      if (attempt && config?.iceServers) {
        instance.options.config = {
          ...config,
          iceServers: config.iceServers.map((server) => {
            const urls = [].concat(server.urls);
            const tcp = urls
              .filter((u) => /^turn:[^?]+$/.test(u))
              .map((u) => u + "?transport=tcp");
            return tcp.length ? { ...server, urls: [...urls, ...tcp] } : server;
          }),
        };
      }
      wait(attempt ? 22000 : 12000);
      try {
        channel = instance.connect("modosofa-" + room, { reliable: true });
      } catch {
        return failure();
      }
      if (!channel) return failure();
      link = channel;
      channel.on("iceStateChanged", (value) => {
        if (peer !== instance || stage !== "enlace") return;
        if (["checking", "connected", "completed"].includes(value)) {
          negotiating = true;
          $("#progress").textContent =
            "Pantalla localizada. Conectando el mando…";
        }
      });
      channel.on("open", () => {
        if (peer !== instance) return;
        stage = "registro";
        $("#progress").textContent = "Confirmando tu entrada…";
        wait(10000);
        channel.send({ type: "join", key, name, icon, photo: selectedPhoto });
      });
      channel.on("close", failure);
      channel.on("error", failure);
      channel.on("data", (s) => {
        if (peer !== instance) return;
        clearTimeout(timeout);
        if (s.error) return stop(s.error, false);
        joined = true;
        stage = "listo";
        render(s);
      });
    });
  }
  connect(0);
}
function sync() {
  let all = players.map(({ key, ...p }) => ({
    ...p,
    count: hands[p.group]?.length,
  }));
  let base = {
    ...state,
    all,
    admin: castPlayer?.id ?? active()[0]?.id,
    now: now(),
    deadline,
    lock,
    skips: skips.size,
    voteCount: Object.keys(votes).length,
  };
  broadcastTV(base);
  render({
    ...base,
    profiles: [...roster.values()],
    ...(castPlayer
      ? {
          you: castPlayer.id,
          hand: hands[castPlayer.group] || [],
          voted: castPlayer.id in votes,
          skipped: skips.has(castPlayer.id),
        }
      : {}),
  });
  for (let p of players)
    if (channels.get(p.id)?.open)
      channels.get(p.id).send({
        ...base,
        profiles:
          base.admin === p.id && base.phase === "lobby"
            ? [...roster.values()]
            : [],
        all: base.all.map(({ photo, ...rest }) => ({
          ...rest,
          ...(base.phase === "lobby" ? { photo } : {}),
        })),
        you: p.id,
        hand: hands[p.group] || [],
        voted: p.id in votes,
        skipped: skips.has(p.id),
      });
}
function send(type, value) {
  if (host) action(castPlayer, { type, value, epoch: view.epoch });
  else if (link?.open) link.send({ type, value, epoch: view.epoch });
}
function letter() {
  return pick(
    state.pack === 2 ? "ACMPSLT" : "AABCCDEFFGHIJLLMMNNOOPPRRSSTTUVZ",
  );
}
function theme() {
  let bank = [family, friends, kids][state.pack],
    pool = bank.filter((x) => !used.has(x));
  if (!pool.length) {
    bank.forEach((x) => used.delete(x));
    pool = bank;
  }
  state.topic = pick(pool);
  used.add(state.topic);
  state.hits = 0;
  skips.clear();
  state.event = "";
  if (state.mode === 5 && state.turn++) {
    let a = groups(),
      arr = a.map((g) => hands[g]);
    if (Math.random() < 0.5) {
      a.forEach((g, i) => (hands[g] = arr[(i + 1) % a.length]));
      state.event = "¡Manos rotadas!";
    } else {
      arr.forEach((h) => (h[0] = letter()));
      state.event = "¡Primera letra cambiada!";
    }
  }
  state.epoch = ++rev;
}
function start() {
  if (active().length < 2) return;
  if (state.phase === "lobby") {
    state.round = 0;
    players.forEach((p) => {
      p.out = false;
      p.score = 0;
    });
  }
  state.round++;
  state.phase = "play";
  state.result = "";
  state.turn = 0;
  lock = null;
  votes = {};
  hands = {};
  active().forEach((p, i) => {
    p.group = state.mode === 3 ? i % 2 : p.id;
    hands[p.group] ??= Array.from(
      new Set(Array.from({ length: 35 }, letter)),
    ).slice(0, 5);
    while (hands[p.group].length < 5) hands[p.group].push(letter());
  });
  deadline = state.mode === 1 ? now() + 45000 : 0;
  theme();
}
function finish() {
  let a = active();
  if (!a.length) return reset();
  a.forEach((p) => (p.score += points(hands[p.group] || [])));
  let low = Math.min(...a.map((p) => p.score)),
    high = Math.max(...a.map((p) => p.score));
  state.phase = "end";
  deadline = 0;
  lock = null;
  let winners = a.filter((p) => p.score === low);
  if (state.mode === 2 && high < 40) {
    state.phase = "next";
    state.result = "Fin de ronda · hasta 40 puntos";
  } else if (state.mode === 4) {
    let last = pick(a.filter((p) => p.score === high));
    last.out = true;
    winners = active();
    if (winners.length > 1) {
      state.phase = "next";
      state.result = last.name + " queda fuera";
    }
  }
  if (state.phase === "end")
    state.result = "🏆 " + winners.map((p) => p.name).join(" · ");
  state.epoch = ++rev;
}
function reset() {
  state.phase = "lobby";
  lock = null;
  deadline = 0;
  hands = {};
  players.forEach((p) => {
    p.out = false;
    p.score = 0;
  });
  for (let i = players.length - 1; i >= 0; i--)
    if (!players[i].online) players.splice(i, 1);
}
function resolvePlay(bad) {
  let h = hands[lock.group];
  if (bad) h.push(letter());
  else {
    h.splice(lock.index, 1);
    state.hits++;
  }
  state.event = bad ? "Respuesta rechazada · +1 letra" : "";
  lock = null;
  votes = {};
  state.epoch = ++rev;
  if (!h.length || (deadline && now() >= deadline)) finish();
  else if (state.hits === 3) theme();
}
function action(p, { type, value, epoch }) {
  let admin = !p || (castPlayer || active()[0]) === p;
  if (type === "profile" && admin && state.phase === "lobby")
    return editRoster(value);
  if (type === "start" && admin && ["lobby", "next"].includes(state.phase))
    start();
  else if (type === "reset" && admin) reset();
  else if (
    type === "config" &&
    admin &&
    state.phase === "lobby" &&
    Array.isArray(value) &&
    Number.isInteger(value[0]) &&
    modes[value[0]] &&
    [0, 1, 2].includes(value[1])
  )
    [state.mode, state.pack] = value;
  else if (
    state.phase === "play" &&
    p &&
    !p.out &&
    epoch === state.epoch &&
    hands[p.group]
  ) {
    if (
      !lock &&
      type === "letter" &&
      Number.isInteger(value) &&
      hands[p.group][value] &&
      (!deadline || now() < deadline)
    ) {
      lock = {
        id: p.id,
        name: p.name,
        group: p.group,
        index: value,
        l: hands[p.group][value],
        until: now() + 3000,
        voting: false,
      };
      state.epoch = ++rev;
    } else if (!lock && type === "skip") {
      skips.add(p.id);
      if (skips.size > active().length / 2) theme();
    } else if (lock && now() < lock.until) {
      if (type === "pass" && lock.id === p.id) resolvePlay(true);
      else if (
        lock.group !== p.group &&
        type === "vote" &&
        typeof value === "boolean" &&
        !(p.id in votes)
      ) {
        if (!lock.voting) {
          if (value) return;
          lock.voting = true;
          lock.until = now() + 6000;
        }
        votes[p.id] = value;
      } else return;
    } else return;
  } else return;
  sync();
}
setInterval(() => {
  if (host && state.phase === "play") {
    if (lock && now() >= lock.until) {
      let rivals = active().filter((p) => p.group !== lock.group);
      resolvePlay(
        rivals.filter((p) => votes[p.id] === false).length > rivals.length / 2,
      );
      sync();
    } else if (!lock && deadline && now() >= deadline) {
      finish();
      sync();
    }
  }
  let clock = $("#clock");
  if (clock)
    clock.textContent =
      Math.max(
        0,
        Math.ceil(
          ((view.lock?.until || view.deadline) - now() - offset) / 1000,
        ),
      ) + " s";
}, 100);
function configure() {
  send("config", [+$("#mode").value, +$("#pack").value]);
}
function render(s) {
  if (s.lock && !view?.lock) beep(540);
  if (view?.lock && !s.lock) beep(s.event?.includes("rechazada") ? 180 : 820);
  if (!host)
    for (let person of s.all) {
      if ("photo" in person)
        portraitCache.set(person.id, validPhoto(person.photo));
      person.photo = portraitCache.get(person.id) || "";
    }
  view = s;
  showSaved();
  if (s.phase !== "lobby" && $("#profiles").open) $("#profiles").close();
  offset = s.now - now();
  let displayOnly = host && !castPlayer,
    mine = s.all.find((p) => p.id === s.you),
    admin = displayOnly || s.admin === s.you,
    n = s.all.filter((p) => p.online && !p.out).length;
  let scores =
    '<div class="players">' +
    [...s.all]
      .sort((a, b) => a.score - b.score)
      .map(
        (p) =>
          `<span class="${p.id === s.you ? "mine " : ""}${!p.online || p.out ? "off" : ""}">${portrait(p.photo) || p.face} ${esc(p.name)} ${!p.online ? " · sin conexión" : p.out ? " · fuera" : s.phase === "lobby" ? "" : (s.mode === 3 ? (p.group ? " 🟠" : " 🔵") : "") + (s.phase === "play" ? " · " + p.count + " 🃏" + (s.mode === 2 ? " · " + p.score + " pts" : "") : " · " + p.score + " pts")}</span>`,
      )
      .join("") +
    "</div>";
  let back = admin
    ? button("Volver a la sala", "send('reset')")
    : "Espera a que vuelvan a abrir la sala.";
  if (s.phase === "lobby") {
    let select = (id, items, value) =>
      `<select id="${id}" onchange="configure()" ${admin ? "" : "disabled"}>${items.map((v, i) => `<option value="${i}" ${i === value ? "selected" : ""}>${v}</option>`).join("")}</select>`;
    root.innerHTML = `<section class="${displayOnly ? "lobby" : ""}">${displayOnly ? `<div class="box"><h2>Escanea para jugar</h2><img class="qr" src="${qr}" alt="QR para entrar"><div class="code">${room}</div>Un móvil por jugador</div>` : ""}<div><span class="tag">${displayOnly ? "¡Suelta la letra!" : "Sala " + room}</span><h2>${n ? "Jugadores · " + n + "/20" : "Esperando jugadores…"}</h2>${scores}${admin && !displayOnly ? button("＋ Jugadores con foto", "manage()", "small") : ""}<div style="max-width:420px;margin:auto"><label>Temas${select("pack", ["Familia", "Amigos", "Infantil"], s.pack)}</label><label>Modo${select("mode", modes, s.mode)}</label><p>${rulesText[s.mode]}</p><br>${admin ? button(n < 2 ? "Faltan " + (2 - n) + " para empezar" : "Empezar partida →", "send('start')", "primary", n < 2) : "Espera a que empiece la partida."}</div></div></section>`;
    return;
  }
  if (s.phase !== "play") {
    root.innerHTML = `<div class="board"><span class="tag">Ronda ${s.round} · ${s.phase === "end" ? "Final" : "Clasificación"}</span><h1>${esc(s.result)}</h1>Gana la puntuación más baja</div>${scores}<div class="row">${admin && s.phase === "next" ? button("Siguiente ronda", "send('start')", "primary", n < 2) : ""}${back}</div>`;
    return;
  }
  let k = s.lock,
    control = "",
    hint = "",
    clock = '<b id="clock"></b>';
  if (k) {
    hint = `${esc(k.name)} · ${k.l} · ${k.voting ? "Votación · " + s.voteCount + " votos" : "¡Responde!"} ${clock}`;
    if (mine && !mine.out) {
      if (k.id === mine.id) control = button("Paso · +1 letra", "send('pass')");
      else if (k.group === mine.group) control = "Responde tu equipo";
      else if (s.voted) control = "Voto registrado";
      else
        control = k.voting
          ? button("Vale", "send('vote',true)", "primary") +
            button("No vale", "send('vote',false)")
          : button("Impugnar", "send('vote',false)");
    }
  } else {
    hint = (s.deadline ? clock + " · " : "") + (s.event || "¡Piensa rápido!");
    if (mine && !mine.out)
      control = s.hand
        .map((l, i) =>
          button(
            l + "<sup>" + weight(l) + "</sup>",
            "send('letter'," + i + ")",
            "letter",
          ),
        )
        .join("");
  }
  root.innerHTML = `<div class="board"><span class="tag">${modes[s.mode]} · Ronda ${s.round}</span><h1>${s.topic}</h1><p class="flash">${hint}</p><p>${s.hits} de 3 respuestas</p></div>${mine?.out ? "Estás fuera de esta ronda" : displayOnly ? "" : k ? "" : "Toca una letra y responde en voz alta"}<div class="row">${control}</div>${!k && mine && !mine.out ? button("Saltar tema · " + s.skips, "send('skip')", "small", s.skipped) : ""}${scores}<div class="row">${admin ? button("Cerrar partida", "if(confirm('¿Volver a la sala y borrar los puntos?'))send('reset')", "small") : ""}${button(muted ? "Activar sonido" : "Silenciar", "muted=!muted;render(view)", "small")}</div>`;
}
setupExtras();
