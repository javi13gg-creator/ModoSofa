const params = new URLSearchParams(location.search),
  tv = params.has("tv") || params.has("quiz");
const roster = new Map(),
  portraitCache = new Map();
let selectedPhoto = "",
  pendingPhoto = "",
  photoBusy = 0;
function validPhoto(v) {
  return typeof v === "string" &&
    v.length < 13500 &&
    /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(v)
    ? v
    : "";
}
function portrait(v) {
  return validPhoto(v) ? '<img alt="" class="portrait" src="' + v + '">' : "";
}
function photoControl(id) {
  const facing = id === "self" ? "user" : "environment";
  return `<div role="group" aria-label="Foto del jugador">
    <label class="picker">📷 Hacer foto<input type="file" accept="image/*" capture="${facing}" onchange="readPhoto(this,'${id}')"></label>
    <label class="picker" style="background:white">🖼️ Galería<input type="file" accept="image/*" onchange="readPhoto(this,'${id}')"></label>
    <div><span id="${id}View"></span><button type="button" class="small" onclick="setPicture('${id}','')">Quitar foto</button></div>
  </div>`;
}
function setPicture(id, v) {
  if (id === "self") selectedPhoto = v;
  else pendingPhoto = v;
  let el = $("#" + id + "View");
  if (el) el.innerHTML = portrait(v);
}
async function readPhoto(input, id) {
  let file = input.files[0];
  if (!file) return;
  photoBusy++;
  try {
    let bitmap = await createImageBitmap(file),
      size = Math.min(bitmap.width, bitmap.height);
    let canvas = document.createElement("canvas");
    canvas.width = canvas.height = 96;
    canvas
      .getContext("2d")
      .drawImage(
        bitmap,
        (bitmap.width - size) / 2,
        (bitmap.height - size) / 2,
        size,
        size,
        0,
        0,
        96,
        96,
      );
    bitmap.close();
    let v = canvas.toDataURL("image/jpeg", 0.72);
    if (!validPhoto(v)) throw Error();
    setPicture(id, v);
  } catch {
    say("Prueba con una imagen JPG o PNG.");
  } finally {
    photoBusy--;
    input.value = "";
  }
}
const normalized = (n) => n.trim().toLowerCase();
function manage() {
  let dlg = $("#profiles");
  pendingPhoto = "";
  dlg.innerHTML = `<h2>Jugadores con foto</h2><p>Prepara sus nombres y fotos. Cada persona entra con ese nombre desde su móvil. Si ya está en la sala, se actualizará su foto.</p><form onsubmit="savePlayer(event)"><input id="guest" placeholder="Nombre del jugador" required maxlength="16">${photoControl("guest")}<p><button class="primary">Guardar jugador</button></p></form><div id="saved"></div><small>Las fotos se comparten con la sala durante la sesión.</small><button onclick="this.closest('dialog').close()">Cerrar</button>`;
  showSaved();
  dlg.showModal();
}
function savePlayer(e) {
  e.preventDefault();
  if (photoBusy) return say("Espera a que se procese la foto.");
  let name = $("#guest").value.trim();
  if (!name) return;
  send("profile", { name, photo: pendingPhoto });
  $("#guest").value = "";
  setPicture("guest", "");
}
function showSaved() {
  if (!$("#saved")) return;
  $("#saved").innerHTML = (view?.profiles || [])
    .map(
      (v, i) =>
        `<div class="row">${portrait(v.photo)} ${esc(v.name)} ${button("Eliminar", "removeGuest(" + i + ")", "small")}</div>`,
    )
    .join("");
}
function removeGuest(i) {
  send("profile", { name: view.profiles[i].name, remove: true });
}
function editRoster(value) {
  if (typeof value?.name !== "string") return;
  let name = value.name.trim().slice(0, 16),
    key = normalized(name),
    photo = validPhoto(value.photo);
  if (!key || (!roster.has(key) && roster.size >= 20)) return;
  if (value.remove) roster.delete(key);
  else roster.set(key, { name, photo });
  let person = players.find((p) => normalized(p.name) === key);
  if (person) person.photo = value.remove ? "" : photo;
  sync();
}
const castNamespace = "urn:x-cast:es.modosofa.tablero";
let castId = "";
try {
  castId = localStorage.getItem("modosofa.castId") || "";
} catch {}
let castPlayer = null,
  castContext,
  castSession,
  photosSent = new Map(),
  wake;
