// logica.js — Persona A
// Reglas y validaciones. Usa las funciones de datos.js. Contrato en docs/03-MODELO-DATOS.md (versión 2).
// Ninguna función lanza errores a la pantalla: devuelven mensajes en español.
// La sesión se lee aquí adentro: la pantalla no tiene que pasar el usuario.

var TIPOS = ["perdido", "encontrado"];
var ROLES = ["usuario", "administrador"];

var CATEGORIAS = [
  "Tecnología", "Ropa y accesorios", "Bolsos y mochilas", "Llaves",
  "Cascos", "Billeteras o carteras", "Documentos", "Otro"
];

var UBICACIONES = [
  "Biblioteca", "Cafetería", "Salones", "Laboratorios",
  "Zonas deportivas", "Parqueadero", "Portería", "Otro"
];

var CUSTODIAS = ["Mostrador de la oficina", "Estantería", "Caja de seguridad", "Otro"];

// Destinatario de las notificaciones de la oficina de objetos perdidos.
var PARA_ADMIN = "rol:administrador";

var ERROR_SIN_SESION = "Debes iniciar sesión.";
var ERROR_SIN_ESPACIO = "No se pudo guardar: el navegador se quedó sin espacio. Intenta sin foto o restaura los ejemplos.";

// Foto: lado máximo en pixeles al reducirla y largo máximo del texto guardado.
var FOTO_LADO = 400;
var FOTO_MAXIMO = 200000;

// ==================== Ayudas internas ====================

// Convierte cualquier valor en texto sin espacios en los extremos.
function texto(valor) {
  if (valor === null || valor === undefined) {
    return "";
  }
  return String(valor).trim();
}

// Deja solo los campos del formulario, ya limpios.
function limpiarDatos(datos) {
  var d = datos || {};
  return {
    tipo: texto(d.tipo),
    nombre: texto(d.nombre),
    categoria: texto(d.categoria),
    descripcion: texto(d.descripcion),
    ubicacion: texto(d.ubicacion),
    fecha: texto(d.fecha),
    contacto: texto(d.contacto),
    // Teléfono: se guarda solo con números (se quitan espacios y guiones).
    // Si empieza por "-" (número negativo) se deja igual para que la validación lo rechace.
    telefono: /^\d/.test(texto(d.telefono)) ? texto(d.telefono).replace(/[\s-]/g, "") : texto(d.telefono),
    custodia: texto(d.custodia),
    // Foto: texto "data:image/..." ya reducido (ver reducirFoto), o "" si no hay.
    foto: typeof d.foto === "string" ? d.foto.trim() : ""
  };
}

function dosDigitos(n) {
  return String(n).padStart(2, "0");
}

// Fecha de hoy como "AAAA-MM-DD" (hora del computador).
function hoy() {
  var f = new Date();
  return f.getFullYear() + "-" + dosDigitos(f.getMonth() + 1) + "-" + dosDigitos(f.getDate());
}

// Fecha y hora actuales como "AAAA-MM-DD HH:MM".
function ahora() {
  var f = new Date();
  return hoy() + " " + dosDigitos(f.getHours()) + ":" + dosDigitos(f.getMinutes());
}

// Revisa que el texto sea una fecha real con formato "AAAA-MM-DD".
function esFechaValida(fecha) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return false;
  }
  var partes = fecha.split("-");
  var anio = Number(partes[0]);
  var mes = Number(partes[1]);
  var dia = Number(partes[2]);
  var f = new Date(anio, mes - 1, dia);
  return f.getFullYear() === anio && f.getMonth() === mes - 1 && f.getDate() === dia;
}

function resultadoError(errores) {
  return { ok: false, errores: errores, reporte: null };
}

function resultadoOk(reporte) {
  return { ok: true, errores: [], reporte: reporte };
}

