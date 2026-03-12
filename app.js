let nameInput = document.getElementById("expense-name");
let amountInput = document.getElementById("expense-amount");
let addBtn = document.getElementById("add-btn");
let list = document.getElementById("list");
let totalShow = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

addBtn.addEventListener("click", addExpense);

function addExpense(){

if(nameInput.value === "" || amountInput.value === "") return;

let data = {
name: nameInput.value,
amount: Number(amountInput.value)
};

expenses.push(data);

localStorage.setItem("expenses", JSON.stringify(expenses));

nameInput.value = "";
amountInput.value = "";

render();

}

function render(){

list.innerHTML = "";

let total = 0;

for(let i=0;i<expenses.length;i++){

total += expenses[i].amount;

list.innerHTML += `
<li>
${expenses[i].name} - ${expenses[i].amount}
<button onclick="deleteExpense(${i})">Delete</button>
</li>
`;

}

totalShow.innerText = total;

}

function deleteExpense(index){

expenses.splice(index,1);

localStorage.setItem("expenses", JSON.stringify(expenses));

render();

}

nameInput.addEventListener("keydown", function(e){
if(e.key === "Enter"){
addExpense();
}
});

amountInput.addEventListener("keydown", function(e){
if(e.key === "Enter"){
addExpense();
}
});

render();