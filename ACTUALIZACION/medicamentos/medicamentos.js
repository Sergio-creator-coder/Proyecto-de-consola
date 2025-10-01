const fs = require('fs');
const { preguntar } = require('../pregunta');
async function guardarDatos() {
  const id = await preguntar("ID: ");
  const nombre = await preguntar("Nombre: ");
  const fabri = await preguntar("Lugar de fabricacion: ");
  const dosis = await preguntar("Dosis: ");
  const canttext = await preguntar("Cantidad:");
  const cant = parseInt(canttext);
  const nuevoMedicamento = { id, nombre, fabri,dosis,cant};
  const archivo = 'dato.json';
  let medicamentos = [];
  if (fs.existsSync(archivo)) {
    try {
      const contenido = fs.readFileSync(archivo, 'utf8');
      medicamentos = JSON.parse(contenido);
      if (!Array.isArray(medicamentos)) medicamentos = [];
    } catch (error) {
      console.error("Error al leer datos existentes:", error);
    }
  }

  medicamentos.push(nuevoMedicamento);
 fs.writeFileSync(archivo, JSON.stringify(medicamentos, null, 2));
  console.log("Medicamento guardado correctamente en datos.json");
}
module.exports = { guardarDatos };