// Busca la posición de un elemento por id (-1 si no está).
function posicionPorId(lista, id) {
  var buscado = Number(id);
  for (var i = 0; i < lista.length; i++) {
    if (lista[i] && lista[i].id === buscado) {
      return i;
    }
  }
  return -1;
}

// Siguiente id libre de una lista (mayor id + 1).
function siguienteId(lista) {
  var mayor = 0;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i] && typeof lista[i].id === "number" && lista[i].id > mayor) {
      mayor = lista[i].id;
    }
  }
  return mayor + 1;
}

function esAdmin(sesion) {
  return sesion !== null && sesion.rol === "administrador";
}

// Aplica los filtros (vacío o ausente = todos) y ordena del más reciente al más antiguo.
function filtrarYOrdenar(lista, filtros) {
  var f = filtros || {};
  var estado = texto(f.estado);
  var tipo = texto(f.tipo);
  var categoria = texto(f.categoria);
  var ubicacion = texto(f.ubicacion);

  var resultado = lista.filter(function (r) {
    if (estado !== "" && r.estado !== estado) { return false; }
    if (tipo !== "" && r.tipo !== tipo) { return false; }
    if (categoria !== "" && r.categoria !== categoria) { return false; }
    if (ubicacion !== "" && r.ubicacion !== ubicacion) { return false; }
    return true;
  });

  resultado.sort(function (a, b) {
    if (a.fecha !== b.fecha) {
      return a.fecha < b.fecha ? 1 : -1;
    }
    return b.id - a.id;
  });
  return resultado;
}

// Guarda una notificación nueva para un usuario o para la oficina (PARA_ADMIN).
function notificar(para, mensaje, reporteId) {
  if (texto(para) === "") {
    return;
  }
  var lista = cargarNotificaciones();
  lista.push({
    id: siguienteId(lista),
    para: para,
    mensaje: mensaje,
    fecha: ahora(),
    leida: false,
    reporteId: reporteId
  });
  guardarNotificaciones(lista);
}

// A quién le llegan las notificaciones de la sesión actual.
function destinatario(sesion) {
  return esAdmin(sesion) ? PARA_ADMIN : sesion.usuario;
}

// ==================== Sesión ====================

// Dominios de correo institucional que se aceptan al iniciar sesión.
var DOMINIOS_CORREO = ["correo.itm.edu.co", "itm.edu.co"];

// Inicia sesión. La contraseña se pide pero no se verifica ni se guarda.
// Solo se acepta un correo institucional (DOMINIOS_CORREO). El nombre de usuario dentro de la app
// es la parte que va antes de la arroba: "juantorres115566@correo.itm.edu.co" entra como "juantorres".
function iniciarSesion(usuario, rol, clave) {
  var correo = texto(usuario).toLowerCase();
  var r = texto(rol);
  var errores = [];
  var arroba = correo.lastIndexOf("@");
  var antes = arroba === -1 ? "" : correo.substring(0, arroba);
  var dominio = arroba === -1 ? "" : correo.substring(arroba + 1);
  // El nombre de usuario son solo las letras: "juantorres115566" entra como "juantorres".
  var u = antes.replace(/[^a-z]/g, "");
  if (DOMINIOS_CORREO.indexOf(dominio) === -1) {
    errores.push("Entra con tu correo institucional (termina en @correo.itm.edu.co o @itm.edu.co).");
  } else if (!/^[a-z0-9._-]{2,40}$/.test(antes) || u.length < 2 || u.length > 20) {
    errores.push("El correo debe tener de 2 a 20 letras antes de la arroba (puede llevar números, puntos o guiones).");
  }
  if (ROLES.indexOf(r) === -1) {
    errores.push("Elige un rol: usuario o administrador.");
  }
  if (texto(clave) === "") {
    errores.push("Escribe una contraseña.");
  }
  if (errores.length > 0) {
    return { ok: false, errores: errores, sesion: null };
  }
  var sesion = { usuario: u, rol: r };
  guardarSesion(sesion);
  return { ok: true, errores: [], sesion: sesion };
}

