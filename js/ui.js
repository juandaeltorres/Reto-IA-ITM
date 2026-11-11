// ui.js — Pantalla, eventos y mensajes (Persona B). Versión 2 (D-015).
// Tres pantallas dentro de index.html: login, Usuario y Administrador.
// Solo llama a funciones de logica.js y a restaurarEjemplos() de datos.js.
// Nunca toca localStorage directamente.

// ===== Utilidades pequeñas =====

// Busca un elemento por id (atajo)
function el(id) {
  return document.getElementById(id);
}

// Crea un elemento con texto seguro (textContent evita meter HTML)
function crear(etiqueta, clase, texto) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

// Crea un botón con su acción
function crearBoton(texto, clase, accion) {
  const b = crear("button", clase, texto);
  b.type = "button";
  b.addEventListener("click", function (e) {
    e.stopPropagation(); // que no abra el detalle si está dentro de una tarjeta
    accion();
  });
  return b;
}

// Quita tildes y pasa a minúsculas para comparar textos
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Fecha de hoy en formato AAAA-MM-DD (hora local, no UTC)
function hoyTexto() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + mes + "-" + dia;
}

// Campos del formulario: nombre en los datos -> sufijo del id
// "telefono" va antes que "contacto" para que su mensaje caiga en su propio campo
const CAMPOS = ["tipo", "nombre", "categoria", "descripcion", "ubicacion", "fecha", "telefono", "contacto", "custodia"];

// Id del reporte que se ve en el detalle (null si ninguno)
let detalleActual = null;

// Rol de la sesión actual: "usuario", "administrador" o null (sin sesión)
function rolActual() {
  const sesion = obtenerSesion();
  return sesion ? sesion.rol : null;
}

// ===== Avisos y errores =====

