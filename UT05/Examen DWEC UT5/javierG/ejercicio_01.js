'use strict';

// Elementos del DOM (no cambies los IDs definidos en el HTML).
const selectorSala = document.getElementById('sala');
const campoPersonas = document.getElementById('personas');
const botonReservar = document.getElementById('reservar');
const resultado = document.getElementById('resultado');

// Aforo máximo permitido para cada sala.
const aforos = {
  'Aula Norte': 20,
  'Laboratorio Web': 16,
  'Sala Creativa': 10,
};
// Cargador de salas en el selector. No modifiques este código.
for (const sala in aforos) {
  selectorSala.appendChild(new Option(sala, sala));
}

// 1-4. Comprobar la solicitud de reserva (2,5 puntos)
function comprobarReserva() {
  const numeroPersonas = Number(campoPersonas.value);
  const nombreSala = selectorSala.value; 
  const aforoSala = aforos[selectorSala.value];
  // Pista: resultado.className puede ser 'mensaje error' o 'mensaje ok'.
  // TODO: Si la sala está vacía, muestra un error con el mensaje "Selecciona una sala!".
  if(selectorSala.value === ''){
    resultado.innerText = "Selecciona una sala!";
    resultado.className = 'mensaje error';
    return;
  };

  // TODO: Si el número de personas no es un entero positivo, muestra un error diciendo "El número de personas debe de ser mayor o igual a cero".
  
  if( !Number.isInteger(numeroPersonas) || numeroPersonas < 1){
    resultado.innerText = "El número de personas debe de ser mayor o igual a cero";
    resultado.className = 'mensaje error';
    return;
  };

  // TODO: Si el número de personas excede el aforo de la sala, muestra un error diciendo "El aforo máximo para la sala (NOMBRE DE LA SALA) es de (AFORO DE LA SALA) personas.".
  
  if( numeroPersonas > aforoSala){
    resultado.innerText = `El aforo máximo para la sala ${nombreSala} es de ${aforoSala} personas.`;
    resultado.className = 'mensaje error';
    return;
  }

  // En caso contrario, muestra un mensaje de confirmación diciendo "Reserva realizada para (NÚMERO DE PERSONAS) personas en la sala (NOMBRE DE LA SALA).".
  resultado.innerText = `Reserva realizada para ${numeroPersonas} personas en la sala ${nombreSala}.`;
  resultado.className = 'mensaje ok';
}

// TODO: Crea el evento que llame a la función cuando se envíe el formulario.
botonReservar.addEventListener("click", (evento) => {
  evento.preventDefault();
  comprobarReserva();
  //evento.currentTarget.dispatchEvent();
  //this.
  //document();
  //document.
});