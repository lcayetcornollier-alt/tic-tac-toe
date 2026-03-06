const case1 = document.querySelector("#case1");
const case2 = document.querySelector("#case2");
const case3 = document.querySelector("#case3");
const case4 = document.querySelector("#case4");
const case5 = document.querySelector("#case5");
const case6 = document.querySelector("#case6");
const case7 = document.querySelector("#case7");
const case8 = document.querySelector("#case8");
const case9 = document.querySelector("#case9");

const croixt = document.querySelector("#croixt");
const ronde = document.querySelector("#ronde");
const body = document.querySelector("body");
const reset = document.querySelector("#reset");
const plateau = document.querySelector("#plateaux");
const gagnerO = document.querySelector("#gagner-O");
const gagnerX = document.querySelector("#gagner-X");
const égalite = document.querySelector("#égaliter");
const next = document.querySelector(".NEXT");
const nexte = document.querySelector("#next");
const nextee = document.querySelector("#nexte");
const joueurpoint2 = document.querySelector("#P2");
const joueurpoint1 = document.querySelector("#P1");
const ties = document.querySelector("#TIES");

const paramsString = window.location.search;
const searchParams = new URLSearchParams(paramsString);

let point1 = 0;
joueurpoint1.textContent = point1;
let point2 = 0;
joueurpoint2.textContent = point2;
let égalit = 0;
ties.textContent = égalit;
let plateaux = ["", "", "", "", "", "", "", "", "", ""];
function créecroix() {
	const croixt = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	croixt.innerHTML = `
					<path
						fill-rule="evenodd"
						clip-rule="evenodd"
						d="M26.9254 0.878679C25.7538 -0.292894 23.8543 -0.292892 22.6827 0.878681L15.2444 8.31702L7.80605 0.87868C6.63447 -0.292893 4.73498 -0.292892 3.5634 0.878681L0.878756 3.56333C-0.292817 4.7349 -0.292815 6.6344 0.878758 7.80597L8.31709 15.2443L0.878756 22.6826C-0.292817 23.8542 -0.292815 25.7537 0.878757 26.9253L3.56341 29.6099C4.73498 30.7815 6.63447 30.7815 7.80605 29.6099L15.2444 22.1716L22.6827 29.6099C23.8543 30.7815 25.7538 30.7815 26.9254 29.6099L29.61 26.9253C30.7816 25.7537 30.7816 23.8542 29.61 22.6826L22.1717 15.2443L29.61 7.80597C30.7816 6.6344 30.7816 4.7349 29.61 3.56333L26.9254 0.878679Z"
						fill="currentcolor"
					/>`;
	croixt.setAttribute("width", "40px");
	croixt.setAttribute("height", "40px");
	croixt.setAttribute("viewBox", "0 0 31 31");
	croixt.setAttribute("fill", "none");
	croixt.setAttribute("xmlns", "http://www.w3.org/2000/svg");
	croixt.classList.add("apparut");

	reset.addEventListener("click", () => {
		croixt.remove();
		plateaux = ["", "", "", "", "", "", "", "", "", ""];
		point1 = 0;
		joueurpoint1.textContent = point1;
		point2 = 0;
		joueurpoint2.textContent = point2;
		égalit = 0;
		ties.textContent = égalit;
	});
	next.addEventListener("click", () => {
		croixt.remove();
		plateaux = ["", "", "", "", "", "", "", "", "", ""];
	});
	nexte.addEventListener("click", () => {
		croixt.remove();
		plateaux = ["", "", "", "", "", "", "", "", "", ""];
	});
	nextee.addEventListener("click", () => {
		croixt.remove();
		plateaux = ["", "", "", "", "", "", "", "", "", ""];
	});

	return croixt;
}
function créerond() {
	const rond = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	rond.innerHTML = `
					<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M31.7412 15.8706C31.7412 7.10551 24.6357 0 15.8706 0C7.10551 0 0 7.10551 0 15.8706C0 24.6357 7.10551 31.7412 15.8706 31.7412C24.6357 31.7412 31.7412 24.6357 31.7412 15.8706ZM9.4048 15.8706C9.4048 12.2996 12.2996 9.4048 15.8706 9.4048C19.4416 9.4048 22.3364 12.2996 22.3364 15.8706C22.3364 19.4416 19.4416 22.3364 15.8706 22.3364C12.2996 22.3364 9.4048 19.4416 9.4048 15.8706Z"
							fill="currentcolor"
						/>`;
	rond.setAttribute("width", "40px");
	rond.setAttribute("height", "40px");
	rond.setAttribute("viewBox", "0 0 32 32");
	rond.setAttribute("fill", "none");
	rond.setAttribute("xmlns", "http://www.w3.org/2000/svg");
	rond.classList.add("apparut");

	reset.addEventListener("click", () => {
		rond.remove();
		plateaux = ["", "", "", "", "", "", "", "", "", ""];
	});
	next.addEventListener("click", () => {
		rond.remove();
		plateaux = ["", "", "", "", "", "", "", "", "", ""];
	});
	nexte.addEventListener("click", () => {
		rond.remove();
		plateaux = ["", "", "", "", "", "", "", "", "", ""];
	});
	nextee.addEventListener("click", () => {
		rond.remove();
		plateaux = ["", "", "", "", "", "", "", "", "", ""];
	});
	return rond;
}
let tourdeX = searchParams.get("tour");
window.addEventListener("load", () => {
	console.log("a");
	if (tourdeX == "true") {
		ronde.classList.add("none");
	} else {
		croixt.classList.add("none");
	}
});

