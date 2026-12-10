'use strict';

// Elementos del formulario (no modifiques los IDs del HTML).
const formulario = document.getElementById('form-asesoria');
const selectorTema = document.getElementById('tema');
const campoDetalle = document.getElementById('detalle');
const casillaAceptar = document.getElementById('aceptar');
const botonEnviar = document.getElementById('enviar');
const resultado = document.getElementById('resultado');

// 10. Actualizar el estado de los controles (1 punto)
function actualizarEstado() {
  // TODO: Comprueba que se haya seleccionado un tema y el detalle tenga al menos 6 caracteres,
  // sin contar espacios al principio o al final.
  
  // TODO: Si los datos no están completos, desmarca la casilla de verificación.

  // TODO: Habilita la casilla solo cuando los datos estén completos.

  // TODO: Habilita el botón únicamente si los datos están completos y la casilla marcada.
  
}

// 11. Gestionar el envío del formulario (1 punto)
function enviarSolicitud(evento) {
  // TODO: Evita que el formulario recargue la página.
  
  // TODO: Comprueba de nuevo las condiciones antes de mostrar la confirmación.
  
  // TODO: Si el botón está habilitado, muestra la confirmación.
      // TODO: Añade la clase 'mensaje ok' a resultado.
      // TODO: Escribe el tema elegido en resultado.textContent.
  
}

// 12. Crear los eventos (0,5 puntos)
// TODO: Actualiza el estado cuando se cambie el tema, el detalle o la casilla.

// TODO: Asocia enviarSolicitud al evento 'submit' del formulario.