// Devuelve { usuario, rol } o null.
function obtenerSesion() {
  var s = cargarSesion();
  if (s === null || ROLES.indexOf(s.rol) === -1 || texto(s.usuario) === "") {
    return null;
  }
  return s;
}

function cerrarSesion() {
  borrarSesion();
}

// ==================== Reportes ====================

// Devuelve la lista de mensajes de error (vacía si todo está bien). No revisa duplicados.
function validarReporte(datos) {
  var d = limpiarDatos(datos);
  var errores = [];

  if (TIPOS.indexOf(d.tipo) === -1) {
    errores.push("Elige el tipo de reporte: perdido o encontrado.");
  }
  if (d.nombre.length < 3 || d.nombre.length > 60) {
    errores.push("El nombre del objeto debe tener entre 3 y 60 caracteres.");
  }
  if (CATEGORIAS.indexOf(d.categoria) === -1) {
    errores.push("Elige una categoría de la lista.");
  }
  if (d.descripcion.length < 5 || d.descripcion.length > 300) {
    errores.push("La descripción es obligatoria y debe tener entre 5 y 300 caracteres.");
  }
  if (UBICACIONES.indexOf(d.ubicacion) === -1) {
    errores.push("La ubicación es obligatoria: elige una de la lista.");
  }
  if (!esFechaValida(d.fecha)) {
    errores.push("Escribe una fecha válida.");
  } else if (d.fecha > hoy()) {
    errores.push("La fecha no puede ser futura.");
  }
  if (d.contacto.length < 2 || d.contacto.length > 40) {
    errores.push("El alias de contacto es obligatorio (entre 2 y 40 caracteres).");
  }
  // El teléfono es opcional; si se escribe, deben ser entre 7 y 10 números (ficticio).
  if (d.telefono !== "" && !/^\d{7,10}$/.test(d.telefono)) {
    errores.push("El teléfono debe tener entre 7 y 10 dígitos (solo números).");
  }
  if (d.tipo === "encontrado" && CUSTODIAS.indexOf(d.custodia) === -1) {
    errores.push("Elige el lugar de custodia del objeto encontrado.");
  }
  // La foto es opcional; si viene, debe ser una imagen reducida.
  if (d.foto !== "" && (!/^data:image\/(jpeg|png|webp);base64,/.test(d.foto) || d.foto.length > FOTO_MAXIMO)) {
    errores.push("La foto no es válida o es muy pesada. Usa una imagen más pequeña.");
  }
  return errores;
}

// Devuelve el reporte activo parecido del usuario en sesión (mismo tipo, nombre, ubicación y fecha) o null.
function buscarDuplicado(datos) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return null;
  }
  var d = limpiarDatos(datos);
  var lista = cargar();
  for (var i = 0; i < lista.length; i++) {
    var r = lista[i];
    if (r.estado === "activo" &&
        r.autor === sesion.usuario &&
        r.tipo === d.tipo &&
        texto(r.nombre).toLowerCase() === d.nombre.toLowerCase() &&
        r.ubicacion === d.ubicacion &&
        r.fecha === d.fecha) {
      return r;
    }
  }
  return null;
}

