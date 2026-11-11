// datos.js — Persona A
// Único módulo que toca localStorage. Contrato en docs/03-MODELO-DATOS.md (versión 2).

var CLAVE_REPORTES = "campusRescue.reportes";
var CLAVE_NOTIFICACIONES = "campusRescue.notificaciones";
var CLAVE_SESION = "campusRescue.sesion";

// ---------- Datos de ejemplo (todos ficticios) ----------
// Son funciones para entregar siempre una copia nueva.

function semilla() {
  return [
    { id: 1, tipo: "encontrado", nombre: "Mochila negra", categoria: "Bolsos y mochilas",
      descripcion: "Mochila negra con un llavero rojo y cuadernos adentro.",
      ubicacion: "Biblioteca", fecha: "2026-11-09", contacto: "oficina", telefono: "6040000000",
      custodia: "Estantería", autor: "oficina", estado: "activo",
      fechaResolucion: null, reclamo: null },
    { id: 2, tipo: "perdido", nombre: "Calculadora científica", categoria: "Tecnología",
      descripcion: "Calculadora gris con una calcomanía de estrella atrás.",
      ubicacion: "Salones", fecha: "2026-11-10", contacto: "matefan", telefono: "3000000001",
      custodia: "", autor: "matefan", estado: "activo",
      fechaResolucion: null, reclamo: null },
    { id: 3, tipo: "encontrado", nombre: "Llaves con llavero azul", categoria: "Llaves",
      descripcion: "Tres llaves y un llavero azul en forma de balón.",
      ubicacion: "Cafetería", fecha: "2026-11-10", contacto: "oficina", telefono: "6040000000",
      custodia: "Mostrador de la oficina", autor: "oficina", estado: "activo",
      fechaResolucion: null, reclamo: null },
    { id: 4, tipo: "perdido", nombre: "Casco de moto rojo", categoria: "Cascos",
      descripcion: "Casco rojo talla M con visor transparente.",
      ubicacion: "Parqueadero", fecha: "2026-11-08", contacto: "motero", telefono: "3000000002",
      custodia: "", autor: "motero", estado: "activo",
      fechaResolucion: null, reclamo: null },
    { id: 5, tipo: "encontrado", nombre: "Carné estudiantil", categoria: "Documentos",
      descripcion: "Carné a nombre de un estudiante ficticio de Sistemas.",
      ubicacion: "Laboratorios", fecha: "2026-11-07", contacto: "oficina", telefono: "6040000000",
      custodia: "Caja de seguridad", autor: "oficina", estado: "devuelto",
      fechaResolucion: "2026-11-09",
      reclamo: { usuario: "sofiar", fecha: "2026-11-08", estado: "aprobado", codigo: "4821", aprobadoPor: "oficina" },
      cerradoPor: "oficina" },
    { id: 6, tipo: "perdido", nombre: "Buzo gris con capucha", categoria: "Ropa y accesorios",
      descripcion: "Buzo gris talla L con un logo pequeño en el pecho.",
      ubicacion: "Zonas deportivas", fecha: "2026-11-06", contacto: "corredor", telefono: "3000000003",
      custodia: "", autor: "corredor", estado: "devuelto",
      fechaResolucion: "2026-11-08", reclamo: null },
    { id: 7, tipo: "encontrado", nombre: "Billetera café", categoria: "Billeteras o carteras",
      descripcion: "Billetera de cuero café, sin dinero, con una foto.",
      ubicacion: "Portería", fecha: "2026-11-10", contacto: "oficina", telefono: "6040000000",
      custodia: "Caja de seguridad", autor: "oficina", estado: "activo",
      fechaResolucion: null, reclamo: null },
    { id: 8, tipo: "encontrado", nombre: "Calculadora gris", categoria: "Tecnología",
      descripcion: "Calculadora científica gris encontrada en un pupitre.",
      ubicacion: "Salones", fecha: "2026-11-10", contacto: "oficina", telefono: "6040000000",
      custodia: "Mostrador de la oficina", autor: "oficina", estado: "activo",
      fechaResolucion: null, reclamo: null },
    // Ejemplos con foto (las fotos están en js/fotos-ejemplo.js, ya reducidas a 400 px)
    { id: 9, tipo: "encontrado", nombre: "Mochila azul", categoria: "Bolsos y mochilas",
      descripcion: "Mochila azul marino con el bolsillo frontal abierto, olvidada sobre una banca de concreto.",
      ubicacion: "Zonas deportivas", fecha: "2026-11-10", contacto: "oficina", telefono: "6040000000",
      custodia: "Estantería", autor: "oficina", estado: "activo",
      fechaResolucion: null, reclamo: null, foto: FOTOS_EJEMPLO.mochila },
    { id: 10, tipo: "perdido", nombre: "Llaves con llavero verde", categoria: "Llaves",
      descripcion: "Cinco llaves con un llavero de tela verde, olvidadas sobre una mesa de madera.",
      ubicacion: "Cafetería", fecha: "2026-11-10", contacto: "lector", telefono: "3000000004",
      custodia: "", autor: "lector", estado: "activo",
      fechaResolucion: null, reclamo: null, foto: FOTOS_EJEMPLO.llaves },
    { id: 11, tipo: "encontrado", nombre: "Cuaderno rojo con esfero", categoria: "Otro",
      descripcion: "Cuaderno de espiral con tapa roja y un esfero negro encima, encontrado en un escritorio.",
      ubicacion: "Salones", fecha: "2026-11-09", contacto: "oficina", telefono: "6040000000",
      custodia: "Mostrador de la oficina", autor: "oficina", estado: "activo",
      fechaResolucion: null, reclamo: null, foto: FOTOS_EJEMPLO.cuaderno },
    { id: 12, tipo: "perdido", nombre: "Botella metálica gris", categoria: "Otro",
      descripcion: "Botella térmica gris con tapa plateada y un logo grabado, dejada sobre una mesa.",
      ubicacion: "Biblioteca", fecha: "2026-11-09", contacto: "sofiar", telefono: "3000000005",
      custodia: "", autor: "sofiar", estado: "activo",
      fechaResolucion: null, reclamo: null, foto: FOTOS_EJEMPLO.botella }
  ];
}

