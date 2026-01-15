$(document).ready(function () {

    const usuario = localStorage.getItem("usuario_nombre");
    const saldo = localStorage.getItem("saldo");

    
    if (!usuario) {
        window.location.href = "index.html";
        return;
    }

    $("#userName").text("Hola, " + usuario);

    $("#user-balance").text("$ " + saldo);

    $("#logoutBtn").on("click", function (event) {
    event.preventDefault();
    localStorage.clear();
    window.location.href = "index.html";
    });

});