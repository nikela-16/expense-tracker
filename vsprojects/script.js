alert("working");
let expenses = JSON.parse(localStorage.getItem("expenses"))||[]; 
let total = 0;

function addExpense(){
  let name = document.getElementById("name").value;
  let amount = document.getElementById("amount").value;
  expenses.push({name,amount});
  localStorage.setItem("expenses",JSON.stringify(expenses));

  if (name === "" || amount === "") {
    alert("Please enter all fields");
    return;
  }
  let list = document.getElementById("list");

  let li = document.createElement("li");
  li.innerHTML = name + " - ₹" + amount+"<button onclick='deleteExpense(this,"+amount+")'>Delete</button>";

  list.appendChild(li);

  total = total + parseInt(amount);
  document.getElementById("total").textContent = total;

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
}
function deleteExpense(button, amount) {
  let itemText = button.parentElement.textContent;

  expenses = expenses.filter(exp => 
    !(itemText.includes(exp.name) && itemText.includes(exp.amount))
  );

  localStorage.setItem("expenses", JSON.stringify(expenses));

  button.parentElement.remove();

  total = total - parseInt(amount);
  document.getElementById("total").textContent = total;
}
function loadExpenses() {
  let list = document.getElementById("list");
  list.innerHTML = "";
  total = 0;

  expenses.forEach(exp => {
    let li = document.createElement("li");
    li.innerHTML = exp.name + " - ₹" + exp.amount + 
    " <button onclick='deleteExpense(this, " + exp.amount + ")'>Delete</button>";

    list.appendChild(li);

    total += parseInt(exp.amount);
  });

  document.getElementById("total").textContent = total;
}
loadExpenses();