function semillaNotificaciones() {
  return [
    { id: 1, para: "rol:administrador",
      mensaje: "Nuevo objeto perdido reportado: Casco de moto rojo (motero).",
      fecha: "2026-11-08 10:15", leida: false, reporteId: 4 },
    { id: 2, para: "matefan",
      mensaje: "Apareció un objeto que coincide con tu reporte: Calculadora gris (Tecnología).",
      fecha: "2026-11-10 16:40", leida: false, reporteId: 8 }
  ];
}

// ---------- Ayudas internas ----------

// Lee una clave. Devuelve undefined si localStorage no está disponible y null si la clave no existe.
function leerClave(clave) {
  try {
    return localStorage.getItem(clave);
  } catch (e) {
    return undefined;
  }
}

function escribirClave(clave, valor) {
  // Devuelve true si se guardó y false si no (sin espacio o sin permiso). La app no se rompe.
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    recordarFirma();
    return true;
  } catch (e) {
    return false;
  }
}

// ---------- Aviso de cambios hechos en otra pestaña ----------
// Cada segundo se compara lo guardado con lo último que vio esta pestaña.
// Si otra pestaña cambió los reportes o las notificaciones, se lanza el evento "storage"
// en esta ventana, que es el que la pantalla (ui.js) escucha para repintarse.
// Se hace así porque, al abrir el archivo con doble clic, el navegador no siempre
// avisa solo de los cambios entre pestañas.

var firmaDatos = null;

function calcularFirma() {
  return String(leerClave(CLAVE_REPORTES)) + "|" + String(leerClave(CLAVE_NOTIFICACIONES));
}

// Anota el estado actual como "ya visto" (se llama tras cada guardado propio).
function recordarFirma() {
  firmaDatos = calcularFirma();
}

function revisarCambiosExternos() {
  var actual = calcularFirma();
  if (actual !== firmaDatos) {
    firmaDatos = actual;
    window.dispatchEvent(new Event("storage"));
  }
}

if (typeof window !== "undefined") {
  recordarFirma();
  // Si el navegador sí avisa, se anota para no repintar dos veces.
  window.addEventListener("storage", function (evento) {
    if (evento.isTrusted) {
      recordarFirma();
    }
  });
  setInterval(revisarCambiosExternos, 1000);
}

