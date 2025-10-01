const fs = require('fs');

async function mostrarDatos() {
  const archivo = 'dato.json';

  if (fs.existsSync(archivo)) {
    const contenido = fs.readFileSync(archivo, 'utf8');
    const medicamentos = JSON.parse(contenido);

    console.log("\n📦 Inventario de medicamentos:");
    medicamentos.forEach((med, index) => {
      console.log(`\nMedicamento ${index + 1}`);
      console.log(`ID: ${med.id}`);
      console.log(`Nombre: ${med.nombre}`);
      console.log(`Lugar de fabricación: ${med.fabri}`);
      console.log(`Dosis al día: ${med.dosis}`);
      console.log(`Cantidad: ${med.cant}`);
    });
  } else {
    console.log("No hay medicamentos registrados.");
  }
}
module.exports = {mostrarDatos};