// EJERCICIO 1
function ejercicio1() {

    let N = parseInt(prompt("Ingrese el número límite:"));
    let suma = 0;

    for (let i = 1; i <= N; i++) {
        suma = suma + i;
    }

    alert("La suma de los números del 1 al " + N + " es: " + suma);
}


// EJERCICIO 2
function ejercicio2() {

    let nombre = prompt("Ingrese el nombre del estudiante:");
    let N = parseInt(prompt("¿Cuántas notas desea ingresar?"));

    let suma = 0;

    for (let i = 1; i <= N; i++) {

        let nota = parseFloat(
            prompt("Ingrese la nota " + i + ":")
        );

        suma = suma + nota;
    }

    let promedio = suma / N;

    if (promedio >= 3) {

        alert(
            "Estudiante: " + nombre +
            "\nPromedio: " + promedio.toFixed(2) +
            "\nResultado: APRUEBA"
        );

    } else {

        alert(
            "Estudiante: " + nombre +
            "\nPromedio: " + promedio.toFixed(2) +
            "\nResultado: REPRUEBA"
        );
    }
}


// EJERCICIO 3
function ejercicio3() {

    let cantidad = 0;
    let suma = 0;
    let dato;

    do {

        dato = prompt(
            "Ingrese un número entero.\n" +
            "Escriba FIN para terminar."
        );

        if (dato.toUpperCase() !== "FIN") {

            let numero = parseInt(dato);

            if (!isNaN(numero)) {

                suma = suma + numero;
                cantidad++;

            } else {

                alert("Debe ingresar un número entero válido.");
            }
        }

    } while (dato.toUpperCase() !== "FIN");

    alert(
        "Cantidad de números ingresados: " +
        cantidad +
        "\nSuma de los números: " +
        suma
    );
}


// EJERCICIO 4
function ejercicio4() {

    let numero = parseInt(prompt("Ingrese un número:"));
    let resultado = "";

    for (let i = 1; i <= 30; i++) {

        resultado +=
            numero + " x " + i +
            " = " + (numero * i) + "\n";
    }

    alert(resultado);
}


// EJERCICIO 5
function ejercicio5() {

    let numero = parseInt(prompt("Ingrese un número:"));
    let resultado = "";

    for (let i = 30; i >= 1; i--) {

        resultado +=
            numero + " x " + i +
            " = " + (numero * i) + "\n";
    }

    alert(resultado);
}


// EJERCICIO 6
function ejercicio6() {

    let intervalo = parseInt(prompt("Ingrese el intervalo:"));
    let resultado = "";

    for (let i = 1; i <= 30; i += intervalo) {
        resultado += i + "\n";
    }

    alert(resultado);
}


// EJERCICIO 7
function ejercicio7() {

    let intervalo = parseInt(prompt("Ingrese el intervalo:"));
    let resultado = "";

    for (let i = 30; i >= 1; i -= intervalo) {
        resultado += i + "\n";
    }

    alert(resultado);
}


// EJERCICIO 8
function ejercicio8() {

    let menores = 0;
    let mayores = 0;

    for (let i = 1; i <= 10; i++) {

        let edad = parseInt(
            prompt("Ingrese la edad del estudiante " + i + ":")
        );

        if (edad < 18) {
            menores++;
        } else {
            mayores++;
        }
    }

    alert(
        "Cantidad de menores de edad: " + menores +
        "\nCantidad de mayores de edad: " + mayores
    );
}


// EJERCICIO 9
function ejercicio9() {

    let numeroAleatorio =
        Math.floor(Math.random() * 10) + 1;

    let acertado = false;

    for (let intento = 1; intento <= 3; intento++) {

        let numeroUsuario = parseInt(
            prompt(
                "Intento " + intento +
                " de 3.\n" +
                "Adivine el número entre 1 y 10:"
            )
        );

        if (numeroUsuario === numeroAleatorio) {

            alert("¡Felicidades! Adivinaste el número.");

            acertado = true;
            break;

        } else if (numeroUsuario < numeroAleatorio) {

            alert("El número es mayor.");

        } else {

            alert("El número es menor.");
        }
    }

    if (!acertado) {

        alert(
            "Perdiste. El número era: " +
            numeroAleatorio
        );
    }
}