// Valida y guarda un reporte nuevo, y avisa a quien corresponda.
function crearReporte(datos) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return resultadoError([ERROR_SIN_SESION]);
  }
  var errores = validarReporte(datos);
  var d = limpiarDatos(datos);
  if (!esAdmin(sesion) && d.tipo === "encontrado") {
    errores.push("Como usuario solo puedes reportar objetos perdidos.");
  }
  if (errores.length > 0) {
    return resultadoError(errores);
  }

  var lista = cargar();
  var reporte = {
    id: siguienteId(lista),
    tipo: d.tipo,
    nombre: d.nombre,
    categoria: d.categoria,
    descripcion: d.descripcion,
    ubicacion: d.ubicacion,
    fecha: d.fecha,
    contacto: d.contacto,
    telefono: d.telefono,
    foto: d.foto,
    custodia: d.tipo === "encontrado" ? d.custodia : "",
    autor: sesion.usuario,
    estado: "activo",
    fechaResolucion: null,
    reclamo: null,
    sugeridoA: [],
    descartadoPor: []
  };

  // Primero se guarda; si no hay espacio (foto pesada), no se avisa a nadie.
  var listaNueva = lista.concat([reporte]);
  if (guardar(listaNueva) === false) {
    return resultadoError([ERROR_SIN_ESPACIO]);
  }

  if (reporte.tipo === "perdido") {
    // Aviso a la oficina y, si ya hay objetos encontrados de esa categoría, al usuario.
    if (!esAdmin(sesion)) {
      notificar(PARA_ADMIN, "Nuevo objeto perdido reportado: " + reporte.nombre +
        " (" + reporte.autor + ").", reporte.id);
      var cuantos = lista.filter(function (r) {
        return r.tipo === "encontrado" && r.estado === "activo" && r.categoria === reporte.categoria;
      }).length;
      if (cuantos > 0) {
        notificar(reporte.autor, "Hay " + cuantos + " objeto(s) encontrado(s) en la categoría " +
          reporte.categoria + " que podrían ser el tuyo. Revisa tus coincidencias.", reporte.id);
      }
    }
  } else {
    // Aviso a cada usuario con un objeto perdido activo de la misma categoría (una vez por usuario).
    var avisados = [];
    lista.forEach(function (r) {
      if (r.tipo === "perdido" && r.estado === "activo" && r.categoria === reporte.categoria &&
          texto(r.autor) !== "" && avisados.indexOf(r.autor) === -1) {
        avisados.push(r.autor);
        notificar(r.autor, "Apareció un objeto que coincide con tu reporte: " + reporte.nombre +
          " (" + reporte.categoria + ").", reporte.id);
      }
    });
  }

  return resultadoOk(reporte);
}

// Cambia los datos de un reporte activo. Conserva id, autor, estado, fechaResolucion y reclamo.
function actualizarReporte(id, datos) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return resultadoError([ERROR_SIN_SESION]);
  }
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  if (pos === -1) {
    return resultadoError(["El reporte no existe."]);
  }
  var r = lista[pos];
  if (r.estado === "devuelto") {
    return resultadoError(["No se puede modificar un reporte devuelto."]);
  }
  if (!esAdmin(sesion) && r.autor !== sesion.usuario) {
    return resultadoError(["Solo puedes modificar tus propios reportes."]);
  }
  var errores = validarReporte(datos);
  var d = limpiarDatos(datos);
  if (!esAdmin(sesion) && d.tipo === "encontrado") {
    errores.push("Como usuario solo puedes reportar objetos perdidos.");
  }
  if (errores.length > 0) {
    return resultadoError(errores);
  }
  r.tipo = d.tipo;
  r.nombre = d.nombre;
  r.categoria = d.categoria;
  r.descripcion = d.descripcion;
  r.ubicacion = d.ubicacion;
  r.fecha = d.fecha;
  r.contacto = d.contacto;
  r.telefono = d.telefono;
  // Si no llega foto nueva, se conserva la que tenía.
  if (d.foto !== "") {
    r.foto = d.foto;
  }
  r.custodia = d.tipo === "encontrado" ? d.custodia : "";
  if (guardar(lista) === false) {
    return resultadoError([ERROR_SIN_ESPACIO]);
  }
  return resultadoOk(r);
}

// Todos los reportes, con filtros. Solo para la pantalla del Administrador.
function listarReportes(filtros) {
  return filtrarYOrdenar(cargar(), filtros);
}

// Reportes creados por el usuario en sesión.
function listarMisReportes(filtros) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return [];
  }
  var mios = cargar().filter(function (r) {
    return r.autor === sesion.usuario;
  });
  return filtrarYOrdenar(mios, filtros);
}

