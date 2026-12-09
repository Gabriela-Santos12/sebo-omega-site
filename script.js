var botaoMenu = document.getElementById("botaoMenu");
var menu = document.getElementById("menu");
var links = menu.querySelectorAll("a");

// Abre e fecha o menu ao clicar no botão
botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("ativo");
});

// Fecha o menu depois que a pessoa clica em um link
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    menu.classList.remove("ativo");
  });
}