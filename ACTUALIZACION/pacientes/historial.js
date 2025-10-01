const fs = require('fs');

async function mostrarpac() {
  const archivo = 'pacientes.json';

  if (fs.existsSync(archivo)) {
    const contenido = fs.readFileSync(archivo, 'utf8');
    const pacientes = JSON.parse(contenido);

    console.log("\n Registro de pacientes:");
    pacientes.forEach((pac, index) => {
      console.log(`\nPaciente ${index + 1}`);
      console.log(`Nombre: ${pac.nom}`);
      console.log(`ID: ${pac.id}`);
      console.log(`Historial medico: ${pac.his}`);
      console.log(`Tratamiento: ${pac.trata}`);
    });
  } else {
    console.log("No hay medicamentos registrados.");
  }
}
module.exports = {mostrarpac};