// Convierte el texto guardado en una lista de objetos con id numérico (descarta lo dañado).
function listaDesdeTexto(texto) {
  try {
    var lista = JSON.parse(texto);
    if (!Array.isArray(lista)) {
      return [];
    }
    return lista.filter(function (x) {
      return x !== null && typeof x === "object" && typeof x.id === "number";
    });
  } catch (e) {
    return [];
  }
}

// Completa los campos nuevos en reportes guardados con la versión anterior.
function completarReporte(r) {
  if (typeof r.autor !== "string") {
    r.autor = typeof r.contacto === "string" ? r.contacto : "";
  }
  if (typeof r.custodia !== "string") {
    r.custodia = "";
  }
  if (typeof r.telefono !== "string") {
    r.telefono = "";
  }
  if (typeof r.foto !== "string") {
    r.foto = "";
  }
  if (!Array.isArray(r.sugeridoA)) {
    r.sugeridoA = [];
  }
  if (!Array.isArray(r.descartadoPor)) {
    r.descartadoPor = [];
  }
  if (r.reclamo === undefined || typeof r.reclamo !== "object") {
    r.reclamo = null;
  }
  return r;
}

// ---------- Reportes ----------

// Devuelve la lista guardada. La primera vez guarda y devuelve la semilla.
function cargar() {
  var texto = leerClave(CLAVE_REPORTES);
  if (texto === undefined) {
    return [];
  }
  if (texto === null) {
    var inicial = semilla().map(completarReporte);
    guardar(inicial);
    guardarNotificaciones(semillaNotificaciones());
    return inicial;
  }
  return listaDesdeTexto(texto).map(completarReporte);
}

// Guarda la lista. Devuelve false si no hubo espacio (puede pasar con fotos muy pesadas).
function guardar(lista) {
  return escribirClave(CLAVE_REPORTES, lista);
}

// Reemplaza reportes y notificaciones por los datos de ejemplo. No cierra la sesión.
function restaurarEjemplos() {
  var inicial = semilla().map(completarReporte);
  guardar(inicial);
  guardarNotificaciones(semillaNotificaciones());
  return inicial;
}

// ---------- Notificaciones ----------

function cargarNotificaciones() {
  var texto = leerClave(CLAVE_NOTIFICACIONES);
  if (texto === undefined || texto === null) {
    return [];
  }
  return listaDesdeTexto(texto);
}

function guardarNotificaciones(lista) {
  escribirClave(CLAVE_NOTIFICACIONES, lista);
}

// ---------- Sesión ----------

// La sesión se guarda en sessionStorage: es propia de cada pestaña.
// Así se puede tener una pestaña como Administrador y otra como Usuario al mismo tiempo,
// mientras los reportes y las notificaciones (localStorage) se comparten entre las dos.
// La sesión sigue al recargar la pestaña y se pierde al cerrarla.

// Devuelve { usuario, rol } o null si nadie ha iniciado sesión en esta pestaña.
function cargarSesion() {
  var texto = null;
  try {
    texto = sessionStorage.getItem(CLAVE_SESION);
  } catch (e) {
    return null;
  }
  if (texto === null) {
    return null;
  }
  try {
    var s = JSON.parse(texto);
    if (s && typeof s.usuario === "string" && typeof s.rol === "string") {
      return { usuario: s.usuario, rol: s.rol };
    }
    return null;
  } catch (e) {
    return null;
  }
}

function guardarSesion(sesion) {
  try {
    sessionStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
  } catch (e) {
    // Sin permiso: no se puede guardar la sesión.
  }
}

function borrarSesion() {
  try {
    sessionStorage.removeItem(CLAVE_SESION);
  } catch (e) {
    // Nada que hacer.
  }
}

// ---------- Tema (modo claro u oscuro) ----------
// Es una preferencia de este navegador; no forma parte de los reportes.

var CLAVE_TEMA = "campusRescue.tema";

// Devuelve "claro", "oscuro" o null si la persona no ha elegido.
function cargarTema() {
  var t = leerClave(CLAVE_TEMA);
  return t === "claro" || t === "oscuro" ? t : null;
}

function guardarTema(tema) {
  try {
    localStorage.setItem(CLAVE_TEMA, tema);
  } catch (e) {
    // Sin permiso: el tema dura mientras la página esté abierta.
  }
}
