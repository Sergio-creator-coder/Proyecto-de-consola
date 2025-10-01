const fs = require('fs');
const { preguntar } = require('../pregunta');

async function eliminpac() {
  const idEliminar = await preguntar("Ingrese el ID del paciente a eliminar: ");
  const archivo = 'pacientes.json';
  if (!fs.existsSync(archivo)) {
    console.log("No hay pacientes registrados.");
    return;
  }
  const contenido = fs.readFileSync(archivo, 'utf8');
  let pacientes = JSON.parse(contenido);
  const antes = pacientes.length;
  pacientes = pacientes.filter(pac => pac.id !== idEliminar);
  if (pacientes.length === antes) {
    console.log("No se encontró ningún paciente con ese ID.");
  } else {
    fs.writeFileSync(archivo, JSON.stringify(pacientes, null, 2));
    console.log("Paciente eliminado correctamente.");
  }
}

module.exports = { eliminpac };