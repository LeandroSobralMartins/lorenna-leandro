const dataNamoro = new Date("2021-04-25");

function atualizarContador(){

  const hoje = new Date();

  let anos =
    hoje.getFullYear() -
    dataNamoro.getFullYear();

  let meses =
    hoje.getMonth() -
    dataNamoro.getMonth();

  let dias =
    hoje.getDate() -
    dataNamoro.getDate();

  if(dias < 0){
    meses--;
    dias += 30;
  }

  if(meses < 0){
    anos--;
    meses += 12;
  }

  document.getElementById(
    "contador"
  ).innerHTML =

  `
  ${anos} anos<br>
  ${meses} meses<br>
  ${dias} dias<br><br>
  ❤️
  `;

}

setInterval(
  atualizarContador,
  1000
);

atualizarContador();

if("serviceWorker" in navigator){
  navigator.serviceWorker
  .register("service-worker.js");
}