case1.addEventListener("click", () => {
	if (plateaux[0] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case1.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(0, 1, "X");
			case1.classList.add("caseX");
		} else {
			const piont = créerond();
			case1.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(0, 1, "O");
			case1.classList.add("caseO");
		}
	}
});
case2.addEventListener("click", () => {
	if (plateaux[1] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case2.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(1, 1, "X");
			case2.classList.add("caseX");
		} else {
			const piont = créerond();
			case2.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(1, 1, "O");
			case2.classList.add("caseO");
		}
	}
});
case3.addEventListener("click", () => {
	if (plateaux[2] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case3.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(2, 1, "X");
			case3.classList.add("caseX");
		} else {
			const piont = créerond();
			case3.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(2, 1, "O");
			case3.classList.add("caseO");
		}
	}
});
case4.addEventListener("click", () => {
	if (plateaux[3] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case4.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(3, 1, "X");
			case4.classList.add("caseX");
		} else {
			const piont = créerond();
			case4.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(3, 1, "O");
			case4.classList.add("caseO");
		}
	}
});
case5.addEventListener("click", () => {
	if (plateaux[4] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case5.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(4, 1, "X");
			case5.classList.add("caseX");
		} else {
			const piont = créerond();
			case5.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(4, 1, "O");
			case5.classList.add("caseO");
		}
	}
});
case6.addEventListener("click", () => {
	if (plateaux[5] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case6.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(5, 1, "X");
			case6.classList.add("caseX");
		} else {
			const piont = créerond();
			case6.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(5, 1, "O");
			case6.classList.add("caseO");
		}
	}
});
case7.addEventListener("click", () => {
	if (plateaux[6] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case7.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(6, 1, "X");
			case7.classList.add("caseX");
		} else {
			const piont = créerond();
			case7.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(6, 1, "O");
			case7.classList.add("caseO");
		}
	}
});
case8.addEventListener("click", () => {
	if (plateaux[7] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case8.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(7, 1, "X");
			case8.classList.add("caseX");
		} else {
			const piont = créerond();
			case8.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(7, 1, "O");
			case8.classList.add("caseO");
		}
	}
});
case9.addEventListener("click", () => {
	if (plateaux[8] == "") {
		if (tourdeX == "true") {
			const pion = créecroix();
			case9.appendChild(pion);
			tourdeX = "false";
			plateaux.splice(8, 1, "X");
			case9.classList.add("caseX");
		} else {
			const piont = créerond();
			case9.appendChild(piont);
			tourdeX = "true";
			plateaux.splice(8, 1, "O");
			case9.classList.add("caseO");
		}
	}
});

