// datos.js — Persona A
// Único módulo que toca la base de datos (SQLite con sql.js, guardada en localStorage). Contrato en docs/03-MODELO-DATOS.md (versión 2).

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

// ---------- Base de datos SQLite (sql.js) ----------
// Los reportes y las notificaciones viven en una base SQLite que corre dentro del navegador
// (librería js/lib/sql-asm.js, un solo archivo: no necesita servidor ni instalación).
// La base completa se guarda como texto en localStorage (clave CLAVE_BD), así sobrevive a recargar.
// Las funciones públicas (cargar, guardar, cargarNotificaciones...) conservan el mismo contrato de siempre.

var CLAVE_BD = "campusRescue.sqlite";
var SQL = null; // motor SQLite (lo entrega sql.js)
var bd = null;  // base de datos abierta en esta pestaña

// Columnas de la tabla reportes. Lo que un reporte tenga fuera de esta lista va en la columna "extra" (JSON),
// así no se pierde ningún dato aunque el modelo crezca.
var COLUMNAS_REPORTE = ["id", "tipo", "nombre", "categoria", "descripcion", "ubicacion", "fecha",
  "contacto", "telefono", "foto", "custodia", "autor", "estado", "fechaResolucion", "cerradoPor"];
// Listas y objetos: se guardan como JSON en su propia columna.
var COLUMNAS_JSON = ["descartadoPor", "sugeridoA", "reclamo"];

// El motor SQLite tarda un instante en quedar listo. Quien necesite la base (la pantalla)
// se apunta con cuandoBaseLista(funcion): la función corre cuando el motor ya cargó.
// Si el motor no carga (falta js/lib/sql-asm.js), se llama a siFalla.
var esperandoBD = [];
var falloBD = false;

function cuandoBaseLista(funcion, siFalla) {
  if (SQL) {
    funcion();
  } else if (falloBD) {
    if (siFalla) { siFalla(); }
  } else {
    esperandoBD.push({ lista: funcion, falla: siFalla });
  }
}

function avisarBD(cargo) {
  falloBD = !cargo;
  var pendientes = esperandoBD;
  esperandoBD = [];
  pendientes.forEach(function (p) {
    if (cargo) { p.lista(); } else if (p.falla) { p.falla(); }
  });
}

if (typeof initSqlJs === "function") {
  initSqlJs().then(function (motor) { SQL = motor; avisarBD(true); }, function () { avisarBD(false); });
} else {
  falloBD = true;
}

function crearTablas() {
  bd.run("CREATE TABLE IF NOT EXISTS reportes (" +
    "pos INTEGER, id INTEGER PRIMARY KEY, tipo TEXT, nombre TEXT, categoria TEXT, descripcion TEXT, " +
    "ubicacion TEXT, fecha TEXT, contacto TEXT, telefono TEXT, foto TEXT, custodia TEXT, autor TEXT, " +
    "estado TEXT, fechaResolucion TEXT, cerradoPor TEXT, descartadoPor TEXT, sugeridoA TEXT, reclamo TEXT, extra TEXT)");
  bd.run("CREATE TABLE IF NOT EXISTS notificaciones (" +
    "pos INTEGER, id INTEGER PRIMARY KEY, para TEXT, mensaje TEXT, fecha TEXT, leida INTEGER, reporteId INTEGER)");
}

// ---------- Guardar la base completa en localStorage (como texto base64) ----------

function bytesATexto(bytes) {
  var texto = "";
  for (var i = 0; i < bytes.length; i += 8192) {
    texto += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
  }
  return btoa(texto);
}

function textoABytes(texto) {
  var binario = atob(texto);
  var bytes = new Uint8Array(binario.length);
  for (var i = 0; i < binario.length; i++) {
    bytes[i] = binario.charCodeAt(i);
  }
  return bytes;
}

// Devuelve true si se guardó y false si no (sin espacio o sin permiso). La app no se rompe.
function guardarBD() {
  try {
    localStorage.setItem(CLAVE_BD, bytesATexto(bd.export()));
    recordarFirma();
    return true;
  } catch (e) {
    return false;
  }
}