// Objetos encontrados que coinciden con el usuario en sesión:
// activos de la misma categoría que alguno de sus perdidos activos, más los que él reclamó.
function listarCoincidencias(filtros) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return [];
  }
  var lista = cargar();
  var misCategorias = [];
  lista.forEach(function (r) {
    if (r.tipo === "perdido" && r.estado === "activo" && r.autor === sesion.usuario &&
        misCategorias.indexOf(r.categoria) === -1) {
      misCategorias.push(r.categoria);
    }
  });
  var coincidencias = lista.filter(function (r) {
    if (r.tipo !== "encontrado") {
      return false;
    }
    var loReclame = r.reclamo !== null && r.reclamo.usuario === sesion.usuario;
    var coincide = r.estado === "activo" && misCategorias.indexOf(r.categoria) !== -1;
    // También los que la oficina le sugirió a este usuario (sugerirCoincidencia).
    var sugerido = r.estado === "activo" && r.sugeridoA.indexOf(sesion.usuario) !== -1;
    // Si el usuario dijo "no es mío", no se le vuelve a mostrar (salvo que tenga un reclamo vigente).
    var vigenteMio = loReclame && (r.reclamo.estado === "pendiente" || r.reclamo.estado === "aprobado");
    if (r.descartadoPor.indexOf(sesion.usuario) !== -1 && !vigenteMio) {
      return false;
    }
    return loReclame || coincide || sugerido;
  });
  return filtrarYOrdenar(coincidencias, filtros);
}

// Devuelve el reporte con ese id, o null si no existe.
function obtenerReporte(id) {
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  return pos === -1 ? null : lista[pos];
}

// ==================== Sugerencias de la oficina ====================

// El administrador le avisa al dueño de un reporte perdido que un objeto encontrado puede ser el suyo.
// El objeto pasa a aparecer en las coincidencias de ese usuario, aunque la categoría no sea la misma.
function sugerirCoincidencia(idEncontrado, idPerdido) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return resultadoError([ERROR_SIN_SESION]);
  }
  if (!esAdmin(sesion)) {
    return resultadoError(["Solo el administrador puede avisar de una posible coincidencia."]);
  }
  var lista = cargar();
  var posE = posicionPorId(lista, idEncontrado);
  var posP = posicionPorId(lista, idPerdido);
  if (posE === -1 || lista[posE].tipo !== "encontrado" || lista[posE].estado !== "activo") {
    return resultadoError(["El objeto encontrado no existe o ya fue devuelto."]);
  }
  if (texto(idPerdido) === "" || posP === -1 || lista[posP].tipo !== "perdido" || lista[posP].estado !== "activo") {
    return resultadoError(["Elige un reporte perdido que siga activo."]);
  }
  var encontrado = lista[posE];
  var perdido = lista[posP];
  if (texto(perdido.autor) === "") {
    return resultadoError(["Ese reporte no tiene un usuario a quien avisar."]);
  }
  var posDescarte = encontrado.descartadoPor.indexOf(perdido.autor);
  if (encontrado.sugeridoA.indexOf(perdido.autor) !== -1 && posDescarte === -1) {
    return resultadoError(["Ya le avisaste a " + perdido.autor + " sobre este objeto."]);
  }
  // Si el usuario lo había descartado ("no es mío"), el aviso nuevo se lo vuelve a mostrar.
  if (posDescarte !== -1) {
    encontrado.descartadoPor.splice(posDescarte, 1);
  }
  if (encontrado.sugeridoA.indexOf(perdido.autor) === -1) {
    encontrado.sugeridoA.push(perdido.autor);
  }
  if (guardar(lista) === false) {
    return resultadoError([ERROR_SIN_ESPACIO]);
  }
  notificar(perdido.autor, "La oficina cree que \"" + encontrado.nombre + "\" puede ser tu objeto perdido \"" +
    perdido.nombre + "\". Revísalo en tus coincidencias y reclámalo si es tuyo.", encontrado.id);
  return resultadoOk(encontrado);
}