// Muestra una lista de mensajes arriba. Lista vacía = borra los avisos.
// esExito = true los pinta en verde (ver .exito en estilos.css)
function mostrarErrores(errores, esExito) {
  const avisos = el("avisos");
  avisos.innerHTML = "";
  avisos.classList.toggle("exito", Boolean(esExito));
  if (!errores || errores.length === 0) return;
  errores.forEach(function (mensaje) {
    avisos.appendChild(crear("p", "", mensaje));
  });
  avisos.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// Borra los errores junto a cada campo del formulario
function limpiarErroresCampos() {
  CAMPOS.forEach(function (campo) {
    el("error-" + campo).textContent = "";
    el("campo-" + campo).classList.remove("campo-invalido");
  });
}

// Reparte los errores: si el mensaje nombra un campo, va junto a ese campo;
// los demás van al contenedor de avisos.
function mostrarErroresFormulario(errores) {
  limpiarErroresCampos();
  const sueltos = [];
  errores.forEach(function (mensaje) {
    const texto = normalizar(mensaje);
    const campo = CAMPOS.find(function (c) { return texto.indexOf(c) !== -1; });
    if (campo && !el("error-" + campo).textContent) {
      el("error-" + campo).textContent = mensaje;
      el("campo-" + campo).classList.add("campo-invalido");
    } else {
      sueltos.push(mensaje);
    }
  });
  mostrarErrores(sueltos);
}

// Resultado de una acción de lógica: muestra el error o el éxito y repinta todo
function resolverAccion(resultado, mensajeExito) {
  if (!resultado.ok) {
    mostrarErrores(resultado.errores);
    return false;
  }
  mostrarErrores([mensajeExito], true);
  refrescar();
  return true;
}

// ===== Pantalla: inicio y cierre de sesión =====

// Se ejecuta al enviar el login
function alIniciarSesion(evento) {
  evento.preventDefault();
  const resultado = iniciarSesion(el("login-usuario").value, el("login-rol").value, el("login-clave").value);
  if (!resultado.ok) {
    mostrarErrores(resultado.errores);
    return;
  }
  el("form-login").reset();
  limpiarFiltros();
  detalleActual = null;
  mostrarErrores(["Bienvenido, " + resultado.sesion.usuario + "."], true);
  refrescar();
}

// Se ejecuta al pulsar "Cerrar sesión"
function alCerrarSesion() {
  cerrarSesion();
  detalleActual = null;
  limpiarFormulario();
  ocultarPreguntaDuplicado();
  limpiarFiltros();
  el("panel-notificaciones").hidden = true;
  mostrarErrores([]);
  refrescar();
}

// Muestra u oculta cada parte según la sesión (login / Usuario / Administrador) y repinta
function refrescar() {
  const sesion = obtenerSesion();
  const rol = sesion ? sesion.rol : null;
  // Vista del menú: la primera vez se toma la de la dirección (#activos) o la inicial del rol
  aplicarVista(vistaActual || location.hash.slice(1), vistaActual === null);

  el("pantalla-login").hidden = Boolean(sesion);
  el("barra-sesion").hidden = !sesion;
  el("panel-formulario").hidden = !sesion;
  el("panel-inicio").hidden = !sesion;
  // Los filtros son solo del Administrador: el Usuario ve pocas cosas (lo suyo y sus coincidencias)
  el("panel-filtros").hidden = !sesion || rol !== "administrador";
  el("panel-detalle").hidden = !sesion;
  document.querySelectorAll("[data-rol]").forEach(function (parte) {
    parte.hidden = !sesion || parte.dataset.rol !== rol;
  });

  if (!sesion) {
    el("panel-notificaciones").hidden = true;
    return;
  }

  el("texto-sesion").textContent = sesion.usuario + " · " + (rol === "administrador" ? "Administrador" : "Usuario");
  prepararFormulario(rol);
  mostrarListas();
  pintarInicio();
  actualizarContador();
  if (!el("panel-notificaciones").hidden) pintarNotificaciones();
  if (detalleActual !== null) {
    mostrarDetalle(detalleActual);
  } else {
    pintarDetalleVacio();
  }
}

// ===== Formulario =====

// Ajusta el formulario al rol: el Usuario reporta perdidos; el Administrador, encontrados con custodia
function prepararFormulario(rol) {
  const tipo = el("campo-tipo");
  tipo.value = rol === "administrador" ? "encontrado" : "perdido";
  tipo.disabled = true;
  el("caja-custodia").hidden = rol !== "administrador";
  el("titulo-form").textContent = rol === "administrador"
    ? "Registrar objeto encontrado"
    : "Reportar objeto perdido";
}

// Lee los valores del formulario en un objeto (todo texto)
function leerFormulario() {
  const datos = {};
  CAMPOS.forEach(function (campo) {
    datos[campo] = el("campo-" + campo).value;
  });
  // Los perdidos no llevan lugar de custodia
  if (datos.tipo !== "encontrado") datos.custodia = "";
  return datos;
}

// Deja el formulario vacío, con la fecha de hoy y sin errores
function limpiarFormulario() {
  el("form-reporte").reset();
  el("campo-fecha").value = hoyTexto();
  limpiarErroresCampos();
  const rol = rolActual();
  if (rol) prepararFormulario(rol);
}

// Llena un <select> con una lista de textos
function llenarSelect(select, lista) {
  lista.forEach(function (texto) {
    const opcion = document.createElement("option");
    opcion.value = texto;
    opcion.textContent = texto;
    select.appendChild(opcion);
  });
}

// Se ejecuta al enviar el formulario de reporte
function alEnviarFormulario(evento) {
  evento.preventDefault();
  ocultarPreguntaDuplicado();
  mostrarErrores([]);

  const datos = leerFormulario();
  el("error-foto").textContent = "";

  // Foto (D-018): primero se reduce (es asíncrono) y después se sigue con el envío.
  // Sin foto, reducirFoto responde de inmediato con foto "".
  reducirFoto(el("campo-foto").files[0], function (res) {
    if (!res.ok) {
      el("error-foto").textContent = res.errores[0];
      return;
    }
    datos.foto = res.foto;
    continuarEnvio(datos);
  });
}

// Segunda parte del envío: valida, pregunta por duplicados y guarda
function continuarEnvio(datos) {
  const errores = validarReporte(datos);
  if (errores.length > 0) {
    mostrarErroresFormulario(errores);
    return;
  }
  limpiarErroresCampos();

  // Si hay un reporte activo parecido, preguntamos antes de guardar
  const parecido = buscarDuplicado(datos);
  if (parecido) {
    mostrarPreguntaDuplicado(parecido, datos);
    return;
  }
  guardarNuevo(datos);
}

// Guarda un reporte nuevo y refresca la pantalla
function guardarNuevo(datos) {
  terminarGuardado(crearReporte(datos), "Reporte guardado.");
}

// Cierra el guardado: muestra errores o éxito, limpia y repinta
function terminarGuardado(resultado, mensajeExito) {
  if (!resultado.ok) {
    mostrarErroresFormulario(resultado.errores);
    return;
  }
  ocultarPreguntaDuplicado();
  limpiarFormulario();
  detalleActual = resultado.reporte.id;
  refrescar();
  mostrarErrores([mensajeExito], true);
}

// ===== Pregunta de posible duplicado (D-011) =====

// Muestra la pregunta con tres botones: nuevo, modificar anterior, cancelar
function mostrarPreguntaDuplicado(parecido, datos) {
  const caja = el("pregunta-duplicado");
  caja.innerHTML = "";
  caja.appendChild(crear("p", "", "Ya tienes un reporte activo parecido: \"" + parecido.nombre +
    "\" (" + parecido.ubicacion + ", " + parecido.fecha + "). ¿Deseas agregar un reporte nuevo o modificar el anterior?"));

  const nuevo = crear("button", "boton", "Agregar reporte nuevo");
  nuevo.type = "button";
  nuevo.addEventListener("click", function () { guardarNuevo(datos); });

  const modificar = crear("button", "boton boton-secundario", "Modificar el anterior");
  modificar.type = "button";
  modificar.addEventListener("click", function () {
    terminarGuardado(actualizarReporte(parecido.id, datos), "Reporte anterior modificado.");
  });

  const cancelar = crear("button", "boton boton-secundario", "Cancelar");
  cancelar.type = "button";
  cancelar.addEventListener("click", ocultarPreguntaDuplicado);

  caja.appendChild(nuevo);
  caja.appendChild(modificar);
  caja.appendChild(cancelar);
  caja.hidden = false;
  caja.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function ocultarPreguntaDuplicado() {
  const caja = el("pregunta-duplicado");
  caja.hidden = true;
  caja.innerHTML = "";
}

// ===== Filtros y listas =====

// Lee los filtros (el tipo solo existe para el Administrador)
function leerFiltros() {
  return {
    tipo: rolActual() === "administrador" ? el("filtro-tipo").value : "",
    categoria: rolActual() === "administrador" ? el("filtro-categoria").value : "",
    ubicacion: rolActual() === "administrador" ? el("filtro-ubicacion").value : ""
  };
}

// Crea la tarjeta de un reporte (clic o Enter abre el detalle)
// "extra" es una función opcional que agrega textos o botones a la tarjeta
function crearTarjeta(reporte, extra) {
  const tarjeta = crear("article", "tarjeta" + (reporte.estado === "devuelto" ? " resuelta" : ""));
  tarjeta.tabIndex = 0;
  tarjeta.appendChild(crear("span", "etiqueta", reporte.tipo === "perdido" ? "Perdido" : "Encontrado"));
  tarjeta.appendChild(crear("h3", "", reporte.nombre));
  tarjeta.appendChild(crear("p", "", reporte.categoria + " · " + reporte.ubicacion));
  tarjeta.appendChild(crear("p", "", reporte.estado === "devuelto"
    ? "Devuelto el " + reporte.fechaResolucion
    : reporte.fecha));
  if (extra) extra(tarjeta, reporte);
  tarjeta.addEventListener("click", function () { mostrarDetalle(reporte.id); });
  tarjeta.addEventListener("keydown", function (e) {
    if (e.key === "Enter") mostrarDetalle(reporte.id);
  });
  return tarjeta;
}

// Pinta una lista y muestra u oculta su mensaje de "vacío"
function pintarLista(idLista, idVacio, reportes, extra) {
  const lista = el(idLista);
  lista.innerHTML = "";
  reportes.forEach(function (r) { lista.appendChild(crearTarjeta(r, extra)); });
  el(idVacio).hidden = reportes.length > 0;

  // Resumen del recuadro desplegable: cuántos hay y cuál es el más reciente
  const resumen = el(idLista.replace("lista-", "resumen-"));
  if (resumen) {
    if (reportes.length === 0) {
      resumen.textContent = "Sin reportes";
    } else {
      resumen.textContent = reportes.length + (reportes.length === 1 ? " reporte" : " reportes") +
        " · más reciente: " + reportes[0].nombre;
    }
  }
}

// Línea de estado del reclamo en una tarjeta
function agregarEstadoReclamo(tarjeta, reporte) {
  if (reporte.reclamo) {
    tarjeta.appendChild(crear("p", "", "Reclamo " + reporte.reclamo.estado + " (" + reporte.reclamo.usuario + ")"));
  }
}

// En "Reclamos" del Administrador: texto del reclamo y, si está pendiente, Aprobar y Rechazar
function extraReclamo(tarjeta, reporte) {
  agregarEstadoReclamo(tarjeta, reporte);
  if (reporte.reclamo.estado === "pendiente") {
    const caja = crear("div", "acciones");
    caja.appendChild(crearBoton("Aprobar", "boton boton-chico", function () {
      resolverAccion(aprobarReclamo(reporte.id), "Reclamo aprobado. El usuario recibió su código.");
    }));
    caja.appendChild(crearBoton("Rechazar", "boton boton-secundario boton-chico", function () {
      resolverAccion(rechazarReclamo(reporte.id), "Reclamo rechazado.");
    }));
    tarjeta.appendChild(caja);
  } else {
    tarjeta.appendChild(crear("p", "vacio", "Abre el detalle para entregar con el código."));
  }
}

// Pinta las listas de la pantalla que corresponde al rol
function mostrarListas() {
  const filtros = leerFiltros();
  if (rolActual() === "administrador") {
    pintarLista("lista-activos", "vacio-activos",
      listarReportes(Object.assign({ estado: "activo" }, filtros)), agregarEstadoReclamo);
    pintarLista("lista-resueltos", "vacio-resueltos",
      listarReportes(Object.assign({ estado: "devuelto" }, filtros)));
    // Reclamos por atender: pendientes (aprobar o rechazar) y aprobados (entregar)
    const porAtender = listarReportes({ estado: "activo" }).filter(function (r) {
      return r.reclamo && (r.reclamo.estado === "pendiente" || r.reclamo.estado === "aprobado");
    });
    pintarLista("lista-reclamos", "vacio-reclamos", porAtender, extraReclamo);
  } else {
    pintarLista("lista-mis-reportes", "vacio-mis-reportes", listarMisReportes(filtros));
    pintarLista("lista-coincidencias", "vacio-coincidencias", listarCoincidencias(filtros), agregarEstadoReclamo);
  }
}

// Deja los filtros en "Todos" y repinta
function limpiarFiltros() {
  el("filtro-tipo").value = "";
  el("filtro-categoria").value = "";
  el("filtro-ubicacion").value = "";
  if (obtenerSesion()) mostrarListas();
}

// ===== Detalle y acciones =====

function pintarDetalleVacio() {
  el("detalle").innerHTML = "";
  el("detalle").appendChild(crear("p", "vacio", "Elige un reporte para ver su detalle."));
}

// Una fila "Título: valor" del detalle
function agregarFila(contenedor, titulo, valor) {
  const p = crear("p", "");
  p.appendChild(crear("strong", "", titulo + ": "));
  p.appendChild(document.createTextNode(valor));
  contenedor.appendChild(p);
}

// Muestra todos los datos de un reporte y las acciones que permite su rol
function mostrarDetalle(id) {
  const sesion = obtenerSesion();
  const reporte = obtenerReporte(id);
  const detalle = el("detalle");
  detalle.innerHTML = "";
  detalleActual = reporte ? reporte.id : null;
  if (!sesion) return;
  if (!reporte) {
    mostrarErrores(["El reporte no existe."]);
    pintarDetalleVacio();
    return;
  }
  const esAdministrador = sesion.rol === "administrador";

  detalle.appendChild(crear("h3", "", reporte.nombre));
  agregarFila(detalle, "Tipo", reporte.tipo === "perdido" ? "Perdido" : "Encontrado");
  agregarFila(detalle, "Categoría", reporte.categoria);
  agregarFila(detalle, "Descripción", reporte.descripcion);
  agregarFila(detalle, "Ubicación", reporte.ubicacion);
  agregarFila(detalle, "Fecha", reporte.fecha);
  agregarFila(detalle, "Contacto", reporte.contacto || "(sin alias)");
  if (reporte.telefono) agregarFila(detalle, "Teléfono", reporte.telefono);
  // Foto (D-018): solo si el reporte la tiene
  if (reporte.foto) {
    const foto = document.createElement("img");
    foto.src = reporte.foto;
    foto.alt = "Foto de " + reporte.nombre;
    foto.className = "foto-detalle";
    detalle.appendChild(foto);
  }
  if (reporte.tipo === "encontrado") agregarFila(detalle, "Lugar de custodia", reporte.custodia || "(sin dato)");
  if (esAdministrador) agregarFila(detalle, "Reportado por", reporte.autor);
  agregarFila(detalle, "Estado", reporte.estado === "devuelto" ? "Devuelto" : "Activo");
  if (reporte.estado === "devuelto") {
    agregarFila(detalle, "Fecha de resolución", reporte.fechaResolucion);
    // Trazabilidad del caso resuelto: quién reclamó, quién aprobó y quién cerró
    if (reporte.tipo === "encontrado" && reporte.reclamo) {
      agregarFila(detalle, "Reclamado por", reporte.reclamo.usuario + " (" + reporte.reclamo.fecha + ")");
      agregarFila(detalle, "Reclamo aprobado por", reporte.reclamo.aprobadoPor || "sin registro");
      agregarFila(detalle, "Entregado por", reporte.cerradoPor || "sin registro");
    } else {
      agregarFila(detalle, "Marcado como recuperado por", reporte.cerradoPor || "sin registro");
    }
  }

  if (reporte.estado === "activo") {
    if (esAdministrador) {
      pintarAccionesAdministrador(detalle, reporte);
    } else {
      pintarAccionesUsuario(detalle, reporte, sesion.usuario);
    }
  } else {
    pintarReabrir(detalle, reporte, sesion);
  }
}

// Reporte devuelto por error: el Administrador (o el dueño de un perdido) puede reabrirlo
function pintarReabrir(detalle, reporte, sesion) {
  const esAdministrador = sesion.rol === "administrador";
  const esMiPerdido = reporte.tipo === "perdido" && reporte.autor === sesion.usuario;
  if (!esAdministrador && !esMiPerdido) return;
  const acciones = crear("div", "acciones");
  acciones.appendChild(crearBoton("Reabrir (se cerró por error)", "boton boton-secundario", function () {
    resolverAccion(reabrirReporte(reporte.id), "Reporte reabierto. Vuelve a estar activo.");
  }));
  detalle.appendChild(acciones);
}

// Acciones del Usuario sobre un reporte activo
function pintarAccionesUsuario(detalle, reporte, usuario) {
  const acciones = crear("div", "acciones");

  if (reporte.tipo === "perdido") {
    if (reporte.autor === usuario) {
      acciones.appendChild(crearBoton("Ya lo recuperé", "boton", function () {
        resolverAccion(marcarDevuelto(reporte.id), "Qué bueno. El reporte quedó como devuelto.");
      }));
    }
    detalle.appendChild(acciones);
    return;
  }

  // Objeto encontrado: reclamar o seguir el reclamo
  const reclamo = reporte.reclamo;
  const esMio = Boolean(reclamo) && reclamo.usuario === usuario;
  if (!reclamo || reclamo.estado === "rechazado") {
    if (esMio) detalle.appendChild(crear("p", "vacio", "Tu reclamo anterior fue rechazado. Puedes volver a intentarlo."));
    acciones.appendChild(crearBoton("Reclamar este objeto", "boton", function () {
      resolverAccion(reclamarObjeto(reporte.id), "Reclamo enviado. La oficina lo revisará.");
    }));
  } else if (esMio && reclamo.estado === "pendiente") {
    detalle.appendChild(crear("p", "vacio", "Tu reclamo está pendiente: la oficina debe aprobarlo."));
  } else if (esMio && reclamo.estado === "aprobado") {
    detalle.appendChild(crear("p", "", "Tu reclamo fue aprobado. Tu código de verificación es:"));
    detalle.appendChild(crear("span", "codigo", reclamo.codigo));
    detalle.appendChild(crear("p", "vacio", "Díselo a la oficina cuando vayas a recoger el objeto."));
  } else {
    detalle.appendChild(crear("p", "vacio", "Otra persona ya está reclamando este objeto."));
  }
  // "No es mío": lo quita de mis coincidencias y, si lo había reclamado, retira el reclamo
  acciones.appendChild(crearBoton("No es mío", "boton boton-secundario", function () {
    resolverAccion(descartarCoincidencia(reporte.id), "Listo. Ese objeto ya no aparece en tus coincidencias.");
  }));
  detalle.appendChild(acciones);
}

// Acciones del Administrador sobre un reporte activo (nunca muestra el código)
function pintarAccionesAdministrador(detalle, reporte) {
  const acciones = crear("div", "acciones");

  if (reporte.tipo === "perdido") {
    acciones.appendChild(crearBoton("Marcar como recuperado", "boton", function () {
      resolverAccion(marcarDevuelto(reporte.id), "Reporte marcado como devuelto.");
    }));
    detalle.appendChild(acciones);
    return;
  }

  const reclamo = reporte.reclamo;
  if (!reclamo) {
    detalle.appendChild(crear("p", "vacio", "Nadie ha reclamado este objeto todavía."));
  } else if (reclamo.estado === "pendiente") {
    detalle.appendChild(crear("p", "", "Reclamo pendiente de " + reclamo.usuario + "."));
    acciones.appendChild(crearBoton("Aprobar", "boton", function () {
      resolverAccion(aprobarReclamo(reporte.id), "Reclamo aprobado. El usuario recibió su código.");
    }));
    acciones.appendChild(crearBoton("Rechazar", "boton boton-secundario", function () {
      resolverAccion(rechazarReclamo(reporte.id), "Reclamo rechazado.");
    }));
  } else if (reclamo.estado === "aprobado") {
    detalle.appendChild(crear("p", "", "Reclamo aprobado para " + reclamo.usuario + ". Pídele su código de verificación para entregar."));
    const campo = document.createElement("input");
    campo.type = "text";
    campo.id = "campo-codigo-entrega";
    campo.maxLength = 4;
    campo.placeholder = "Código";
    campo.setAttribute("aria-label", "Código de verificación");
    acciones.appendChild(campo);
    acciones.appendChild(crearBoton("Entregar", "boton", function () {
      resolverAccion(marcarDevuelto(reporte.id, campo.value), "Objeto entregado. Reporte marcado como devuelto.");
    }));
    // Si se aprobó por error o el objeto no era de esa persona
    acciones.appendChild(crearBoton("Cancelar reclamo", "boton boton-secundario", function () {
      resolverAccion(rechazarReclamo(reporte.id), "Reclamo cancelado. El objeto queda libre.");
    }));
  } else {
    detalle.appendChild(crear("p", "vacio", "El último reclamo (" + reclamo.usuario + ") fue rechazado."));
  }
  detalle.appendChild(acciones);
  pintarSugerencia(detalle, reporte);
}

// El Administrador elige un reporte perdido y le avisa a su dueño que este objeto puede ser el suyo
function pintarSugerencia(detalle, reporte) {
  const perdidos = listarReportes({ estado: "activo", tipo: "perdido" });
  detalle.appendChild(crear("h3", "", "Avisar a un usuario de una posible coincidencia"));
  if (reporte.sugeridoA && reporte.sugeridoA.length > 0) {
    detalle.appendChild(crear("p", "vacio", "Ya se avisó a: " + reporte.sugeridoA.join(", ") + "."));
  }
  if (perdidos.length === 0) {
    detalle.appendChild(crear("p", "vacio", "No hay reportes perdidos activos."));
    return;
  }
  const caja = crear("div", "acciones");
  const lista = document.createElement("select");
  lista.id = "campo-sugerir";
  lista.setAttribute("aria-label", "Reporte perdido al que se le avisa");
  perdidos.forEach(function (p) {
    const opcion = document.createElement("option");
    opcion.value = String(p.id);
    opcion.textContent = p.nombre + " (" + p.autor + ", " + p.categoria + ")";
    lista.appendChild(opcion);
  });
  caja.appendChild(lista);
  caja.appendChild(crearBoton("Avisar a este usuario", "boton boton-secundario", function () {
    resolverAccion(sugerirCoincidencia(reporte.id, lista.value), "Aviso enviado. El objeto ya aparece en las coincidencias de ese usuario.");
  }));
  detalle.appendChild(caja);
}

// ===== Notificaciones =====

// Actualiza el número de la campana (se oculta si es 0)
function actualizarContador() {
  const cantidad = contarNotificacionesNuevas();
  const contador = el("contador-notificaciones");
  contador.textContent = String(cantidad);
  contador.hidden = cantidad === 0;
}

// Pinta el panel (las nuevas resaltadas) y luego las marca como leídas
function pintarNotificaciones() {
  const lista = el("lista-notificaciones");
  lista.innerHTML = "";
  const notificaciones = listarNotificaciones();
  notificaciones.forEach(function (n) {
    const caja = crear("div", "notificacion" + (n.leida ? "" : " nueva"));
    caja.appendChild(document.createTextNode(n.mensaje));
    caja.appendChild(crear("small", "", n.fecha));
    lista.appendChild(caja);
  });
  el("vacio-notificaciones").hidden = notificaciones.length > 0;
  marcarNotificacionesLeidas();
  actualizarContador();
}

// Abre o cierra el panel de notificaciones con la campana
function alPulsarCampana() {
  const panel = el("panel-notificaciones");
  panel.hidden = !panel.hidden;
  if (!panel.hidden) {
    pintarNotificaciones();
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

// ===== Descarga de reportes en CSV para Excel (solo Administrador) =====

// Columnas del archivo: [título, campo del reporte]
const COLUMNAS_CSV = [
  ["Tipo", "tipo"],
  ["Objeto", "nombre"],
  ["Categoría", "categoria"],
  ["Descripción", "descripcion"],
  ["Ubicación", "ubicacion"],
  ["Fecha", "fecha"],
  ["Contacto", "contacto"],
  ["Estado", "estado"]
];

// Una celda CSV: entre comillas (las comillas internas se duplican; los saltos de línea se conservan).
// Si empieza con = + - @ se le antepone un apóstrofo para que Excel no lo ejecute como fórmula.
function celdaCsv(valor) {
  let texto = (valor === null || valor === undefined) ? "" : String(valor);
  if (/^[=+\-@\t\r]/.test(texto)) texto = "'" + texto;
  return '"' + texto.replace(/"/g, '""') + '"';
}

// Arma todo el texto del CSV: BOM UTF-8 (tildes y ñ en Excel), separador ";" y filas con salto de línea de Windows
function construirCsv(reportes) {
  const filas = [COLUMNAS_CSV.map(function (c) { return celdaCsv(c[0]); }).join(";")];
  reportes.forEach(function (r) {
    filas.push(COLUMNAS_CSV.map(function (c) { return celdaCsv(r[c[1]]); }).join(";"));
  });
  return "﻿" + filas.join("\r\n") + "\r\n";
}

// Se ejecuta al pulsar "Descargar reportes". Comprueba el rol aunque el botón esté oculto.
function alDescargarReportes() {
  if (rolActual() !== "administrador") {
    mostrarErrores(["Solo el administrador puede descargar los reportes."]);
    return;
  }
  const reportes = listarReportes(leerFiltros());
  if (reportes.length === 0) {
    mostrarErrores(["No hay reportes con esos filtros para descargar."]);
    return;
  }
  const archivo = new Blob([construirCsv(reportes)], { type: "text/csv;charset=utf-8" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = "reportes-objetos-perdidos.csv";
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(function () { URL.revokeObjectURL(enlace.href); }, 1000);
  mostrarErrores(["Se descargaron " + reportes.length + " reportes en reportes-objetos-perdidos.csv."], true);
}

// ===== Datos de ejemplo (solo Administrador) =====

// Pide confirmación y vuelve a la semilla (borra lo guardado, no cierra la sesión)
function alRestaurarEjemplos() {
  if (!confirm("Esto reemplaza todos los reportes por los datos de ejemplo. ¿Continuar?")) return;
  restaurarEjemplos();
  detalleActual = null;
  limpiarFiltros();
  refrescar();
  mostrarErrores(["Datos de ejemplo restaurados."], true);
}

// ===== Inicio =====

// Se ejecuta al cargar la página: llena desplegables, conecta eventos y muestra la pantalla
function iniciar() {
  llenarSelect(el("campo-categoria"), CATEGORIAS);
  llenarSelect(el("campo-ubicacion"), UBICACIONES);
  llenarSelect(el("campo-custodia"), CUSTODIAS);
  llenarSelect(el("filtro-categoria"), CATEGORIAS);
  llenarSelect(el("filtro-ubicacion"), UBICACIONES);

  // La fecha no puede ser futura y empieza en hoy
  el("campo-fecha").max = hoyTexto();
  el("campo-fecha").value = hoyTexto();

  el("form-login").addEventListener("submit", alIniciarSesion);
  el("btn-cerrar-sesion").addEventListener("click", alCerrarSesion);
  el("btn-campana").addEventListener("click", alPulsarCampana);
  el("form-reporte").addEventListener("submit", alEnviarFormulario);
  el("filtro-tipo").addEventListener("change", mostrarListas);
  el("filtro-categoria").addEventListener("change", mostrarListas);
  el("filtro-ubicacion").addEventListener("change", mostrarListas);
  el("btn-limpiar-filtros").addEventListener("click", limpiarFiltros);
  el("btn-restaurar-ejemplos").addEventListener("click", alRestaurarEjemplos);
  el("btn-descargar-csv").addEventListener("click", alDescargarReportes);

  // Si otra pestaña cambia los datos, esta se repinta sola (no si el Administrador escribe un código)
  window.addEventListener("storage", function () {
    if (document.activeElement && document.activeElement.id === "campo-codigo-entrega") return;
    refrescar();
  });

  refrescar();
}

// La pantalla arranca cuando la página y la base de datos (SQLite) están listas
document.addEventListener("DOMContentLoaded", function () {
  cuandoBaseLista(iniciar, function () {
    mostrarErrores(["No se pudo cargar la base de datos. Revisa que exista el archivo js/lib/sql-asm.js y recarga la página."]);
  });
});

// "Mostrar contraseña": deja ver lo que se escribe en el inicio de sesión
document.addEventListener("DOMContentLoaded", function () {
  const casilla = document.getElementById("ver-clave");
  const campo = document.getElementById("login-clave");
  if (!casilla || !campo) return;
  casilla.addEventListener("change", function () {
    campo.type = casilla.checked ? "text" : "password";
  });
});

// Modo claro / oscuro: se recuerda la elección; la primera vez se usa la del sistema
const ICONO_SOL = "\u2600\uFE0F";
const ICONO_LUNA = "\uD83C\uDF19";

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-tema", tema);
  const boton = document.getElementById("btn-tema");
  if (!boton) return;
  const destino = tema === "oscuro" ? "claro" : "oscuro";
  boton.textContent = tema === "oscuro" ? ICONO_SOL : ICONO_LUNA;
  boton.title = "Modo " + destino;
  boton.setAttribute("aria-label", "Cambiar a modo " + destino);
}

document.addEventListener("DOMContentLoaded", function () {
  let tema = cargarTema();
  if (tema === null) {
    const prefiereOscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    tema = prefiereOscuro ? "oscuro" : "claro";
  }
  aplicarTema(tema);
  const boton = document.getElementById("btn-tema");
  if (!boton) return;
  boton.addEventListener("click", function () {
    const nuevo = document.documentElement.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
    guardarTema(nuevo);
    aplicarTema(nuevo);
  });
});

// ===== Vistas: el menú de arriba parte la pantalla en partes independientes =====
// Administrador: Inicio (resumen), Registrar, Activos (con los reclamos) y Resueltos.
// Usuario: Inicio (resumen), Reportar, Mis reportes y Coincidencias.
// Cada sección de index.html dice en data-vista en qué vistas aparece; el CSS oculta las demás.
var vistaActual = null;
const VISTAS = {
  administrador: ["inicio", "registrar", "activos", "resueltos"],
  usuario: ["inicio", "registrar", "mis", "coincidencias"]
};
const VISTA_INICIAL = { administrador: "inicio", usuario: "inicio" };

// Muestra una vista. Con abrir en true despliega sus secciones (al entrar o al cambiar de vista).
function aplicarVista(vista, abrir) {
  const sesion = obtenerSesion();
  if (!sesion) {
    vistaActual = null;
    document.body.removeAttribute("data-vista");
    // Sin sesión se olvida la vista guardada: quien entre después empieza en Inicio
    try { history.replaceState(null, "", location.href.split("#")[0]); } catch (e) { /* no pasa nada */ }
    return;
  }
  if (VISTAS[sesion.rol].indexOf(vista) === -1) {
    vista = VISTA_INICIAL[sesion.rol];
  }
  vistaActual = vista;
  document.body.setAttribute("data-vista", vista);
  document.querySelectorAll(".menu-anclas a[data-ir]").forEach(function (enlace) {
    if (enlace.dataset.ir === vista && enlace.dataset.rol === sesion.rol) {
      enlace.setAttribute("aria-current", "page");
    } else {
      enlace.removeAttribute("aria-current");
    }
  });
  if (abrir) {
    document.querySelectorAll("main [data-vista]").forEach(function (seccion) {
      if (seccion.dataset.vista.split(" ").indexOf(vista) === -1) return;
      seccion.querySelectorAll("details.desplegable:not(.tutorial)").forEach(function (d) { d.open = true; });
    });
    try {
      history.replaceState(null, "", location.href.split("#")[0] + "#" + vista); // así la vista se conserva al recargar
    } catch (e) {
      // Algunos navegadores no lo permiten al abrir el archivo con doble clic: no pasa nada.
    }
  }
}

// Clic en el menú o en los botones de la portada: cambia de vista sin recargar
document.addEventListener("click", function (evento) {
  const enlace = evento.target.closest ? evento.target.closest("[data-ir]") : null;
  if (!enlace || !obtenerSesion()) return;
  evento.preventDefault();
  if (enlace.dataset.ir !== vistaActual) {
    detalleActual = null;
    pintarDetalleVacio();
    mostrarErrores([]);
  }
  aplicarVista(enlace.dataset.ir, true);
  document.querySelector("main").scrollIntoView({ behavior: "smooth", block: "start" });
});

// Pinta la vista Inicio: un recuadro por cada sección, con su resumen y un botón para ir a ella.
// Cuenta sin filtros, para que el resumen siempre muestre el total real.
function pintarInicio() {
  const sesion = obtenerSesion();
  if (!sesion) return;
  let recuadros;
  if (sesion.rol === "administrador") {
    const activos = listarReportes({ estado: "activo" });
    const reclamos = activos.filter(function (r) {
      return r.reclamo && (r.reclamo.estado === "pendiente" || r.reclamo.estado === "aprobado");
    });
    recuadros = [
      { vista: "activos", titulo: "Reportes activos", numero: activos.length,
        texto: reclamos.length === 0 ? "Sin reclamos por atender." : "Reclamos por atender: " + reclamos.length + ".", boton: "Ver activos" },
      { vista: "resueltos", titulo: "Reportes resueltos", numero: listarReportes({ estado: "devuelto" }).length,
        texto: "Objetos ya devueltos a su dueño.", boton: "Ver resueltos" },
      { vista: "registrar", titulo: "Registrar", numero: null,
        texto: "Registra un objeto encontrado y su lugar de custodia.", boton: "Registrar un objeto" }
    ];
  } else {
    recuadros = [
      { vista: "mis", titulo: "Mis reportes", numero: listarMisReportes({}).length,
        texto: "Los objetos que has reportado como perdidos.", boton: "Ver mis reportes" },
      { vista: "coincidencias", titulo: "Coincidencias", numero: listarCoincidencias({}).length,
        texto: "Objetos encontrados que podrían ser tuyos.", boton: "Ver coincidencias" },
      { vista: "registrar", titulo: "Reportar", numero: null,
        texto: "Reporta un objeto que perdiste en el campus.", boton: "Reportar un objeto" }
    ];
  }
  const caja = el("resumen-inicio");
  caja.textContent = "";
  recuadros.forEach(function (r) {
    const recuadro = document.createElement("div");
    recuadro.className = "recuadro-inicio";
    const titulo = document.createElement("h3");
    titulo.textContent = r.titulo;
    recuadro.appendChild(titulo);
    if (r.numero !== null) {
      const numero = document.createElement("p");
      numero.className = "numero-inicio";
      numero.textContent = r.numero;
      recuadro.appendChild(numero);
    }
    const texto = document.createElement("p");
    texto.textContent = r.texto;
    recuadro.appendChild(texto);
    const boton = document.createElement("a");
    boton.className = "boton boton-secundario boton-chico";
    boton.href = "#" + r.vista;
    boton.dataset.ir = r.vista;
    boton.textContent = r.boton;
    recuadro.appendChild(boton);
    caja.appendChild(recuadro);
  });
}