// Lee una clave. Devuelve undefined si localStorage no está disponible y null si la clave no existe.
function leerClave(clave) {
  try {
    return localStorage.getItem(clave);
  } catch (e) {
    return undefined;
  }
}

// ---------- Aviso de cambios hechos en otra pestaña ----------
// Cada segundo se compara la base guardada con la última que vio esta pestaña.
// Si otra pestaña la cambió, esta recarga la base y lanza el evento "storage" en esta ventana,
// que es el que la pantalla (ui.js) escucha para repintarse.
// Se hace así porque, al abrir el archivo con doble clic, el navegador no siempre
// avisa solo de los cambios entre pestañas.

var firmaDatos = null;

function calcularFirma() {
  return String(leerClave(CLAVE_BD));
}

// Anota el estado actual como "ya visto" (se llama tras cada guardado propio).
function recordarFirma() {
  firmaDatos = calcularFirma();
}

function revisarCambiosExternos() {
  if (!SQL) {
    return; // el motor todavía no está listo: no hay nada que repintar
  }
  var actual = calcularFirma();
  if (actual !== firmaDatos) {
    firmaDatos = actual;
    bd = null; // la próxima lectura vuelve a abrir la base con lo que guardó la otra pestaña
    window.dispatchEvent(new Event("storage"));
  }
}

if (typeof window !== "undefined") {
  recordarFirma();
  // Si el navegador sí avisa, se anota para no repintar dos veces.
  window.addEventListener("storage", function (evento) {
    if (evento.isTrusted) {
      recordarFirma();
      bd = null;
    }
  });
  setInterval(revisarCambiosExternos, 1000);
}

// ---------- Abrir la base ----------

// Convierte el texto guardado en una lista de objetos con id numérico (descarta lo dañado).
// Se usa para pasar a SQL los datos guardados con la versión anterior (JSON en localStorage).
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

// Deja lista la base de esta pestaña: la lee de localStorage, o la crea (con los datos
// de la versión anterior si existen, o con la semilla la primera vez).
function abrirBD() {
  if (bd) {
    return;
  }
  if (!SQL) {
    throw new Error("No cargó SQLite. Revisa que exista js/lib/sql-asm.js y que index.html lo cargue antes de datos.js.");
  }
  var guardada = leerClave(CLAVE_BD);
  if (typeof guardada === "string") {
    try {
      bd = new SQL.Database(textoABytes(guardada));
      bd.exec("SELECT COUNT(*) FROM reportes"); // si la base está dañada, falla aquí
      return;
    } catch (e) {
      bd = null;
    }
    // Base dañada: se empieza vacía (igual que antes con un JSON dañado).
    bd = new SQL.Database();
    crearTablas();
    return;
  }
  bd = new SQL.Database();
  crearTablas();
  var viejosReportes = leerClave("campusRescue.reportes");
  if (typeof viejosReportes === "string") {
    // Datos de la versión sin SQL: se pasan a las tablas y la clave vieja queda como respaldo.
    llenarReportes(listaDesdeTexto(viejosReportes).map(completarReporte));
    llenarNotificaciones(listaDesdeTexto(leerClave("campusRescue.notificaciones")));
  } else {
    llenarReportes(semilla().map(completarReporte));
    llenarNotificaciones(semillaNotificaciones());
  }
  guardarBD();
}

// ---------- Reportes ----------

function valorSql(v) {
  return v === undefined ? null : v;
}

