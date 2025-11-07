        function calcularFactorial(numero) {
            let factorial = 1;
            for (let i = 1; i <= numero; i++) {
                factorial *= i;
            }
            return factorial;
        }

        let numeroValido = false;
        let numero;

        while (!numeroValido) {
            let entrada = prompt("Ingresa un número entero positivo:");
            numero = Number(entrada);

            if (isNaN(numero) || entrada === null || entrada.trim() === '') {
                console.error("Error: Debes ingresar un número válido.");
                alert("Error: Debes ingresar un número válido.");
            }
            else if (numero < 0) {
                console.error("Error: El número debe ser positivo.");
                alert("Error: El número debe ser positivo.");
            }
            else if (!Number.isInteger(numero)) {
                console.error("Error: Debes ingresar un número entero.");
                alert("Error: Debes ingresar un número entero.");
            }
            else {
                numeroValido = true;
            }
        }
        let resultado = calcularFactorial(numero);

        console.log("Número ingresado: " + numero);
        console.log("El factorial de " + numero + " es: " + resultado);

        alert("El factorial de " + numero + " es: " + resultado);