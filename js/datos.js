// datos.js — Persona A
// Único módulo que toca localStorage. Contrato en docs/03-MODELO-DATOS.md.

var CLAVE_REPORTES = "campusRescue.reportes";

// Datos de ejemplo (todos ficticios). Es una función para entregar siempre una copia nueva.
function semilla() {
  return [
    { id: 1, tipo: "encontrado", nombre: "Mochila negra", categoria: "Bolsos y mochilas",
      descripcion: "Mochila negra con un llavero rojo y cuadernos adentro.",
      ubicacion: "Biblioteca", fecha: "2026-11-09", contacto: "lector22",
      estado: "activo", fechaResolucion: null },
    { id: 2, tipo: "perdido", nombre: "Calculadora científica", categoria: "Tecnología",
      descripcion: "Calculadora gris con una calcomanía de estrella atrás.",
      ubicacion: "Salones", fecha: "2026-11-10", contacto: "mate_fan",
      estado: "activo", fechaResolucion: null },
    { id: 3, tipo: "encontrado", nombre: "Llaves con llavero azul", categoria: "Llaves",
      descripcion: "Tres llaves y un llavero azul en forma de balón.",
      ubicacion: "Cafetería", fecha: "2026-11-10", contacto: "porteria1",
      estado: "activo", fechaResolucion: null },
    { id: 4, tipo: "perdido", nombre: "Casco de moto rojo", categoria: "Cascos",
      descripcion: "Casco rojo talla M con visor transparente.",
      ubicacion: "Parqueadero", fecha: "2026-11-08", contacto: "motero07",
      estado: "activo", fechaResolucion: null },
    { id: 5, tipo: "encontrado", nombre: "Carné estudiantil", categoria: "Documentos",
      descripcion: "Carné a nombre de un estudiante ficticio de Sistemas.",
      ubicacion: "Laboratorios", fecha: "2026-11-07", contacto: "lab_monitor",
      estado: "devuelto", fechaResolucion: "2026-11-09" },
    { id: 6, tipo: "perdido", nombre: "Buzo gris con capucha", categoria: "Ropa y accesorios",
      descripcion: "Buzo gris talla L con un logo pequeño en el pecho.",
      ubicacion: "Zonas deportivas", fecha: "2026-11-06", contacto: "corredor3",
      estado: "devuelto", fechaResolucion: "2026-11-08" },
    { id: 7, tipo: "encontrado", nombre: "Billetera café", categoria: "Billeteras o carteras",
      descripcion: "Billetera de cuero café, sin dinero, con una foto.",
      ubicacion: "Portería", fecha: "2026-11-10", contacto: "porteria1",
      estado: "activo", fechaResolucion: null }
  ];
}

// Devuelve la lista guardada. La primera vez (no existe la clave) guarda y devuelve la semilla.
// Si lo guardado está dañado, devuelve una lista vacía para que la app no se rompa.
function cargar() {
  var texto = null;
  try {
    texto = localStorage.getItem(CLAVE_REPORTES);
  } catch (e) {
    return [];
  }
  if (texto === null) {
    var inicial = semilla();
    guardar(inicial);
    return inicial;
  }
  try {
    var lista = JSON.parse(texto);
    if (!Array.isArray(lista)) {
      return [];
    }
    // Descarta elementos que no sean reportes (por si alguien dañó lo guardado).
    return lista.filter(function (r) {
      return r !== null && typeof r === "object" && typeof r.id === "number";
    });
  } catch (e) {
    return [];
  }
}

// Guarda la lista completa de reportes.
function guardar(lista) {
  try {
    localStorage.setItem(CLAVE_REPORTES, JSON.stringify(lista));
  } catch (e) {
    // Sin espacio o sin permiso: no se puede guardar, pero la app sigue funcionando.
  }
}

// Reemplaza todo lo guardado por los datos de ejemplo y los devuelve.
function restaurarEjemplos() {
  var inicial = semilla();
  guardar(inicial);
  return inicial;
}
