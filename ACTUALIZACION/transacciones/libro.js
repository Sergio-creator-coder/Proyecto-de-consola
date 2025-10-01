const fs = require('fs');

async function mostrartrans() {
  const archivo = 'transacciones.json';

  if (fs.existsSync(archivo)) {
    const contenido = fs.readFileSync(archivo, 'utf8');
    const transacciones = JSON.parse(contenido);

    console.log("\n Registro de transacciones:");
    transacciones.forEach((trans, index) => {
      console.log(`\nNro de transaccion: ${index + 1}`);
      console.log(`Lote: ${trans.lote}`);
      console.log(`ID del producto: ${trans.id}`);
      console.log(`Nro de productos: ${trans.nro}`);
      console.log(`Precio unitario: ${trans.pru}`);
      console.log(`Precio total: ${trans.tot}`);
    });
  } else {
    console.log("No hay transacciones registradas.");
  }
}
module.exports = {mostrartrans};