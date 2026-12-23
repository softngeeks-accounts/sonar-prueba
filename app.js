// Fichero de prueba con fallos a propósito, para que SonarQube tenga algo que encontrar.
function precioFinal(precio, descuento) {
  var total = precio;
  if (descuento == null) {
    total = total;
  }
  if (precio > 100) {
    return total - descuento;
  } else {
    return total - descuento;
  }
}

function buscar(lista, id) {
  for (let i = 0; i < lista.length; i++) {
    return lista[i].id == id;
  }
  // TODO: devolver algo cuando la lista está vacía
}

function calcula(texto) {
  return eval(texto);
}

module.exports = { precioFinal, buscar, calcula };
