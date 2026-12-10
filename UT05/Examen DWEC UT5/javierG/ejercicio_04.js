'use strict';

// Controles del formulario y nombre de la cookie.
const selectorTema = document.getElementById('tema');
const casillaAvisos = document.getElementById('avisos');
const resultado = document.getElementById('resultado');
const nombreCookie = 'preferenciasPortal';
const btnGuardar = document.getElementById('guardar');
const btnBorrar = document.getElementById('borrar');

// 13. Función para guardar una cookie con nombre, valor y tiempo de vida en días. (0,4 puntos)
function setCookie(nombre, valor, dias = 7) {
  // TODO: Transformamos los días a segundos (1 día = 86400 segundos)
  
  // TODO: Guardamos la cookie con el nombre, valor, tiempo de vida y path.
  
}

// 14. Función para eliminar una cookie por su nombre (y su evento). (0,25 puntos)
function deleteCookie(nombre) {
  // TODO: Eliminamos la cookie poniendo su valor a vacío y max-age a 0.
  
}

// 15. Función para obtener el valor de una cookie por su nombre. (0,5 puntos)
function getCookie(nombre) {
  // TODO: Obtenemos todas las cookies y las separamos('; ') en un array.
  
  // TODO: Filtramos el array por nombre de la cookie, quedandonos con la que nos interesa (nombre=valor).
  
  // TODO: Si la cookie existe (el array tiene al menos un elemento):
  
        // TODO: Devolvemos solo el VALOR decodificado de la cookie.
  
  

  // Si no, devolvemos null.
  return null;
}

// 16. Leer las preferencias guardadas al cargar la página (0,75 puntos)
function cargarPreferencias() {
  // TODO: Obten la cookie cuyo nombre sea 'preferencias'.
  
  // TODO: Si hay preferencias, decodifica su valor y conviértelo desde JSON a un objeto.
  
      // TODO: Intenta(try) convertir la cadena JSON a un objeto.
    
      
      // TODO: Comprueba que los valores son válidos antes de actualizar los controles.
      
    
      // TODO: En caso de error, haz un console.error con el error.
    
  
}

// 17. Guardar las preferencias actuales (y su evento) (0,60 puntos)
function guardarPreferencias() {
  // TODO: Crea un objeto llamado 'preferencias' con tema y avisos.

  

  // TODO: Convierte el objeto a un string con JSON...
  
  // TODO: Guarda el valor en una cookie con nombre 'preferencias' que caduque en 30 días.
  
  // TODO: Informa al usuario del resultado en resultado.textContent.
  
}


// TODO: Crea un evento para que cuando se pulse el botón 'guardar' se llame a la función guardarPreferencias.

// TODO: Crea un evento para que cuando se pulse el botón 'borrar' se llame a la función deleteCookie y se informe al usuario.




// NO TOQUES NADA MÁS ABAJO DE ESTA LÍNEA
document.addEventListener('DOMContentLoaded', () => {
  // carga las preferencias al iniciar la página
  cargarPreferencias();
  // actualiza el tema según la preferencia guardada
  actualizarTema();
  // evento para actualizar el tema en tiempo real
  selectorTema.addEventListener('change', actualizarTema);
});

// Función para actualizar el tema de la página según la selección del usuario.
function actualizarTema() {
  if (selectorTema.value === 'oscuro') {
    document.head.querySelector('link[rel="stylesheet"]').href = 'styles/oscuro.css';
  } else {
    document.head.querySelector('link[rel="stylesheet"]').href = 'styles/claro.css';
  }
}
