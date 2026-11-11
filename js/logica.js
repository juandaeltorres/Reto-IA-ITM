// logica.js — Persona A
// Reglas y validaciones. Usa cargar() y guardar() de datos.js. Contrato en docs/03-MODELO-DATOS.md.
// Ninguna función lanza errores a la pantalla: devuelven mensajes en español.

var TIPOS = ["perdido", "encontrado"];

var CATEGORIAS = [
  "Tecnología", "Ropa y accesorios", "Bolsos y mochilas", "Llaves",
  "Cascos", "Billeteras o carteras", "Documentos", "Otro"
];

var UBICACIONES = [
  "Biblioteca", "Cafetería", "Salones", "Laboratorios",
  "Zonas deportivas", "Parqueadero", "Portería", "Otro"
];

// ---------- Ayudas internas ----------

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
    contacto: texto(d.contacto)
  };
}

// Fecha de hoy como "AAAA-MM-DD" (hora del computador).
function hoy() {
  var f = new Date();
  var mes = String(f.getMonth() + 1).padStart(2, "0");
  var dia = String(f.getDate()).padStart(2, "0");
  return f.getFullYear() + "-" + mes + "-" + dia;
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

// Busca la posición de un reporte por id (-1 si no está).
function posicionPorId(lista, id) {
  var buscado = Number(id);
  for (var i = 0; i < lista.length; i++) {
    if (lista[i] && lista[i].id === buscado) {
      return i;
    }
  }
  return -1;
}

// ---------- Contrato ----------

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
  return errores;
}

// Devuelve el reporte activo parecido (mismo tipo, nombre, ubicación y fecha) o null.
function buscarDuplicado(datos) {
  var d = limpiarDatos(datos);
  var lista = cargar();
  for (var i = 0; i < lista.length; i++) {
    var r = lista[i];
    if (r && r.estado === "activo" &&
        r.tipo === d.tipo &&
        texto(r.nombre).toLowerCase() === d.nombre.toLowerCase() &&
        r.ubicacion === d.ubicacion &&
        r.fecha === d.fecha) {
      return r;
    }
  }
  return null;
}

// Valida y guarda un reporte nuevo. Guarda aunque exista uno parecido (la pantalla pregunta antes).
function crearReporte(datos) {
  var errores = validarReporte(datos);
  if (errores.length > 0) {
    return resultadoError(errores);
  }
  var d = limpiarDatos(datos);
  var lista = cargar();
  var mayorId = 0;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i] && typeof lista[i].id === "number" && lista[i].id > mayorId) {
      mayorId = lista[i].id;
    }
  }
  var reporte = {
    id: mayorId + 1,
    tipo: d.tipo,
    nombre: d.nombre,
    categoria: d.categoria,
    descripcion: d.descripcion,
    ubicacion: d.ubicacion,
    fecha: d.fecha,
    contacto: d.contacto,
    estado: "activo",
    fechaResolucion: null
  };
  lista.push(reporte);
  guardar(lista);
  return resultadoOk(reporte);
}

// Cambia los datos de un reporte activo. Conserva id, estado y fechaResolucion.
function actualizarReporte(id, datos) {
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  if (pos === -1) {
    return resultadoError(["El reporte no existe."]);
  }
  if (lista[pos].estado === "devuelto") {
    return resultadoError(["No se puede modificar un reporte devuelto."]);
  }
  var errores = validarReporte(datos);
  if (errores.length > 0) {
    return resultadoError(errores);
  }
  var d = limpiarDatos(datos);
  var r = lista[pos];
  r.tipo = d.tipo;
  r.nombre = d.nombre;
  r.categoria = d.categoria;
  r.descripcion = d.descripcion;
  r.ubicacion = d.ubicacion;
  r.fecha = d.fecha;
  r.contacto = d.contacto;
  guardar(lista);
  return resultadoOk(r);
}

// Lista filtrada. Un filtro vacío o ausente significa "todos". Del más reciente al más antiguo.
function listarReportes(filtros) {
  var f = filtros || {};
  var estado = texto(f.estado);
  var tipo = texto(f.tipo);
  var categoria = texto(f.categoria);
  var ubicacion = texto(f.ubicacion);

  var resultado = cargar().filter(function (r) {
    if (!r) { return false; }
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

// Devuelve el reporte con ese id, o null si no existe.
function obtenerReporte(id) {
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  return pos === -1 ? null : lista[pos];
}

// Marca el reporte como devuelto con la fecha de hoy.
function marcarDevuelto(id) {
  var lista = cargar();
  var pos = posicionPorId(lista, id);
  if (pos === -1) {
    return resultadoError(["El reporte no existe."]);
  }
  if (lista[pos].estado === "devuelto") {
    return resultadoError(["El reporte ya estaba devuelto."]);
  }
  lista[pos].estado = "devuelto";
  lista[pos].fechaResolucion = hoy();
  guardar(lista);
  return resultadoOk(lista[pos]);
}
