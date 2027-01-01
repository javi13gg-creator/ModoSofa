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
 root.innerHTML=`<span class="tag">2 – 20 jugadores · Un móvil por persona</span><h1>¿A qué jugamos?</h1>
 <section class="gameMenu"><button onclick="createRoom()"><div class="artmark" aria-hidden="true"><b>A</b><b>M</b><b>Z</b></div><strong>¡Suelta la letra!</strong>Piensa rápido y vacía tu mano →</button>
 <button onclick="state.quiz=true;createRoom()"><div class="artmark" aria-hidden="true"><b>¿</b><b>✓</b><b>?</b></div><strong>Al día</strong>Burgos y cultura general · Dos niveles →</button></section>
 ${button('Unirme con código','joinForm()','primary')}`
}
const padVersion = 11;
function joinForm(code = "") {
  if (!code && params.has("mando")) {
    try {
      const rooms = Object.keys(sessionStorage).filter(k => /^ms3-[A-Z0-9]{6}$/.test(k));
      if (rooms.length === 1) code = rooms[0].slice(4);
    } catch {}
  }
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
  channels = new Map();
let state = { quiz:params.has("quiz"), total:10,seconds:20,level:"medium", phase: "lobby", mode: 0, pack: 0, round: 0 },
  hands = {},
  skips = new Set(),
  deadline = 0,
  lock,
  rev = 0;
const active = () => players.filter((p) => p.online && !p.out),
  groups = () => [...new Set(active().map((p) => p.group))],
  weight = (l) => ("BFHJUVZ".includes(l) ? 3 : "DGLNR".includes(l) ? 2 : 1),
  points = (a) => a.reduce((n, l) => n + weight(l), 0);
const api = "https://uljwhumngqrkdwqixuqq.supabase.co",
  publicKey = "sb_publishable_2JmZ2drUB2TbuY09ZDkZrQ_r4tLLUve";
function token() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0"),
  )
    .join("")
    .replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, "$1-$2-$3-$4-$5");
}
function transport(secret, code, side) {
  let socket,
    ready = false,
    busy = false,
    again = false,
    closed = false,
    timer,
    failures = 0,
    lastSync = 0;
  const call = async (op, body = {}, keepalive = false) => {
    const ctl = new AbortController(),
      timeout = setTimeout(() => ctl.abort(), 9000);
    try {
      const res = await fetch(api + "/rest/v1/rpc/modosofa_sync", {
        method: "POST",
        headers: { apikey: publicKey, "Content-Type": "application/json" },
        body: JSON.stringify({ op, room_id: code, secret, body }),
        signal: ctl.signal,
        keepalive,
        cache: "no-store",
      });
      if (!res.ok) throw Error("Supabase " + res.status);
      return await res.json();
    } finally {
      clearTimeout(timeout);
    }
  };
  async function wake() {
    if (closed) return;
    if (busy) {
      again = true;
      return;
    }
    busy = true;
    clearTimeout(timer);
    try {
      await service.poll();
      failures = 0;
    } catch (e) {
      if (++failures === 2) say("Reconectando con la sala…");
    } finally {
      busy = false;
      lastSync = now();
      if (!closed)
        timer = setTimeout(
          wake,
          again
            ? 15
            : failures
              ? 1600
              : ready
                ? side === "host"
                  ? ((lock && !lock.paused) || state.phase==="question" ? 450 : 1200)
                  : (["play","question","solution"].includes(view?.phase) ? 1100 : 3700)
                : side === "host"
                  ? 510
                  : 820,
        );
      again = false;
    }
  }
  function resume() {
    if (!document.hidden) wake();
  }
  const service = {
    call,
    wake,
    start(signal) {
      document.addEventListener("visibilitychange", resume);
      try {
        socket = new RealtimeClient(
          api.replace("https:", "wss:") + "/realtime/v1",
          { params: { apikey: publicKey } },
        );
        socket
          .channel("ms-" + signal + "-" + side)
          .on("broadcast", { event: "sync" }, () => {
            if (now() - lastSync > 45) wake();
            else setTimeout(wake, 50);
          })
          .subscribe((status) => {
            ready = status === "SUBSCRIBED";
            if (ready) wake();
          });
      } catch {
        ready = false;
      }
      wake();
    },
    stop() {
      closed = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", resume);
      socket?.disconnect();
    },
  };
  return service;
}
let pending = {},
  writing = false,
  delayed;
