$(document).ready(function() { // Esperar a que el documento cargue
    $("#loginForm").on("submit", function (event) {
        event.preventDefault();

        const email = $("#email").val();
        const password = $("#password").val();

        if (email === "" || password === "") {
            alert("Por favor completa todos los campos.");
            return;
        }

        const usuarioCorrecto = "user@alke.com";
        const passwordCorrecta = "123456";

        if (email === usuarioCorrecto && password === passwordCorrecta) {
           
            localStorage.setItem("usuario_nombre", "Alke User");
            
            if (!localStorage.getItem("saldo")) {
                localStorage.setItem("saldo", "50000");
            }
            window.location.href = "menu.html";
        } else {
            alert("Usuario o contraseña incorrectos. (Prueba con: user@alke.com / 123456)");
        }
    });
});

