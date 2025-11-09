const getBtn = document.getElementById("btn");
const imageContainer = document.querySelector(".imgcontainer");
const pokemonImage = document.querySelector(".pokemonimage");
const submitBtn = document.getElementById("submitbtn");
const pokemonInput = document.querySelector(".pokemonname");

let pokemonName = "";

let data = 0;
document.getElementById("scoreclass").innerText = data;



getBtn.addEventListener("click",async function(){
    try {
        const randomId = Math.floor(Math.random() * 1025) + 1;
        const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`;
        const response =await fetch(url)
        const data = await response.json();
        imageContainer.style.display="block";
        pokemonImage.src = data.sprites.front_default;
        pokemonName = data.name;
        
    } catch (error) {
        
    }
})

submitBtn.addEventListener("click",function(){
const userGuess = pokemonInput.value.toLowerCase();
    if(userGuess == pokemonName ){
        submitBtn.style.backgroundColor = "green";
        increment();
    }
    else{
        submitBtn.style.backgroundColor = "red";
        pokemonInput.value = "";
        data = 0;
    }
    
})

function increment() {
    data = data + 1;
    document.getElementById("counting").innerText = data;
}