// ==================== Foto ====================

// Reduce la imagen elegida en un <input type="file"> a máximo 400 px y la convierte en texto.
// Es asíncrona: al terminar llama alTerminar({ ok, errores, foto }).
// Uso en la pantalla:
//   reducirFoto(campo.files[0], function (res) { if (res.ok) { datos.foto = res.foto; } });
// Sin archivo devuelve ok con foto "".
function reducirFoto(archivo, alTerminar) {
  function falla(mensaje) {
    alTerminar({ ok: false, errores: [mensaje], foto: "" });
  }
  if (!archivo) {
    alTerminar({ ok: true, errores: [], foto: "" });
    return;
  }
  if (!/^image\//.test(String(archivo.type))) {
    falla("La foto debe ser un archivo de imagen.");
    return;
  }
  var lector = new FileReader();
  lector.onerror = function () {
    falla("No se pudo leer la foto.");
  };
  lector.onload = function () {
    var imagen = new Image();
    imagen.onerror = function () {
      falla("La foto no se pudo abrir como imagen.");
    };
    imagen.onload = function () {
      var escala = Math.min(1, FOTO_LADO / Math.max(imagen.width, imagen.height));
      var lienzo = document.createElement("canvas");
      lienzo.width = Math.max(1, Math.round(imagen.width * escala));
      lienzo.height = Math.max(1, Math.round(imagen.height * escala));
      lienzo.getContext("2d").drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
      var foto = lienzo.toDataURL("image/jpeg", 0.7);
      if (foto.length > FOTO_MAXIMO) {
        falla("La foto es muy pesada incluso reducida. Usa otra imagen.");
        return;
      }
      alTerminar({ ok: true, errores: [], foto: foto });
    };
    imagen.src = lector.result;
  };
  lector.readAsDataURL(archivo);
}

// ==================== Reclamos y entrega ====================

// El usuario en sesión reclama un objeto encontrado. Queda pendiente de aprobación.
function reclamarObjeto(id) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return resultadoError([ERROR_SIN_SESION]);
  }
  if (esAdmin(sesion)) {
    return resultadoError(["El administrador no reclama objetos: aprueba los reclamos."]);
  }
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  if (pos === -1) {
    return resultadoError(["El reporte no existe."]);
  }
  var r = lista[pos];
  if (r.tipo !== "encontrado") {
    return resultadoError(["Solo se pueden reclamar objetos encontrados."]);
  }
  if (r.estado === "devuelto") {
    return resultadoError(["Este objeto ya fue devuelto."]);
  }
  if (r.reclamo !== null && r.reclamo.estado !== "rechazado") {
    if (r.reclamo.usuario === sesion.usuario) {
      return resultadoError(["Ya reclamaste este objeto."]);
    }
    return resultadoError(["Otra persona ya está reclamando este objeto."]);
  }
  r.reclamo = { usuario: sesion.usuario, fecha: hoy(), estado: "pendiente", codigo: null };
  // Si antes había dicho "no es mío", al reclamar se deshace ese descarte.
  var posDescarte = r.descartadoPor.indexOf(sesion.usuario);
  if (posDescarte !== -1) {
    r.descartadoPor.splice(posDescarte, 1);
  }
  guardar(lista);
  notificar(PARA_ADMIN, sesion.usuario + " está reclamando: " + r.nombre + ".", r.id);
  return resultadoOk(r);
}