function stage(key, msg) {
  pending[key] = msg;
  clearTimeout(delayed);
  delayed = setTimeout(flush, 5);
}
async function flush() {
  if (writing || !Object.keys(pending).length) return;
  let batch = pending;
  pending = {};
  writing = true;
  try {
    const reply = await peer.call("publish", batch);
    if (reply.error) throw Error(reply.error);
  } catch {
    pending = { ...batch, ...pending };
    say("Reintentando envío a los mandos…");
    await new Promise((r) => setTimeout(r, 1100));
  } finally {
    writing = false;
    if (Object.keys(pending).length) flush();
  }
}
function receive(token, msg) {
  if (!msg || typeof msg !== "object") return;
  let p = players.find((p) => p.key === token);
  if (msg.type !== "join") {
    if (p?.online) action(p, msg);
    return;
  }
  let name = String(msg.name || "")
    .trim()
    .slice(0, 16);
  if (!p) {
    if (state.phase !== "lobby")
      return stage(token, {
        error: "La partida ya ha empezado. Espera a que vuelvan a la sala.",
      });
    if (players.length >= 20)
      return stage(token, {
        error: "Se ha alcanzado el límite de 20 jugadores.",
      });
    if (!name || players.some((x) => normalized(x.name) === normalized(name)))
      return stage(token, { error: "Ese nombre ya está en uso. Elige otro." });
    p = {
      id: ++rev,
      key: token,
      name,
      face: (Number.isInteger(msg.icon) && faces[msg.icon]) || faces[0],
      photo: validPhoto(msg.photo) || roster.get(normalized(name))?.photo || "",
      score: 0,
    };
    players.push(p);
  } else if (validPhoto(msg.photo)) p.photo = msg.photo;
  p.online = true;
  channels.set(p.id, { open: true, send: (m) => stage(token, m) });
  sync();
}
async function createRoom() {
  unlock();
  host = true;
  document.addEventListener("pointerdown", unlock, { once: true });
  root.innerHTML = "<h2>Abriendo sala…</h2>";
  room = Array.from({ length: 6 }, () =>
    pick("ABCDEFGHJKLMNPQRSTUVWXYZ23456789"),
  ).join("");
  peer = transport(token(), room, "host");
  let ack = 0;
  peer.poll = async () => {
    const batch = await peer.call("host", { ack });
    if (batch.error) {
      peer.stop();
      root.innerHTML =
        "<h2>Sala caducada</h2>" +
        button("Abrir otra sala", "location.reload()");
      return;
    }
    let changes = false;
    for (const p of [...players]) {
      if (p === castPlayer || batch.online.includes(p.key) || !p.online)
        continue;
      p.online = false;
      channels.delete(p.id);
      changes = true;
      if (state.phase === "lobby") players.splice(players.indexOf(p), 1);
    }
    for (const evt of batch.events) {
      if (evt.id <= ack) continue;
      ack = evt.id;
      receive(evt.token, evt.msg);
    }
    if (changes) sync();
  };
  try {
    const result = await peer.call("create");
    qr = await QRCode.toDataURL(
      new URL("./?s=" + room + "&v=" + padVersion, location.href).href,
      { width: 410, margin: 3 },
    );
    sync();
    peer.start(result.signal);
    window.addEventListener("pagehide", (e) => {
      if (!e.persisted) peer.call("close", {}, true).catch(() => {});
    });
  } catch (e) {
    root.innerHTML =
      "<h2>No se pudo abrir la sala</h2><p>" +
      esc(e.message) +
      "</p>" +
      button("Reintentar", "location.reload()");
  }
}
async function join(e) {
  e.preventDefault();
  if (photoBusy) return say("Espera a que se procese la foto.");
  unlock();
  room = $("#code").value.toUpperCase();
  let name = $("#name").value.trim();
  if (!name) return say("Escribe tu nombre");
  let key = token();
  try {
    key = sessionStorage["ms3-" + room] ??= key;
  } catch {}
  let client = transport(key, room, "pads"),
    version = -1,
    entered = false;
  peer = client;
  root.innerHTML =
    '<section class="box"><h2>Entrando en ' +
    room +
    '…</h2><p>Esperando a la pantalla de la sala</p><button id="cancelJoin">Cancelar</button></section>';
  const timeout = setTimeout(
    () =>
      stop(
        "La pantalla no ha confirmado tu entrada. Comprueba que la tablet ha abierto una sala nueva.",
      ),
    20000,
  );
  function stop(error) {
    if (peer !== client) return;
    clearTimeout(timeout);
    client.stop();
    peer = null;
    link = null;
    $("#profiles").close();
    joinForm(room);
    $("#name").value = name;
    if (error) {
      const p = document.createElement("p");
      p.textContent = error;
      root.querySelector("h2").after(p);
    }
  }
  $("#cancelJoin").onclick = () => stop();
  client.poll = async () => {
    const reply = await client.call("read", { version });
    if (peer !== client) return;
    if (reply.error) return stop(reply.error);
    if (!reply.state) return;
    if (reply.state.error) return stop(reply.state.error);
    clearTimeout(timeout);
    entered = true;
    version = reply.version;
    if (reply.state.minPadVersion > padVersion) {
      const url = new URL("./", location.href);
      url.searchParams.set("s", room);
      url.searchParams.set("v", reply.state.minPadVersion);
      stop("Actualiza el mando para continuar con tu jugador.");
      const update = document.createElement("button");
      update.type = "button";
      update.textContent = "Actualizar mando";
      update.onclick = () => location.replace(url.href);
      root.querySelector("p").after(update);
      return;
    }
    render(reply.state);
  };
  link = {
    open: true,
    async send(msg) {
      try {
        const r = await client.call("send", msg);
        if (r.error) stop(r.error);
        else setTimeout(client.wake, 270);
      } catch {
        say("No se pudo enviar. Vuelve a pulsar.");
      }
    },
  };
  try {
    const reply = await client.call("join", {
      type: "join",
      name,
      icon,
      photo: selectedPhoto,
    });
    if (peer !== client) return;
    if (reply.error) return stop(reply.error);
    client.start(reply.signal);
  } catch (err) {
    stop("No se pudo contactar con Supabase. " + err.message);
  }
}
function sync() {
  let all = players.map(({ key, ...p }) => ({
    ...p,
    count: hands[p.group]?.length,
  }));
  let base = {
    ...state,
    // Older letter-only clients show result for every unknown phase.
    ...(state.quiz ? {
      minPadVersion: 6,
      result: "Para jugar a Al día, recarga esta pestaña y entra con el mismo código y nombre."
    } : {}),
    all,
    admin: castPlayer?.id ?? active()[0]?.id,
    now: now(),
    deadline,
    lock,
    skips: skips.size,
  };
  broadcastTV(base);
  render({
    ...base,
    profiles: [...roster.values()],
    ...(castPlayer
      ? {
          you: castPlayer.id,
          ...(state.quiz ? quizPrivate(castPlayer.id):{}),
          hand: hands[castPlayer.group] || [],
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
        ...(state.quiz ? quizPrivate(p.id):{}),
        hand: hands[p.group] || [],
        skipped: skips.has(p.id),
      });
}
function send(type, value) {
  if (host) action(castPlayer, { type, value, epoch: view.epoch });
  else if (link?.open) {
    if (type === "challenge") say("Enviando impugnación…");
    link.send({ type, value, epoch: view.epoch });
  }
}
function letter() {
  return pick(
    state.pack === 2 ? "ACMPSLT" : "AABCCDEFFGHIJLLMMNNOOPPRRSSTTUVZ",
  );
}
function theme() {
  state.topic = nextTopic(state.pack);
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
  delete state.card; delete state.topic; delete state.result;
  state.epoch=++rev;state.round=0;
  if(typeof choices!=="undefined")choices.clear();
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
  state.epoch = ++rev;
  if (!h.length || (deadline && now() >= deadline)) finish();
  else if (state.hits === 3) theme();
}
function action(p, { type, value, epoch }) {
  let admin = !p || (castPlayer || active()[0]) === p;
  if (type === "profile" && admin && state.phase === "lobby")
    return editRoster(value);
  if(type==="game"&&admin&&state.phase==="lobby"&&typeof value==="boolean"){
    state.quiz=value;sync();return;
  }
  if(state.quiz&&type!=="reset"){
    if(type==="quizconfig"&&admin&&state.phase==="lobby"&&Array.isArray(value)&&quizLengths.includes(value[0])&&quizTimes.includes(value[1])){
      if (value.length > 2 && !["medium","easy"].includes(value[2])) return;
      [state.total,state.seconds]=value;
      if (value.length > 2) state.level=value[2];
      sync();return;
    }
    quizAction(p,type,value,epoch,admin);return;
  }
  if (type === "resume" && admin && lock?.paused && epoch === state.epoch) {
    if (state.mode === 1) deadline = now() + lock.remaining;
    lock = null;
    state.event = "";
    state.epoch = ++rev;
    sync();
    return;
  }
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
        until: now() + 4000,
        paused: false,
      };
      state.epoch = ++rev;
    } else if (!lock && type === "skip") {
      skips.add(p.id);
      if (skips.size > active().length / 2) theme();
    } else if (lock && !lock.paused && now() <= lock.until) {
      if (type === "pass" && lock.id === p.id) resolvePlay(true);
      else if (lock.group !== p.group && (type === "challenge" || (type === "vote" && value === false))) {
        // The letter stays reserved in the hand until resolvePlay accepts it.
        // Cancel without touching the hand, hit count, theme or scores.
        lock.paused = true;
        lock.remaining = Math.max(0, deadline - now());
        lock.until = 0;
        deadline = 0;
        state.epoch = ++rev;
      } else return;
    } else return;
  } else return;
  sync();
}
setInterval(() => {
  if(host&&state.phase==="question"&&now()>=deadline){revealQuiz();sync()}
  if (host && state.phase === "play") {
    if (lock && !lock.paused && now() >= lock.until) {
      resolvePlay(false);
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
  if (s.lock?.paused && !view?.lock?.paused) {
    clearTimeout(toast);
    $("#notice").textContent = "";
    beep(180);
  }
  if (view?.lock && !view.lock.paused && !s.lock) beep(s.event?.includes("rechazada") ? 180 : 820);
  if (!host)
    for (let person of s.all) {
      if ("photo" in person)
        portraitCache.set(person.id, validPhoto(person.photo));
      person.photo = portraitCache.get(person.id) || "";
    }
  if(s.quiz&&(s.epoch!==view?.epoch||s.choice!=null)){
    newsWaiting=false;
    if(s.phase==="solution"&&s.epoch!==view?.epoch)beep(s.earned===0?210:840);
  }
  if (view !== s) offset = s.now - now();
  view = s;
  showSaved();
  if (s.phase !== "lobby" && $("#profiles").open) $("#profiles").close();
  let displayOnly = host && !castPlayer,
    mine = s.all.find((p) => p.id === s.you),
    admin = displayOnly || s.admin === s.you,
    n = s.all.filter((p) => p.online && !p.out).length;
  if(s.quiz&&s.phase!=="lobby"){quizView(s,admin);return}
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
    root.innerHTML = `<section class="${displayOnly ? "lobby" : ""}">${displayOnly ? `<div class="box"><h2>Escanea para jugar</h2><img class="qr" src="${qr}" alt="QR para entrar"><div class="code">${room}</div>Un móvil por jugador</div>` : ""}<div><span class="tag">${displayOnly ? (s.quiz?"Al día · En familia":"¡Suelta la letra!") : "Sala " + room}</span><h2>${n ? "Jugadores · " + n + "/20" : "Esperando jugadores…"}</h2>${scores}${admin && !displayOnly ? button("＋ Jugadores con foto", "manage()", "small") : ""}<div style="max-width:420px;margin:auto"><label>Juego<select id="gameType" ${admin?'':'disabled'} onchange="send('game',this.value==='quiz')"><option value="letters" ${s.quiz?'':'selected'}>¡Suelta la letra!</option><option value="quiz" ${s.quiz?'selected':''}>Al día · En familia</option></select></label>${s.quiz?quizSettings(s,admin):`<label>Temas${select("pack", ["Familia", "Amigos", "Infantil"], s.pack)}</label><label>Modo${select("mode", modes, s.mode)}</label><p>${rulesText[s.mode]}</p>`}<br>${admin ? button(n < 2 ? "Faltan " + (2 - n) + " para empezar" : "Empezar partida →", "send('start')", "primary", n < 2) : "Espera a que empiece la partida."}</div></div></section>`;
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
  if (k?.paused) {
    hint = `⏸ Pausa · Respuesta impugnada<br>${esc(k.name)} recupera la ${esc(k.l)}`;
    control = admin ? button("Reanudar partida", "send('resume')", "primary")
      : "La partida se reanuda desde la tablet o el mando de gestión.";
    if (mine && !mine.out) control += '<div class="row" style="width:100%">' +
      s.hand.map(l => button(l, "", "letter", true)).join("") + '</div>';
  } else if (k) {
    hint = `${esc(k.name)} · ${k.l} · ¡Responde! ${clock}`;
    if (mine && !mine.out) {
      if (k.id === mine.id) control = button("Paso · +1 letra", "send('pass')");
      else if (k.group === mine.group) control = "Responde tu equipo";
      else control = button("Impugnar", "send('challenge')", "primary");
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
