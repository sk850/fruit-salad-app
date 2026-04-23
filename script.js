const fruitForm = document.querySelector("#inputSelection form");
const fruitList = document.querySelector("#fruitSelection ul");

fruitForm.addEventListener("submit", extractFruit);

function extractFruit(e){
    e.preventDefault();
    console.log(e.target[0]);
    addFruit(e.target[0].value);
    e.target[0].value ="";
}
function addFruit(fruit){
    const li = document.createElement("li");
    li.textContent = fruit;
    li.addEventListener("click", removeFruit, {once: true});
    fruitList.appendChild(li);
}

function removeFruit(e){
    e.target.remove();
}