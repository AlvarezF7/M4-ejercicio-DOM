const numeroUno = document.querySelector("#numOne");
const numeroDos = document.querySelector("#numTwo");
const btnCalcular = document.querySelector("#calcular");
const resultado = document.querySelector("#result");

function sumar(a, b) {
  return a + b;
}
function restar(a, b) {
  return a - b;
}
function multiplicar(a, b) {
  return a * b;
}
function dividir(a, b) {
  return a / b;
}

btnCalcular.addEventListener("click", () => {
  const valorUno = Number(numeroUno.value);
  const valorDos = Number(numeroDos.value);

  const resSumar = sumar(valorUno, valorDos);
  const resRestar = restar(valorUno, valorDos);
  const resMultiplicar = multiplicar(valorUno, valorDos);
  const resDividir = dividir(valorUno, valorDos);

  const sumaTotal =
    resSumar + resRestar + resMultiplicar + resDividir;

  // Limpiar lista
  resultado.innerHTML = "";

  // Crear y agregar items
  resultado.innerHTML += `<li>${valorUno} + ${valorDos} = ${resSumar}</li>`;
  resultado.innerHTML += `<li>${valorUno} - ${valorDos} = ${resRestar}</li>`;
  resultado.innerHTML += `<li>${valorUno} × ${valorDos} = ${resMultiplicar}</li>`;
  resultado.innerHTML += `<li>${valorUno} ÷ ${valorDos} = ${resDividir}</li>`;
  resultado.innerHTML += `<li><strong>Suma Total: ${sumaTotal}</strong></li>`;
});

