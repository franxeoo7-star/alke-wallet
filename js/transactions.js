$(document).ready(function () {

    const usuario = localStorage.getItem("usuario_nombre");
    const saldo = localStorage.getItem("saldo");
    const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

    if (!usuario) {
        window.location.href = "index.html";
        return;
    }

    $("#current-balance").text(saldo);

    const lista = $("#transactionsList");
    const mensajeVacio = $("#noTransactions");

    if (transacciones.length === 0) {
        mensajeVacio.show();
        return;
    }

    transacciones.forEach(function (tx) {

        const esDeposito = tx.tipo === "Depósito";
        const signo = esDeposito ? "+" : "-";
        const colorClase = esDeposito ? "amount-positive" : "amount-negative";

        const item = `
            <div class="transaction-item">
                <div>
                    <p class="transaction-desc">${tx.descripcion}</p>
                    <small class="transaction-date">${tx.fecha}</small>
                </div>
                <div class="transaction-amount ${colorClase}">
                    ${signo}$${tx.monto}
                </div>
            </div>
        `;

        lista.append(item);
    });

});