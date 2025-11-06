let pelicula; // Declara la variable 'pelicula'. Almacenará el tipo de película deseada (INFANTIL o ADULTO).
let edad;     // Declara la variable 'edad'. Almacenará la edad ingresada por el usuario.

for(i = 1; i <= 15; i++) // Inicia un bucle 'for' que se ejecutará 15 veces, simulando 15 intentos de venta.
{
    // Solicita al usuario el tipo de película y guarda la respuesta en 'pelicula'.
    pelicula = prompt("Ingresa INFANTIL para peliculas infantiles o ADULTO para peliculas mayores de edad : ");
    
    // Solicita al usuario su edad y usa 'parseInt' para convertir el valor ingresado a un número entero, guardándolo en 'edad'.
    edad = parseInt(prompt("Ingresa tu edad:"));

    // Inicia una estructura condicional 'if' para verificar la restricción de edad.
    // La condición es: ¿La edad es menor a 18 (edad < 18) Y la película deseada es "adulto" (pelicula == "adulto")?
    if(edad < 18 && pelicula == "adulto")
    {
        alert("No se puede vender la boleta") // Si la condición compuesta es VERDADERA, muestra una alerta de venta denegada.
    }
    else // Este bloque se ejecuta si la condición anterior es FALSA (es decir, la venta es permitida).
    {
        alert("Venta con éxito") // Muestra una alerta de venta exitosa.
    }
} 