const fs = require('fs');
const { preguntar } = require('../pregunta');
async function guardartrans() {
  const lote = await preguntar("Lote: ");
  const id = await preguntar("ID del producto: ");
  const nrotext = await preguntar("Nro de productos: ");
  const nro = parseInt(nrotext);
  const prutext = await preguntar("Precio unitario: ");
  const pru = parseInt(prutext);
  const tot = nro * pru;
  const nuevatransaccion = { lote,id,nro,pru,tot};
  const archivo = 'transacciones.json';
  let transacciones = [];
  if (fs.existsSync(archivo)) {
    try {
      const contenido = fs.readFileSync(archivo, 'utf8');
      transacciones = JSON.parse(contenido);
      if (!Array.isArray(transacciones)) transacciones = [];
    } catch (error) {
      console.error("Error al leer datos existentes:", error);
    }
  }
  transacciones.push(nuevatransaccion);
 fs.writeFileSync(archivo, JSON.stringify(transacciones, null, 2));
  console.log("Paciente guardado correctamente en transacciones.json");
}
module.exports = { guardartrans };