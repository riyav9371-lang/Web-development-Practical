function calculate(op) {
  const x = document.getElementById("a").value;
  const y = document.getElementById("b").value;
  const out = document.getElementById("result");
  if (x === "" || y === "") {
    out.textContent = "Please enter both numbers";
    return;
  }
  const a = Number(x), b = Number(y);
  let r;
  if (op === "+") r = a + b;
  else if (op === "-") r = a - b;
  else if (op === "*") r = a * b;
  else r = b === 0 ? "Cannot divide by zero" : a / b;
  out.textContent = "Result: " + r;
}
