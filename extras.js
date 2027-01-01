const params = new URLSearchParams(location.search),
  tv = params.has("tv"),
  receiver = location.pathname.endsWith("/receiver.html");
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
  return `<label class="picker"><span id="${id}View"></span>📷 Elegir foto<input type="file" accept="image/*" onchange="readPhoto(this,'${id}')"></label> <button type="button" class="small" onclick="setPicture('${id}','')">Quitar foto</button>`;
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
function castHelp() {
  const d = $("#castInfo");
  d.innerHTML = `<h2>Enviar a la TV</h2>${window.PresentationRequest && !peer ? '<button onclick="projectRoom()">Abrir sala en otra pantalla</button><small id="projState">Para pantallas compatibles con presentaciones web. Para Chromecast usa los pasos de abajo.</small>' : ""}<p><b>Desde Android</b> · Abre la pantalla TV en Chrome. En Google Home elige tu Chromecast y pulsa «Enviar pantalla». Si aparece «Una sola aplicación», selecciona Chrome. Abre el mando en otro navegador, como Firefox. Comprueba que la tele sigue mostrando la sala y se actualiza.</p><p><b>Desde el ordenador</b> · Abre la pantalla TV en Chrome. En el menú ⋮ elige «Enviar, guardar y compartir» y después «Enviar». Selecciona tu tele y comparte la pestaña.</p><p><b>Con navegador en la tele</b> · Abre directamente el enlace TV y escanea el QR desde tu móvil.</p><small>Si duplicas toda la pantalla se verán tus letras. Usa otro dispositivo para emitir.</small><div class="row">${!peer ? '<a class="small" href="?tv">Pantalla TV</a>' : ""}<button onclick="this.closest('dialog').close()">Cerrar</button></div>`;
  d.showModal();
}
// ID de aplicación del Web Receiver de Google Cast. Dejar vacío hasta registrarlo.
const castId = "";
function sendTV() {
  if (castId && window.cast?.framework && window.chrome?.cast?.isAvailable) {
    cast.framework.CastContext.getInstance().requestSession().catch(castHelp);
    return;
  }
  castHelp();
}
function setupExtras() {
  document.body.insertAdjacentHTML(
    "beforeend",
    '<dialog id="profiles"></dialog><dialog id="castInfo"></dialog>',
  );
  if (receiver) {
    document.querySelector("header").hidden = true;
    window.cast.framework.CastReceiverContext.getInstance().start({
      disableIdleTimeout: true,
    });
    createRoom();
    return;
  }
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
      if (available)
        cast.framework.CastContext.getInstance().setOptions({
          receiverApplicationId: castId,
          autoJoinPolicy: chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED,
        });
    };
    let script = document.createElement("script");
    script.src =
      "https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1";
    document.head.append(script);
  }
  if (tv) createRoom();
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
