function celsiusParaFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}

function celsiusParaKelvin(celsius) {
  return celsius + 273.15;
}

const formulario = document.querySelector("#formulario");
const campo = document.querySelector("#celsius");
const fahrenheit = document.querySelector("#fahrenheit");
const kelvin = document.querySelector("#kelvin");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const celsius = Number(campo.value);
  if (Number.isNaN(celsius)) return;

  fahrenheit.textContent = `${celsiusParaFahrenheit(celsius).toFixed(2)} °F`;
  kelvin.textContent = `${celsiusParaKelvin(celsius).toFixed(2)} K`;
});