plateau.addEventListener("click", () => {
	if (tourdeX == "true") {
		croixt.classList.remove("none");
		ronde.classList.add("none");
	} else {
		ronde.classList.remove("none");
		croixt.classList.add("none");
	}

	if (plateaux[0] == "X" && plateaux[1] == "X" && plateaux[2] == "X") {
		console.log("Ogagne");
		case1.classList.remove("caseX");
		case2.classList.remove("caseX");
		case3.classList.remove("caseX");
		case1.classList.add("caseX-gagner");
		case2.classList.add("caseX-gagner");
		case3.classList.add("caseX-gagner");
		gagnerX.showModal();
	}
	if (plateaux[3] == "X" && plateaux[4] == "X" && plateaux[5] == "X") {
		console.log("Ogagne");
		case4.classList.remove("caseX");
		case5.classList.remove("caseX");
		case6.classList.remove("caseX");
		case4.classList.add("caseX-gagner");
		case5.classList.add("caseX-gagner");
		case6.classList.add("caseX-gagner");
		gagnerX.showModal();
	}
	if (plateaux[6] == "X" && plateaux[7] == "X" && plateaux[8] == "X") {
		console.log("Ogagne");
		case7.classList.remove("caseX");
		case8.classList.remove("caseX");
		case9.classList.remove("caseX");
		case7.classList.add("caseX-gagner");
		case8.classList.add("caseX-gagner");
		case9.classList.add("caseX-gagner");
		gagnerX.showModal();
	}
	if (plateaux[0] == "X" && plateaux[3] == "X" && plateaux[6] == "X") {
		console.log("Ogagne");
		case1.classList.remove("caseX");
		case4.classList.remove("caseX");
		case7.classList.remove("caseX");
		case1.classList.add("caseX-gagner");
		case4.classList.add("caseX-gagner");
		case7.classList.add("caseX-gagner");
		gagnerX.showModal();
	}
	if (plateaux[1] == "X" && plateaux[4] == "X" && plateaux[7] == "X") {
		console.log("Ogagne");
		case2.classList.remove("caseX");
		case5.classList.remove("caseX");
		case8.classList.remove("caseX");
		case2.classList.add("caseX-gagner");
		case5.classList.add("caseX-gagner");
		case8.classList.add("caseX-gagner");
		gagnerX.showModal();
	}
	if (plateaux[2] == "X" && plateaux[5] == "X" && plateaux[8] == "X") {
		console.log("Ogagne");
		case3.classList.remove("caseX");
		case6.classList.remove("caseX");
		case9.classList.remove("caseX");
		case3.classList.add("caseX-gagner");
		case6.classList.add("caseX-gagner");
		case9.classList.add("caseX-gagner");
		gagnerX.showModal();
	}
	if (plateaux[0] == "X" && plateaux[4] == "X" && plateaux[8] == "X") {
		console.log("Ogagne");
		case1.classList.remove("caseX");
		case5.classList.remove("caseX");
		case9.classList.remove("caseX");
		case1.classList.add("caseX-gagner");
		case5.classList.add("caseX-gagner");
		case9.classList.add("caseX-gagner");
		gagnerX.showModal();
	}
	if (plateaux[2] == "X" && plateaux[4] == "X" && plateaux[6] == "X") {
		case3.classList.remove("caseX");
		case5.classList.remove("caseX");
		case7.classList.remove("caseX");
		case3.classList.add("caseX-gagner");
		case5.classList.add("caseX-gagner");
		case7.classList.add("caseX-gagner");
		gagnerX.showModal();
	}

	if (plateaux[0] == "O" && plateaux[1] == "O" && plateaux[2] == "O") {
		console.log("Ogagne");
		case1.classList.remove("caseO");
		case2.classList.remove("caseO");
		case3.classList.remove("caseO");
		case1.classList.add("caseO-gagner");
		case2.classList.add("caseO-gagner");
		case3.classList.add("caseO-gagner");
		gagnerO.showModal();
	}
	if (plateaux[3] == "O" && plateaux[4] == "O" && plateaux[5] == "O") {
		console.log("Ogagne");
		case4.classList.remove("caseO");
		case5.classList.remove("caseO");
		case6.classList.remove("caseO");
		case4.classList.add("caseO-gagner");
		case5.classList.add("caseO-gagner");
		case6.classList.add("caseO-gagner");
		gagnerO.showModal();
	}
	if (plateaux[6] == "O" && plateaux[7] == "O" && plateaux[8] == "O") {
		console.log("Ogagne");
		case7.classList.remove("caseO");
		case8.classList.remove("caseO");
		case9.classList.remove("caseO");
		case7.classList.add("caseO-gagner");
		case8.classList.add("caseO-gagner");
		case9.classList.add("caseO-gagner");
		gagnerO.showModal();
	}
	if (plateaux[0] == "O" && plateaux[3] == "O" && plateaux[6] == "O") {
		console.log("Ogagne");
		case1.classList.remove("caseO");
		case4.classList.remove("caseO");
		case7.classList.remove("caseO");
		case1.classList.add("caseO-gagner");
		case4.classList.add("caseO-gagner");
		case7.classList.add("caseO-gagner");
		gagnerO.showModal();
	}
	if (plateaux[1] == "O" && plateaux[4] == "O" && plateaux[7] == "O") {
		console.log("Ogagne");
		case2.classList.remove("caseO");
		case5.classList.remove("caseO");
		case8.classList.remove("caseO");
		case2.classList.add("caseO-gagner");
		case5.classList.add("caseO-gagner");
		case8.classList.add("caseO-gagner");
		gagnerO.showModal();
	}
	if (plateaux[2] == "O" && plateaux[5] == "O" && plateaux[8] == "O") {
		console.log("Ogagne");
		case3.classList.remove("caseO");
		case6.classList.remove("caseO");
		case9.classList.remove("caseO");
		case3.classList.add("caseO-gagner");
		case6.classList.add("caseO-gagner");
		case9.classList.add("caseO-gagner");
		gagnerO.showModal();
	}
	if (plateaux[0] == "O" && plateaux[4] == "O" && plateaux[8] == "O") {
		console.log("Ogagne");
		case1.classList.remove("caseO");
		case5.classList.remove("caseO");
		case9.classList.remove("caseO");
		case1.classList.add("caseO-gagner");
		case5.classList.add("caseO-gagner");
		case9.classList.add("caseO-gagner");
		gagnerO.showModal();
	}
	if (plateaux[2] == "O" && plateaux[4] == "O" && plateaux[6] == "O") {
		console.log("Ogagne");
		case3.classList.remove("caseO");
		case5.classList.remove("caseO");
		case7.classList.remove("caseO");
		case3.classList.add("caseO-gagner");
		case5.classList.add("caseO-gagner");
		case7.classList.add("caseO-gagner");
		gagnerO.showModal();
	}
	if (
		plateaux[0] != "" &&
		plateaux[1] != "" &&
		plateaux[2] != "" &&
		plateaux[3] != "" &&
		plateaux[4] != "" &&
		plateaux[5] != "" &&
		plateaux[6] != "" &&
		plateaux[7] != "" &&
		plateaux[8] != ""
	) {
		égalite.showModal();
	}
});
next.addEventListener("click", () => {
	case1.classList.remove("caseO-gagner");
	case2.classList.remove("caseO-gagner");
	case3.classList.remove("caseO-gagner");
	case4.classList.remove("caseO-gagner");
	case5.classList.remove("caseO-gagner");
	case6.classList.remove("caseO-gagner");
	case7.classList.remove("caseO-gagner");
	case8.classList.remove("caseO-gagner");
	case9.classList.remove("caseO-gagner");

	case1.classList.remove("caseX-gagner");
	case2.classList.remove("caseX-gagner");
	case3.classList.remove("caseX-gagner");
	case4.classList.remove("caseX-gagner");
	case5.classList.remove("caseX-gagner");
	case6.classList.remove("caseX-gagner");
	case7.classList.remove("caseX-gagner");
	case8.classList.remove("caseX-gagner");
	case9.classList.remove("caseX-gagner");

	case1.classList.remove("caseO");
	case2.classList.remove("caseO");
	case3.classList.remove("caseO");
	case4.classList.remove("caseO");
	case5.classList.remove("caseO");
	case6.classList.remove("caseO");
	case7.classList.remove("caseO");
	case8.classList.remove("caseO");
	case9.classList.remove("caseO");

	case1.classList.remove("caseX");
	case2.classList.remove("caseX");
	case3.classList.remove("caseX");
	case4.classList.remove("caseX");
	case5.classList.remove("caseX");
	case6.classList.remove("caseX");
	case7.classList.remove("caseX");
	case8.classList.remove("caseX");
	case9.classList.remove("caseX");
	point1++;
	joueurpoint1.textContent = point1;
	gagnerO.close();
	gagnerX.close();
});
nexte.addEventListener("click", () => {
	case1.classList.remove("caseO-gagner");
	case2.classList.remove("caseO-gagner");
	case3.classList.remove("caseO-gagner");
	case4.classList.remove("caseO-gagner");
	case5.classList.remove("caseO-gagner");
	case6.classList.remove("caseO-gagner");
	case7.classList.remove("caseO-gagner");
	case8.classList.remove("caseO-gagner");
	case9.classList.remove("caseO-gagner");

	case1.classList.remove("caseX-gagner");
	case2.classList.remove("caseX-gagner");
	case3.classList.remove("caseX-gagner");
	case4.classList.remove("caseX-gagner");
	case5.classList.remove("caseX-gagner");
	case6.classList.remove("caseX-gagner");
	case7.classList.remove("caseX-gagner");
	case8.classList.remove("caseX-gagner");
	case9.classList.remove("caseX-gagner");

	case1.classList.remove("caseO");
	case2.classList.remove("caseO");
	case3.classList.remove("caseO");
	case4.classList.remove("caseO");
	case5.classList.remove("caseO");
	case6.classList.remove("caseO");
	case7.classList.remove("caseO");
	case8.classList.remove("caseO");
	case9.classList.remove("caseO");

	case1.classList.remove("caseX");
	case2.classList.remove("caseX");
	case3.classList.remove("caseX");
	case4.classList.remove("caseX");
	case5.classList.remove("caseX");
	case6.classList.remove("caseX");
	case7.classList.remove("caseX");
	case8.classList.remove("caseX");
	case9.classList.remove("caseX");

	point2++;
	joueurpoint2.textContent = point2;
	gagnerO.close();
	gagnerX.close();
});
nextee.addEventListener("click", () => {
	case1.classList.remove("caseO-gagner");
	case2.classList.remove("caseO-gagner");
	case3.classList.remove("caseO-gagner");
	case4.classList.remove("caseO-gagner");
	case5.classList.remove("caseO-gagner");
	case6.classList.remove("caseO-gagner");
	case7.classList.remove("caseO-gagner");
	case8.classList.remove("caseO-gagner");
	case9.classList.remove("caseO-gagner");

	case1.classList.remove("caseX-gagner");
	case2.classList.remove("caseX-gagner");
	case3.classList.remove("caseX-gagner");
	case4.classList.remove("caseX-gagner");
	case5.classList.remove("caseX-gagner");
	case6.classList.remove("caseX-gagner");
	case7.classList.remove("caseX-gagner");
	case8.classList.remove("caseX-gagner");
	case9.classList.remove("caseX-gagner");

	case1.classList.remove("caseO");
	case2.classList.remove("caseO");
	case3.classList.remove("caseO");
	case4.classList.remove("caseO");
	case5.classList.remove("caseO");
	case6.classList.remove("caseO");
	case7.classList.remove("caseO");
	case8.classList.remove("caseO");
	case9.classList.remove("caseO");

	case1.classList.remove("caseX");
	case2.classList.remove("caseX");
	case3.classList.remove("caseX");
	case4.classList.remove("caseX");
	case5.classList.remove("caseX");
	case6.classList.remove("caseX");
	case7.classList.remove("caseX");
	case8.classList.remove("caseX");
	case9.classList.remove("caseX");

	égalit++;
	ties.textContent = égalit;

	égalite.close();
});