// Reemplaza todos los reportes de la tabla por la lista dada (en una sola transacción).
function llenarReportes(lista) {
  var columnas = ["pos"].concat(COLUMNAS_REPORTE, COLUMNAS_JSON, ["extra"]);
  var sql = "INSERT INTO reportes (" + columnas.join(", ") + ") VALUES (" +
    columnas.map(function () { return "?"; }).join(", ") + ")";
  bd.run("BEGIN");
  try {
    bd.run("DELETE FROM reportes");
    var instruccion = bd.prepare(sql);
    lista.forEach(function (r, posicion) {
      var extra = {};
      Object.keys(r).forEach(function (k) {
        if (COLUMNAS_REPORTE.indexOf(k) === -1 && COLUMNAS_JSON.indexOf(k) === -1) {
          extra[k] = r[k];
        }
      });
      var valores = [posicion];
      COLUMNAS_REPORTE.forEach(function (k) { valores.push(valorSql(r[k])); });
      COLUMNAS_JSON.forEach(function (k) { valores.push(JSON.stringify(valorSql(r[k]))); });
      valores.push(JSON.stringify(extra));
      instruccion.run(valores);
    });
    instruccion.free();
    bd.run("COMMIT");
  } catch (e) {
    bd.run("ROLLBACK");
    throw e;
  }
}

// Devuelve la lista guardada. La primera vez guarda y devuelve la semilla.
function cargar() {
  abrirBD();
  var resultado = bd.exec("SELECT " + COLUMNAS_REPORTE.concat(COLUMNAS_JSON, ["extra"]).join(", ") +
    " FROM reportes ORDER BY pos");
  if (resultado.length === 0) {
    return [];
  }
  var nombres = resultado[0].columns;
  return resultado[0].values.map(function (fila) {
    var r = {};
    nombres.forEach(function (nombre, i) {
      var valor = fila[i];
      if (nombre === "extra") {
        var extra = JSON.parse(valor || "{}");
        Object.keys(extra).forEach(function (k) { r[k] = extra[k]; });
      } else if (COLUMNAS_JSON.indexOf(nombre) !== -1) {
        r[nombre] = valor === null ? null : JSON.parse(valor);
      } else if (valor !== null) {
        r[nombre] = valor;
      } else if (nombre === "fechaResolucion") {
        r[nombre] = null;
      }
    });
    return completarReporte(r);
  });
}

// Guarda la lista. Devuelve false si no hubo espacio (puede pasar con fotos muy pesadas).
function guardar(lista) {
  abrirBD();
  try {
    llenarReportes(lista);
  } catch (e) {
    return false;
  }
  if (guardarBD()) {
    return true;
  }
  // No se pudo guardar: se descarta el cambio en memoria para que la pantalla
  // siga mostrando lo que de verdad quedó guardado.
  bd = null;
  return false;
}

// Reemplaza reportes y notificaciones por los datos de ejemplo. No cierra la sesión.
function restaurarEjemplos() {
  abrirBD();
  var inicial = semilla().map(completarReporte);
  llenarReportes(inicial);
  llenarNotificaciones(semillaNotificaciones());
  guardarBD();
  return inicial;
}

// ---------- Notificaciones ----------

function llenarNotificaciones(lista) {
  bd.run("BEGIN");
  try {
    bd.run("DELETE FROM notificaciones");
    var instruccion = bd.prepare("INSERT INTO notificaciones (pos, id, para, mensaje, fecha, leida, reporteId) VALUES (?, ?, ?, ?, ?, ?, ?)");
    lista.forEach(function (n, posicion) {
      instruccion.run([posicion, n.id, valorSql(n.para), valorSql(n.mensaje), valorSql(n.fecha),
        n.leida ? 1 : 0, valorSql(n.reporteId)]);
    });
    instruccion.free();
    bd.run("COMMIT");
  } catch (e) {
    bd.run("ROLLBACK");
    throw e;
  }
}

function cargarNotificaciones() {
  abrirBD();
  var resultado = bd.exec("SELECT id, para, mensaje, fecha, leida, reporteId FROM notificaciones ORDER BY pos");
  if (resultado.length === 0) {
    return [];
  }
  return resultado[0].values.map(function (f) {
    return { id: f[0], para: f[1], mensaje: f[2], fecha: f[3], leida: f[4] === 1, reporteId: f[5] };
  });
}

function guardarNotificaciones(lista) {
  abrirBD();
  try {
    llenarNotificaciones(lista);
  } catch (e) {
    return;
  }
  if (!guardarBD()) {
    bd = null; // igual que en guardar(): no dejar en memoria lo que no se guardó
  }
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