function castHelp() {
  const d = $("#castInfo");
  d.innerHTML = `<h2>Chromecast</h2><p>${castId ? "Receptor configurado · " + esc(castId) : "Falta registrar el receptor en Google Cast. Esta opción no duplica tu pantalla."}</p>
 ${castId ? '<p id="castStatus">Abre esta página en Chrome y conecta el móvil a la misma wifi del Chromecast.</p>' : ""}
 <details ${castId ? "" : "open"}><summary>Configurar receptor</summary>
 <p>En la <a style="display:inline;font-size:1em;text-decoration:underline" target="_blank" rel="noopener" href="https://cast.google.com/publish/">consola de Google Cast</a> registra un Custom Web Receiver con esta URL. Si aún no tienes cuenta, el alta cuesta 5 USD.</p>
 <input readonly aria-label="URL del receptor" onclick="this.select()" value="${new URL("./receiver.html", location.href).href}">
 <p>Para pruebas añade tu Chromecast en Devices. Guarda aquí el App ID de ModoSofá. Solo se guarda en este navegador.</p>
 <input id="appCode" placeholder="App ID de 8 caracteres" maxlength="8" value="${esc(castId)}">
 <button onclick="saveCast()">Guardar y recargar</button></details>
 <p>Una vez activado, pulsa Enviar a TV y elige tu Chromecast. Mantén este mando abierto durante la partida.</p>
 ${window.PresentationRequest && !peer ? '<button onclick="projectRoom()">Otra pantalla compatible</button><small id="projState"></small>' : ""}
 <button onclick="this.closest('dialog').close()">Cerrar</button>`;
  d.showModal();
}
function saveCast() {
  $("#appCode").setCustomValidity("");
  const id = $("#appCode").value.trim().toUpperCase();
  if (id && !/^[A-F0-9]{8}$/.test(id))
    return (
      $("#appCode").setCustomValidity(
        "Se necesitan 8 caracteres hexadecimales.",
      ) || $("#appCode").reportValidity()
    );
  if (peer && !confirm("Recargar cerrará la partida. ¿Continuar?")) return;
  if (id) localStorage.setItem("modosofa.castId", id);
  else localStorage.removeItem("modosofa.castId");
  location.replace("./?cast");
}
function sendTV() {
  if (!castContext) return castHelp();
  if (peer && !castPlayer && !host)
    return say("Lanza la sala desde el móvil que va a organizar la partida.");
  if (castSession) {
    if (confirm("¿Dejar de enviar el tablero a la televisión?"))
      castContext.endCurrentSession(true);
    return;
  }
  unlock();
  castContext
    .requestSession()
    .then(bindSession)
    .catch(() =>
      say(
        "No se inició el envío. Comprueba el Chromecast o vuelve a elegirlo.",
      ),
    );
}
async function keepScreen() {
  try {
    if (!wake || wake.released)
      wake = await navigator.wakeLock?.request("screen");
  } catch {}
}
function bindSession() {
  let session = castContext.getCurrentSession();
  if (!session || session === castSession) return;
  castSession = session;
  photosSent.clear();
  keepScreen();
  $(".castBtn").classList.add("picked");
  $(".castBtn").setAttribute("aria-label", "Desconectar Chromecast");
  if (host) {
    if (qr) sync();
    return;
  }
  if (peer) return;
  let name = $("#name")?.value.trim() || "";
  root.innerHTML = `<form class="box" onsubmit="startCast(event)"><span class="tag">Chromecast conectado</span><h2>Tu mando privado</h2><label>Tu nombre<input id="name" maxlength="16" required></label>${photoControl("self")}<p><button class="primary">Crear sala y jugar</button></p></form>`;
  $("#name").value = name;
  setPicture("self", selectedPhoto);
}
function startCast(e) {
  e.preventDefault();
  let name = $("#name").value.trim();
  if (!castSession) return sendTV();
  if (!name || photoBusy) return say("Completa tu nombre y espera a la foto.");
  castPlayer = {
    id: ++rev,
    name,
    photo: selectedPhoto,
    face: faces[icon],
    online: true,
    score: 0,
  };
  players.push(castPlayer);
  createRoom();
}
function installCast() {
  castContext = cast.framework.CastContext.getInstance();
  castContext.addEventListener(
    cast.framework.CastContextEventType.SESSION_STATE_CHANGED,
    (e) => {
      const states = cast.framework.SessionState;
      if (
        [states.SESSION_STARTED, states.SESSION_RESUMED].includes(
          e.sessionState,
        )
      )
        bindSession();
      if (e.sessionState === states.SESSION_ENDED) {
        castSession = null;
        wake?.release();
        $(".castBtn").classList.remove("picked");
        $(".castBtn").setAttribute("aria-label", "Enviar a TV con Chromecast");
        if (!peer) joinForm();
        else say("TV desconectada. Pulsa Enviar a TV para volver.");
      }
    },
  );
  castContext.setOptions({
    receiverApplicationId: castId,
    autoJoinPolicy: chrome.cast.AutoJoinPolicy.TAB_AND_ORIGIN_SCOPED,
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && castSession) {
      keepScreen();
      photosSent.clear();
      if (host && qr) sync();
    }
  });
}
function broadcastTV(s) {
  if (!castSession) return;
  const k = s.lock,
    playing = s.phase === "play",
    lobby = s.phase === "lobby";
  const board = {
    type: "board",
    room,
    phase: s.phase,
    round: s.round,
    mode: modes[s.mode],
    pack: ["Familia", "Amigos", "Infantil"][s.pack],
    topic: s.topic,
    result: s.result,
    hits: s.hits,
    info: lobby
      ? s.all.length + " de 20 jugadores"
      : !playing
        ? "Gana la puntuación más baja"
        : k
          ? k.paused
            ? "Pausa · Respuesta impugnada · " + k.name + " recupera la " + k.l
            : k.name + " · " + k.l + " · ¡Responde!"
          : s.event || "¡Piensa rápido!",
    ms: playing ? Math.max(0, (k?.until || s.deadline) - now()) : 0,
    players: [...s.all]
      .sort((a, b) => a.score - b.score)
      .map((p) => ({
        id: p.id,
        face: p.face,
        off: !p.online || p.out,
        label:
          p.name +
          (!p.online
            ? " · sin conexión"
            : p.out
              ? " · fuera"
              : lobby
                ? ""
                : (s.mode === 3 ? (p.group ? " 🟠" : " 🔵") : "") +
                  (playing
                    ? " · " +
                      p.count +
                      " 🃏" +
                      (s.mode === 2 ? " · " + p.score + " pts" : "")
                    : " · " + p.score + " pts")),
      })),
  };
  if(s.quiz){
    board.quiz=true;board.mode="Al día";board.pack="Actualidad";board.players.reverse()
    if(!lobby){
      board.card=s.card;board.total=s.total
      board.topic=s.card?.question||"Clasificación final"
      board.info=s.phase==="question"?s.card.received+" de "+s.all.length+" respuestas":s.phase==="solution"?"Correcta · "+"ABCD"[s.card.correct]+" · "+s.card.options[s.card.correct]:"Más puntos gana"
      board.ms=s.phase==="question"?Math.max(0,s.deadline-now()):0
    }
  }
  castSession
    .sendMessage(castNamespace, board)
    .catch(() =>
      say("No se ha podido actualizar la TV. Reconecta Chromecast."),
    );
  for (let p of s.all) {
    const photo = validPhoto(p.photo);
    if ((photosSent.get(p.id) || "") === photo) continue;
    photosSent.set(p.id, photo);
    castSession
      .sendMessage(castNamespace, { type: "photo", room, id: p.id, photo })
      .catch(() => photosSent.delete(p.id));
  }
}
function setupExtras() {
  document.body.insertAdjacentHTML(
    "beforeend",
    '<dialog id="profiles"></dialog><dialog id="castInfo"></dialog>',
  );
  document
    .querySelector("nav")
    .insertAdjacentHTML(
      "afterbegin",
      button(
        '<svg width="23" height="19" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7V2H22V18H14M1 10Q10 10 10 19M1 14Q6 14 6 19M1 18H3"/></svg><span class="castlabel"> Enviar a TV</span>',
        "sendTV()",
        "castBtn",
      ),
    );
  $(".castBtn").setAttribute("aria-label", "Enviar a TV con Chromecast");
  if (castId) {
    window.__onGCastApiAvailable = (available) => {
      if (available) installCast();
    };
    let script = document.createElement("script");
    script.src =
      "https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1";
    document.head.append(script);
  }
  if (params.has("cast")) {
    root.innerHTML=`<section class="box"><span class="tag">ModoSofá</span><h2>Jugar con Chromecast</h2><p>Elige tu tele. Después escribe tu nombre para crear una sala y jugar con este móvil.</p><div class="row"><button class="primary" onclick="sendTV()">Enviar a TV</button><button onclick="castHelp()">Configurar</button></div><small>La tele mostrará el QR y el tablero. Tu mando se queda aquí.</small></section>`;
    if (!castId) castHelp();
  } else if (params.has("configcast")) {
    joinForm();
    castHelp();
  } else if (tv) createRoom();
  else if (params.has("gestion") || params.has("mando")) joinForm();
  else if (/^[A-Z0-9]{6}$/.test(params.get("s") || ""))
    joinForm(params.get("s"));
  else home();
}
let presentation;
async function projectRoom() {
  try {
    let request = new PresentationRequest(new URL("./?tv", location.href).href);
    presentation = await request.start();
    $("#castInfo").close();
    joinForm();
  } catch {
    $("#projState").textContent =
      "No se ha abierto una pantalla. Para Chromecast sigue los pasos de abajo.";
  }
}