// Busca un reporte con reclamo pendiente para el administrador. Devuelve { error } o { lista, reporte }.
// Con incluirAprobado en true también acepta un reclamo ya aprobado (para cancelarlo).
function reclamoPendiente(id, incluirAprobado) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return { error: ERROR_SIN_SESION };
  }
  if (!esAdmin(sesion)) {
    return { error: "Solo el administrador puede aprobar o rechazar reclamos." };
  }
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  if (pos === -1) {
    return { error: "El reporte no existe." };
  }
  var r = lista[pos];
  var atendible = r.reclamo !== null && r.estado === "activo" &&
    (r.reclamo.estado === "pendiente" || (incluirAprobado === true && r.reclamo.estado === "aprobado"));
  if (!atendible) {
    return { error: "Este objeto no tiene un reclamo pendiente." };
  }
  return { lista: lista, reporte: r };
}

// El administrador aprueba el reclamo: se genera el código de 4 dígitos y se le avisa al usuario.
function aprobarReclamo(id) {
  var b = reclamoPendiente(id);
  if (b.error) {
    return resultadoError([b.error]);
  }
  var r = b.reporte;
  r.reclamo.estado = "aprobado";
  // Trazabilidad: qué administrador aprobó el reclamo.
  r.reclamo.aprobadoPor = obtenerSesion().usuario;
  r.reclamo.codigo = String(Math.floor(1000 + Math.random() * 9000));
  guardar(b.lista);
  notificar(r.reclamo.usuario, "Tu reclamo de \"" + r.nombre + "\" fue aprobado. Código de entrega: " +
    r.reclamo.codigo + ". Dilo en la oficina al recoger el objeto.", r.id);
  return resultadoOk(r);
}

// El administrador rechaza el reclamo. El objeto se puede volver a reclamar.
// También sirve para cancelar un reclamo ya aprobado (se aprobó por error o el objeto no era de esa persona):
// el código deja de servir y el objeto queda libre.
function rechazarReclamo(id) {
  var b = reclamoPendiente(id, true);
  if (b.error) {
    return resultadoError([b.error]);
  }
  var r = b.reporte;
  var estabaAprobado = r.reclamo.estado === "aprobado";
  r.reclamo.estado = "rechazado";
  r.reclamo.codigo = null;
  guardar(b.lista);
  notificar(r.reclamo.usuario, estabaAprobado
    ? "La oficina canceló tu reclamo aprobado de \"" + r.nombre + "\". El código ya no sirve."
    : "Tu reclamo de \"" + r.nombre + "\" fue rechazado por la oficina.", r.id);
  return resultadoOk(r);
}

// El usuario dice "no es mío": el objeto deja de aparecer en sus coincidencias.
// Si tenía un reclamo vigente sobre ese objeto, se retira y el objeto queda libre para otra persona.
function descartarCoincidencia(id) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return resultadoError([ERROR_SIN_SESION]);
  }
  if (esAdmin(sesion)) {
    return resultadoError(["Solo un usuario puede descartar una coincidencia."]);
  }
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  if (pos === -1) {
    return resultadoError(["El reporte no existe."]);
  }
  var r = lista[pos];
  if (r.tipo !== "encontrado") {
    return resultadoError(["Solo se pueden descartar objetos encontrados."]);
  }
  if (r.estado === "devuelto") {
    return resultadoError(["Este objeto ya fue devuelto."]);
  }
  var retiraReclamo = r.reclamo !== null && r.reclamo.usuario === sesion.usuario &&
    (r.reclamo.estado === "pendiente" || r.reclamo.estado === "aprobado");
  if (retiraReclamo) {
    r.reclamo = null;
  }
  if (r.descartadoPor.indexOf(sesion.usuario) === -1) {
    r.descartadoPor.push(sesion.usuario);
  }
  guardar(lista);
  notificar(PARA_ADMIN, retiraReclamo
    ? sesion.usuario + " retiró su reclamo de \"" + r.nombre + "\": indica que no es suyo."
    : sesion.usuario + " indicó que \"" + r.nombre + "\" no es suyo.", r.id);
  return resultadoOk(r);
}

