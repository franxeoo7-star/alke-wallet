$(document).ready(function () {

    const usuario = localStorage.getItem("usuario_nombre");
    let saldo = parseInt(localStorage.getItem("saldo")) || 0;

    if (!usuario) {
        window.location.href = "index.html";
        return;
    }

    $("#current-balance").text(saldo);

    $("#depositForm").on("submit", function (event) {
        event.preventDefault();

        const monto = parseInt($("#amount").val());

        if (isNaN(monto) || monto <= 0) {
            alert("Por favor, ingresa un monto válido mayor a 0.");
            return;
        }

        saldo += monto;
        localStorage.setItem("saldo", saldo);

        let transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];
        
        const nuevaTransaccion = {
            fecha: new Date().toLocaleDateString(), 
            tipo: "Depósito",
            monto: monto,
            descripcion: "Ingreso de dinero"
        };

        transacciones.unshift(nuevaTransaccion);
        
        localStorage.setItem("transacciones", JSON.stringify(transacciones));

        alert("¡Depósito realizado con éxito!");

        window.location.href = "menu.html";
    });

});