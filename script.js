function multiply() {
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;
  let product = n1 * n2; // multiplication command
  document.getElementById("output").innerText = "Result: " + product;
}
