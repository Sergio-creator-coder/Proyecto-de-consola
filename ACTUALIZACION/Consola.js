const { preguntar, cerrar } = require('./pregunta');
const { guardarDatos} = require ('./medicamentos/medicamentos');
const { mostrarDatos} = require ('./medicamentos/inventario');
const { guardarpac} = require('./pacientes/registro')
const { mostrarpac} = require('./pacientes/historial')
const { guardartrans} = require('./transacciones/transacciones')
const { mostrartrans} = require('./transacciones/libro')
const { eliminpac} = require('./pacientes/eliminarpac')
const { eliminmed} = require('./medicamentos/eliminarmed')
async function mostrarMenu() {
  let salir = false;
  while (!salir) {
    console.log("1. Registrar medicamentos");
    console.log("2. Ver inventarios");
    console.log("3. Eliminar medicamento");
    console.log("4. Registrar paciente");
    console.log("5. Ver pacientes");
    console.log("6. Eliminar pacientes");
    console.log("7. Registrar transaccion");
    console.log("8. Ver transacciones");
    console.log("9. Salir");
    const opcion = await preguntar("Selecciones una opcion: ");
    switch (opcion.trim()) {
      case "1":
        await guardarDatos();
        break;
      case "2":
        await mostrarDatos();
        break;
      case "3":
        await eliminmed();
        break;
      case "4":
        await guardarpac();
        break;
      case "5":
        await mostrarpac();
        break;
      case "6":
        await eliminpac();
        break;
      case "7":
        await guardartrans();
        break;
      case "8":
        await mostrartrans();
        break;
      case "9":
        console.log("¡Hasta luego!");
        salir = true;
        cerrar();
        return;
      default:
        console.log("Opción no válida. Intenta de nuevo.");
    }
  }
}
mostrarMenu();