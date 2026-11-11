// ui.js — Pantalla, eventos y mensajes de error (Persona B).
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
const CAMPOS = ["tipo", "nombre", "categoria", "descripcion", "ubicacion", "fecha", "contacto"];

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

// ===== Formulario =====

// Lee los valores del formulario en un objeto (todo texto)
function leerFormulario() {
  const datos = {};
  CAMPOS.forEach(function (campo) {
    datos[campo] = el("campo-" + campo).value;
  });
  return datos;
}

// Deja el formulario vacío y sin errores
function limpiarFormulario() {
  el("form-reporte").reset();
  limpiarErroresCampos();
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

// Se ejecuta al enviar el formulario
function alEnviarFormulario(evento) {
  evento.preventDefault();
  ocultarPreguntaDuplicado();
  mostrarErrores([]);

  const datos = leerFormulario();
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
  const resultado = crearReporte(datos);
  terminarGuardado(resultado, "Reporte guardado.");
}

// Cierra el guardado: muestra errores o éxito, limpia y repinta
function terminarGuardado(resultado, mensajeExito) {
  if (!resultado.ok) {
    mostrarErroresFormulario(resultado.errores);
    return;
  }
  ocultarPreguntaDuplicado();
  limpiarFormulario();
  mostrarErrores([mensajeExito], true);
  mostrarLista();
  mostrarDetalle(resultado.reporte.id);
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

// Lee los tres filtros
function leerFiltros() {
  return {
    tipo: el("filtro-tipo").value,
    categoria: el("filtro-categoria").value,
    ubicacion: el("filtro-ubicacion").value
  };
}

// Crea la tarjeta de un reporte (clic o Enter abre el detalle)
function crearTarjeta(reporte) {
  const tarjeta = crear("article", "tarjeta" + (reporte.estado === "devuelto" ? " resuelta" : ""));
  tarjeta.tabIndex = 0;
  tarjeta.appendChild(crear("span", "etiqueta", reporte.tipo === "perdido" ? "Perdido" : "Encontrado"));
  tarjeta.appendChild(crear("h3", "", reporte.nombre));
  tarjeta.appendChild(crear("p", "", reporte.categoria + " · " + reporte.ubicacion));
  const fecha = reporte.estado === "devuelto"
    ? "Devuelto el " + reporte.fechaResolucion
    : reporte.fecha;
  tarjeta.appendChild(crear("p", "", fecha));
  tarjeta.addEventListener("click", function () { mostrarDetalle(reporte.id); });
  tarjeta.addEventListener("keydown", function (e) {
    if (e.key === "Enter") mostrarDetalle(reporte.id);
  });
  return tarjeta;
}

// Pinta una lista y muestra u oculta su mensaje de "vacío"
function pintarLista(idLista, idVacio, reportes) {
  const lista = el(idLista);
  lista.innerHTML = "";
  reportes.forEach(function (r) { lista.appendChild(crearTarjeta(r)); });
  el(idVacio).hidden = reportes.length > 0;
}

// Pinta activos y resueltos con los filtros actuales
function mostrarLista() {
  const filtros = leerFiltros();
  pintarLista("lista-activos", "vacio-activos",
    listarReportes(Object.assign({ estado: "activo" }, filtros)));
  pintarLista("lista-resueltos", "vacio-resueltos",
    listarReportes(Object.assign({ estado: "devuelto" }, filtros)));
}

// Deja los filtros en "Todos" y repinta
function limpiarFiltros() {
  el("filtro-tipo").value = "";
  el("filtro-categoria").value = "";
  el("filtro-ubicacion").value = "";
  mostrarLista();
}

// ===== Rol (RF-05) =====

// Rol actual: "usuario" (crea y consulta) o "administrador" (además marca devuelto).
// No se guarda: al recargar vuelve a "usuario".
let rolActual = "usuario";

function esAdministrador() {
  return rolActual === "administrador";
}

// Aplica el rol: muestra u oculta lo exclusivo del administrador y repinta el detalle
function aplicarRol() {
  el("panel-restaurar").hidden = !esAdministrador();
  if (detalleActual !== null) mostrarDetalle(detalleActual);
}

// ===== Detalle =====

// Id del reporte que se ve en el detalle (null si ninguno)
let detalleActual = null;

// Muestra todos los datos de un reporte; si está activo, ofrece "Marcar devuelto"
function mostrarDetalle(id) {
  const reporte = obtenerReporte(id);
  const detalle = el("detalle");
  detalle.innerHTML = "";
  detalleActual = reporte ? reporte.id : null;
  if (!reporte) {
    mostrarErrores(["El reporte no existe."]);
    detalle.appendChild(crear("p", "vacio", "Elige un reporte para ver su detalle."));
    return;
  }

  detalle.appendChild(crear("h3", "", reporte.nombre));
  const filas = [
    ["Tipo", reporte.tipo === "perdido" ? "Perdido" : "Encontrado"],
    ["Categoría", reporte.categoria],
    ["Descripción", reporte.descripcion],
    ["Ubicación", reporte.ubicacion],
    ["Fecha", reporte.fecha],
    ["Contacto", reporte.contacto || "(sin alias)"],
    ["Estado", reporte.estado === "devuelto" ? "Devuelto" : "Activo"]
  ];
  if (reporte.estado === "devuelto") filas.push(["Fecha de resolución", reporte.fechaResolucion]);

  filas.forEach(function (fila) {
    const p = crear("p", "");
    p.appendChild(crear("strong", "", fila[0] + ": "));
    p.appendChild(document.createTextNode(fila[1]));
    detalle.appendChild(p);
  });

  if (reporte.estado === "activo" && !esAdministrador()) {
    detalle.appendChild(crear("p", "vacio", "Solo el administrador puede marcar este reporte como devuelto."));
  }
  if (reporte.estado === "activo" && esAdministrador()) {
    const boton = crear("button", "boton", "Marcar devuelto");
    boton.type = "button";
    boton.addEventListener("click", function () {
      const resultado = marcarDevuelto(reporte.id);
      if (!resultado.ok) {
        mostrarErrores(resultado.errores);
        return;
      }
      mostrarErrores(["Reporte marcado como devuelto."], true);
      mostrarLista();
      mostrarDetalle(reporte.id);
    });
    detalle.appendChild(boton);
  }
}

// ===== Datos de ejemplo =====

// Pide confirmación y vuelve a la semilla (borra lo guardado)
function alRestaurarEjemplos() {
  if (!confirm("Esto reemplaza todos los reportes por los datos de ejemplo. ¿Continuar?")) return;
  restaurarEjemplos();
  limpiarFiltros();
  detalleActual = null;
  el("detalle").innerHTML = "";
  el("detalle").appendChild(crear("p", "vacio", "Elige un reporte para ver su detalle."));
  mostrarErrores(["Datos de ejemplo restaurados."], true);
}

// ===== Inicio =====

// Se ejecuta al cargar la página: llena desplegables, conecta eventos, pinta
function iniciar() {
  llenarSelect(el("campo-categoria"), CATEGORIAS);
  llenarSelect(el("campo-ubicacion"), UBICACIONES);
  llenarSelect(el("filtro-categoria"), CATEGORIAS);
  llenarSelect(el("filtro-ubicacion"), UBICACIONES);

  // La fecha no puede ser futura y empieza en hoy
  el("campo-fecha").max = hoyTexto();
  el("campo-fecha").value = hoyTexto();

  el("form-reporte").addEventListener("submit", alEnviarFormulario);
  el("filtro-tipo").addEventListener("change", mostrarLista);
  el("filtro-categoria").addEventListener("change", mostrarLista);
  el("filtro-ubicacion").addEventListener("change", mostrarLista);
  el("btn-limpiar-filtros").addEventListener("click", limpiarFiltros);
  el("btn-restaurar-ejemplos").addEventListener("click", alRestaurarEjemplos);
  el("selector-rol").addEventListener("change", function () {
    rolActual = el("selector-rol").value;
    aplicarRol();
  });
  aplicarRol();

  mostrarLista();
}

document.addEventListener("DOMContentLoaded", iniciar);
