const btnBuscar = document.getElementById("btnBuscar");
const inputPr = document.getElementById("inputPr");
const formu= document.getElementById("formu");
const contentData= document.getElementById("contentData");

const obtenerDatos = async() => {
    const response = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s="+inputPr.value);
    console.log("Hola");
    console.log(response);
    const datos =  await response.json();
    console.log(datos);


datos.drinks.forEach(element => {
    const divX = document.createElement("div");
         divX.classList.add("col-md-4");
         divX.innerHTML=`<div class="card" style="width: 18rem;">
  <img src="${element.strDrinkThumb}" class="card-img-top" >
  <div class="card-body">
    <p class="card-text">${element.strDrink}</p>
  </div>
</div>`
contentData.appendChild(divX);
});
};

btnBuscar.addEventListener("click",obtenerDatos);
divX.innerHTML(" ")