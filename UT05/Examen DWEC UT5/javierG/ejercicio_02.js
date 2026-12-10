'use strict';

// Elementos del formulario y del área de mensajes.
const formulario = document.getElementById('form-alta');
const campoNombre = document.getElementById('nombre');
const campoCorreo = document.getElementById('correo');
const campoTelefono = document.getElementById('telefono');
const campoDni = document.getElementById('dni');
const resultado = document.getElementById('resultado');

// Letras de control del DNI ordenadas según el resto de la división entre 23.
const letrasDni = 'TRWAGMYFPDXBNJZSQVHLCKE';

// 5-8. Validar los datos al enviar el formulario (2 puntos)
function validarInscripcion(evento) {
  // Pista: resultado.className puede ser 'mensaje error' o 'mensaje ok'.
  // TODO: Evita el envío convencional del formulario y la recarga de la página.
  

  // TODO: Elimina espacios sobrantes y comprueba que el nombre no esté vacío.


  // TODO: Chequea el correo con la validación HTML5 del propio campo.


  // TODO: Valida que el teléfono tenga 9 cifras y empiece por 6 o 9.
  // Pista: usa una expresión regular anclada al inicio y al final del texto.
  

  // TODO: Comprueba el formato del DNI (8 cifras y una letra) y su letra de control.
  // Pista: el número módulo (resto) 23 indica la posición de la letra en letrasDni.


  // TODO: Informa de los errores o de la inscripción válida en resultado.


}

// 9.TODO: Crea el envento que contrala el envío del formulario. (0,5 puntos)
