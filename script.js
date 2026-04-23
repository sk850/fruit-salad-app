const fruitForm = document.querySelector("#inputSection form");
const fruitList = document.querySelector("#fruitSection ul");
const fruitNutrition = document.querySelector("#nutritionSection p")


fruitForm.addEventListener("submit", extractFruit);

let calories = 0
const fruitCalories ={}

function extractFruit(e){
    e.preventDefault(); //prevent refresh of form
    fetchFruitData(e.target[0].value); //call for fruit data
    e.target[0].value = ""; //reset value 
}

function fetchFruitData(fruit){
    fetch(`https://fruit-api-5v0j.onrender.com/fruits/${fruit}`) //access api; wait for response (asynchronous)
        .then(processReponse)// if success try to convert to javascript(object); also asynchronous
        .then((data)=> addFruit(data))  //asynchronous process? (rest of the code has to wait)
        .catch((error) => console.log(error)) //catch error at the soonest possible point in the asynchronous chain
}

function processReponse(response){
    // check for response for first before trying to convert
    if (response.status === 200){
        return response.json()
    }
    else{
        throw "Error: https status code " + response.status
    }
}

function addFruit(fruitData){
    const li = document.createElement("li");
    li.textContent = fruitData.name;
    li.addEventListener("click", removeFruit, {once: true}); //remove from memory?
    fruitList.appendChild(li)
    // add calories of fruit
    calories += fruitData.nutritions.calories
    fruitNutrition.textContent = calories
    fruitCalories[fruitData.name] = fruitData.nutritions.calories
}

function removeFruit(e){
    console.log(e.target.textContent)
    const fruitName = e.target.textContent
    calories -= fruitCalories[fruitName]
    fruitNutrition.textContent = calories
    delete fruitCalories[fruitName]
    e.target.remove(); // doesnt move everything associated to it/
}
