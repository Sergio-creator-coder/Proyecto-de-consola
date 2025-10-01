const fs = require('fs');
const { preguntar } = require('../pregunta');
async function guardarpac() {
  const nom = await preguntar("Nombre: ");
  const id = await preguntar("ID: ");
  const his = await preguntar("Historial medico: ");
  const trata = await preguntar("Tratamientos: ");
  const nuevoPaciente = { nom,id,his,trata};
  const archivo = 'pacientes.json';
  let pacientes = [];
  if (fs.existsSync(archivo)) {
    try {
      const contenido = fs.readFileSync(archivo, 'utf8');
      pacientes = JSON.parse(contenido);
      if (!Array.isArray(pacientes)) pacientes = [];
    } catch (error) {
      console.error("Error al leer datos existentes:", error);
    }
  }

  pacientes.push(nuevoPaciente);
 fs.writeFileSync(archivo, JSON.stringify(pacientes, null, 2));
  console.log("Paciente guardado correctamente en pacientes.json");
}
module.exports = { guardarpac };