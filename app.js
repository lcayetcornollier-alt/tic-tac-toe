const rond = document.querySelector("#rond");
const croix = document.querySelector("#croix");
const form = document.querySelector("form");
let tourdeX = false;
rond.addEventListener("click", () => {
	croix.classList.remove("sélectionner");
	croix.classList.add("nonsélectionner");
	rond.classList.remove("nonsélectionner");
	rond.classList.add("sélectionner");
	tourdeX = false;
});
croix.addEventListener("click", () => {
	rond.classList.remove("sélectionner");
	rond.classList.add("nonsélectionner");
	croix.classList.remove("nonsélectionner");
	croix.classList.add("sélectionner");
	tourdeX = true;
});
form.addEventListener("submit", (e)=>{
	e.preventDefault()
	window.location.href = "plateauxdejeux.html?tour=" + tourdeX;	

})