// Reabre un reporte que se marcó como devuelto por error.
// Encontrado: solo el administrador; se borra el reclamo y el objeto vuelve a estar disponible.
// Perdido: su autor o el administrador.
function reabrirReporte(id) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return resultadoError([ERROR_SIN_SESION]);
  }
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  if (pos === -1) {
    return resultadoError(["El reporte no existe."]);
  }
  var r = lista[pos];
  if (r.estado !== "devuelto") {
    return resultadoError(["El reporte no está devuelto."]);
  }
  if (r.tipo === "encontrado" && !esAdmin(sesion)) {
    return resultadoError(["Solo el administrador puede reabrir un objeto entregado."]);
  }
  if (r.tipo === "perdido" && !esAdmin(sesion) && r.autor !== sesion.usuario) {
    return resultadoError(["Solo puedes reabrir tus propios reportes."]);
  }
  var reclamaba = r.reclamo !== null ? r.reclamo.usuario : "";
  r.estado = "activo";
  r.fechaResolucion = null;
  r.cerradoPor = "";
  r.reclamo = null;
  guardar(lista);
  if (r.tipo === "encontrado") {
    notificar(reclamaba, "La oficina reabrió \"" + r.nombre + "\": la entrega se había registrado por error.", r.id);
  }
  return resultadoOk(r);
}

// Marca el reporte como devuelto con la fecha de hoy.
// Encontrado: solo el administrador, con reclamo aprobado y el código correcto.
// Perdido: su autor ("ya lo recuperé") o el administrador, sin código.
function marcarDevuelto(id, codigo) {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return resultadoError([ERROR_SIN_SESION]);
  }
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  if (pos === -1) {
    return resultadoError(["El reporte no existe."]);
  }
  var r = lista[pos];
  if (r.estado === "devuelto") {
    return resultadoError(["El reporte ya estaba devuelto."]);
  }

  if (r.tipo === "encontrado") {
    if (!esAdmin(sesion)) {
      return resultadoError(["Solo el administrador puede entregar un objeto encontrado."]);
    }
    if (r.reclamo === null || r.reclamo.estado !== "aprobado") {
      return resultadoError(["Primero debe haber un reclamo aprobado para este objeto."]);
    }
    if (texto(codigo) === "" || texto(codigo) !== r.reclamo.codigo) {
      return resultadoError(["El código de verificación no coincide."]);
    }
  } else if (!esAdmin(sesion) && r.autor !== sesion.usuario) {
    return resultadoError(["Solo puedes cerrar tus propios reportes."]);
  }

  r.estado = "devuelto";
  r.fechaResolucion = hoy();
  // Trazabilidad: quién cerró el caso (quien entregó, o quien marcó "ya lo recuperé").
  r.cerradoPor = obtenerSesion().usuario;
  guardar(lista);
  if (r.tipo === "encontrado") {
    notificar(r.reclamo.usuario, "Entrega registrada: recibiste \"" + r.nombre + "\".", r.id);
  }
  return resultadoOk(r);
}

// ==================== Notificaciones ====================

// Notificaciones de la sesión actual (o de la oficina, si es administrador), de la más nueva a la más vieja.
function listarNotificaciones() {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return [];
  }
  var para = destinatario(sesion);
  var mias = cargarNotificaciones().filter(function (n) {
    return n.para === para;
  });
  mias.sort(function (a, b) {
    return b.id - a.id;
  });
  return mias;
}

// Cuántas notificaciones sin leer tiene la sesión actual.
function contarNotificacionesNuevas() {
  return listarNotificaciones().filter(function (n) {
    return n.leida !== true;
  }).length;
}

// Marca como leídas todas las notificaciones de la sesión actual.
function marcarNotificacionesLeidas() {
  var sesion = obtenerSesion();
  if (sesion === null) {
    return;
  }
  var para = destinatario(sesion);
  var lista = cargarNotificaciones();
  lista.forEach(function (n) {
    if (n.para === para) {
      n.leida = true;
    }
  });
  guardarNotificaciones(lista);
}
