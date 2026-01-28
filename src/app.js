import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

let generarCarta = () => {
  let palos = ["♦", "♥", "♠", "♣"];
  let valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  let palo = palos[Math.floor(Math.random() * palos.length)];
  let valor = valores[Math.floor(Math.random() * valores.length)];

  let color = (palo === "♥" || palo === "♦") ? "text-danger" : "text-dark";

  let cartaHTML = `
        <div class="poker-card ${color} d-flex justify-content-center align-items-center">
            <div class="corner top-left">${palo}</div>
            <div class="center-number">${valor}</div>
            <div class="corner bottom-right">${palo}</div>
        </div>
    `;

  let container = document.querySelector("#card-container");
  container.innerHTML = cartaHTML;
};

window.onload = function () {

  generarCarta();


  setInterval(generarCarta, 10000);
};

document.querySelector("#btn-new-card").addEventListener("click", generarCarta);
