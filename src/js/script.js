let result = document.getElementById("result")
let historyDiv = document.getElementById("history")

let expression = ""
let history = JSON.parse(localStorage.getItem("calcHistory")) || []

function insert(value) {
  expression += value
  result.value = expression
}

function clearAll() {
  expression = ""
  result.value = ""
}

function del() {
  expression = expression.slice(0, -1)
  result.value = expression
}

function calculate() {
  try {
    let res = eval(expression)

    history.unshift(expression + " = " + res)
    history = history.slice(0, 5)

    localStorage.setItem("calcHistory", JSON.stringify(history))

    historyDiv.innerText = history[0] || ""

    result.value = res;
    expression = res.toString()

  } catch {
    result.value = "Erro"
    expression = ""
  }
}

document.addEventListener("keydown", e => {
  if (!isNaN(e.key) || "+-*/.%".includes(e.key)) {
    insert(e.key)
  }
  if (e.key === "Enter") calculate()
  if (e.key === "Backspace") del()
  if (e.key === "Escape") clearAll()
})

if (history.length) {
  historyDiv.innerText = history[0]
}