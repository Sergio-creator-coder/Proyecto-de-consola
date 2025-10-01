const fs = require('fs');
const { preguntar } = require('../pregunta');

async function eliminmed() {
  const idEliminar = await preguntar("Ingrese el ID del medicamento a eliminar: ");
  const archivo = 'dato.json';
  if (!fs.existsSync(archivo)) {
    console.log("No hay medicamentos registrados.");
    return;
  }
  const contenido = fs.readFileSync(archivo, 'utf8');
  let medicamentos = JSON.parse(contenido);
  const antes = medicamentos.length;
  medicamentos = medicamentos.filter(med => med.id !== idEliminar);
  if (medicamentos.length === antes) {
    console.log("No se encontró ningún medicamento con ese ID.");
  } else {
    fs.writeFileSync(archivo, JSON.stringify(medicamentos, null, 2));
    console.log("Medicamento eliminado correctamente.");
  }
}
module.exports = { eliminmed };