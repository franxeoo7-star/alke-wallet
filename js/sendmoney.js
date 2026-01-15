$(document).ready(function () {

    const usuario = localStorage.getItem("usuario_nombre");
    let saldo = parseInt(localStorage.getItem("saldo")) || 0;

    if (!usuario) {
        window.location.href = "index.html";
        return;
    }

    $("#current-balance").text(saldo);

    $("#sendForm").on("submit", function (event) {
        event.preventDefault();

        const destinatario = $("#receiver").val().trim();
        const monto = parseInt($("#amount").val());

        if (destinatario === "") {
            alert("Ingresa un destinatario.");
            return;
        }

        if (isNaN(monto) || monto <= 0) {
            alert("Ingresa un monto válido.");
            return;
        }

        if (monto > saldo) {
            alert("Saldo insuficiente.");
            return;
        }

        saldo -= monto;
        localStorage.setItem("saldo", saldo);

        let transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

        const nuevaTransaccion = {
            fecha: new Date().toLocaleDateString(),
            tipo: "Envío",
            monto: monto,
            descripcion: "Transferencia a " + destinatario
        };

        transacciones.unshift(nuevaTransaccion);
        localStorage.setItem("transacciones", JSON.stringify(transacciones));

        alert("¡Dinero enviado con éxito!");

        window.location.href = "menu.html";
    });

});