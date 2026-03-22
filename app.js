// Paso 2: Recopilación de datos
// const para nombre y ocupacion porque no van a cambiar
// let para edad porque más adelante la reasignamos al confirmarla

const nombre = prompt("¿Cuál es tu nombre completo?");
let edad = prompt("¿Cuántos años tienes?");
const ocupacion = prompt("¿Cuál es tu ocupación?");

// se pide de nuevo la edad y se reasigna con let
let edadConfirmada = prompt("Confirma tu edad:");
edad = edadConfirmada;


// Paso 3: Conversión de tipos y validación

// prompt siempre retorna string, hay que convertir a número
const edadNumerica = parseInt(edad);

if (isNaN(edadNumerica)) {
  alert("La edad ingresada no es válida.");
  throw new Error("Edad no es un número.");
} else if (edadNumerica < 18) {
  alert("Debes ser mayor de 18 años para continuar.");
  throw new Error("Usuario menor de edad.");
}


// Paso 4: Función para crear el perfil

function crearPerfil(nombre, edad, ocupacion) {
  // verificamos que el nombre no esté vacío
  if (nombre === "" || nombre === null) {
    throw new Error("El nombre no puede estar vacío.");
  }

  const mensaje = `Hola, ${nombre}. Tienes ${edad} años y eres un/a ${ocupacion}.`;
  console.log(mensaje);
  return mensaje;
}

crearPerfil(nombre, edadNumerica, ocupacion);


// Paso 5: Hobbies con array y bucle

const hobbies = [];

for (let i = 1; i <= 3; i++) {
  const hobby = prompt(`Ingresa tu hobby #${i}:`);
  hobbies.push(hobby);
}

console.log("Tus hobbies:");
hobbies.forEach(hobby => console.log("-", hobby));


// Paso 6: Objeto con todos los datos y renderizado en el DOM

const perfilUsuario = {
  nombre: nombre,
  edad: edadNumerica,
  ocupacion: ocupacion,
  hobbies: hobbies
};

const contenedor = document.getElementById("perfil-container");

contenedor.innerHTML = `
  <h2>${perfilUsuario.nombre}</h2>
  <p><strong>Edad:</strong> ${perfilUsuario.edad} años</p>
  <p><strong>Ocupación:</strong> ${perfilUsuario.ocupacion}</p>
  <p><strong>Hobbies:</strong></p>
  <ul>
    ${perfilUsuario.hobbies.map(h => `<li>${h}</li>`).join("")}
  </ul>
`;
