// Public display only. No private hands, identities for reconnection or individual votes.
const receiverContext = cast.framework.CastReceiverContext.getInstance();
const screenRoot = document.querySelector("main"),
  photos = new Map();
let current,
  roomCode = "",
  ends = 0,
  qrCode = "",
  ownerId;
function el(tag, caption, cls, parent) {
  const node = document.createElement(tag);
  node.textContent = caption || "";
  node.className = cls || "";
  parent.appendChild(node);
  return node;
}
function draw() {
  const s = current;
  if (!s) return;
  screenRoot.textContent = "";
  const panel = el(
    "section",
    "",
    s.phase === "lobby" ? "lobby" : "",
    screenRoot,
  );
  if (s.phase === "lobby") {
    const box = el("div", "", "box", panel);
    el("h2", "Escanea para jugar", "", box);
    if (qrCode) el("img", "", "qr", box).src = qrCode;
    el("div", roomCode, "code", box);
  }
  const content = el("div", "", "", panel);
  const board = el("div", "", "board", content);
  el(
    "span",
    s.mode + " · " + (s.phase === "lobby" ? s.pack : "Ronda " + s.round),
    "tag",
    board,
  );
  el(
    "h1",
    s.phase === "lobby"
      ? (s.quiz?"Al día":"¡Suelta la letra!")
      : s.phase === "play" || s.quiz
        ? s.topic
        : s.result,
    "",
    board,
  );
  el("p", s.info, "flash", board);
  if (ends) el("b", "", "timer", board);
  if (s.phase === "play") el("p", s.hits + " de 3 respuestas", "", board);
  if(s.quiz&&s.card){
    const grid=el("div","","qgrid",content)
    s.card.options.forEach((value,i)=>{
      const tile=el("div","","qoption opt"+i+(s.card.correct===i?" right":""),grid)
      el("b","ABCD"[i],"",tile);el("span",value,"",tile)
    })
    if(s.phase==="question")return
  }
  const scores = el("div", "", "players", content);
  s.players.forEach((p) => {
    const badge = el("span", "", p.off ? "off" : "", scores);
    if (photos.get(p.id)) el("img", "", "", badge).src = photos.get(p.id);
    else el("b", p.face, "", badge);
    badge.appendChild(document.createTextNode(" " + p.label));
  });
  tick();
}
function tick() {
  const node = document.querySelector(".timer");
  if (node)
    node.textContent =
      Math.max(0, Math.ceil((ends - Date.now()) / 1000)) + " s";
}
setInterval(tick, 120);
receiverContext.addCustomMessageListener(
  "urn:x-cast:es.modosofa.tablero",
  (e) => {
    let s = e.data;
    if (typeof s === "string") {
      try {
        s = JSON.parse(s);
      } catch {
        return;
      }
    }
    if (!s || !/^[A-Z2-9]{6}$/.test(s.room)) return;
    if (s.type === "photo") {
      if (e.senderId !== ownerId || roomCode !== s.room) return;
      if (
        typeof s.photo === "string" &&
        s.photo.length < 13500 &&
        /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(s.photo)
      )
        photos.set(s.id, s.photo);
      else photos.delete(s.id);
      draw();
      return;
    }
    if (
      s.type !== "board" ||
      !Array.isArray(s.players) ||
      s.players.length > 20
    )
      return;
    if (ownerId !== e.senderId || s.room !== roomCode) {
      ownerId = e.senderId;
      roomCode = s.room;
      photos.clear();
      qrCode = "";
      QRCode.toDataURL(new URL("./?s=" + s.room, location.href).href, {
        width: 410,
        margin: 3,
      }).then((url) => {
        if (roomCode === s.room) {
          qrCode = url;
          draw();
        }
      });
    }
    current = s;
    ends = s.ms ? Date.now() + s.ms : 0;
    draw();
  },
);
receiverContext.start({ disableIdleTimeout: true });
