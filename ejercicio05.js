let atleta; // Declara la variable 'atleta'. Se usará para almacenar la respuesta del usuario (SI/NO).

for(let i = 0; i < 8; i++) // Inicia el bucle para los atletas. El contador 'i' va de 0 a 7 (8 atletas en total).
{
    alert(`Atleta: ${i + 1}`) // Muestra una alerta indicando el número del atleta actual (se usa 'i + 1' para que empiece en 1).

    for(let j = 1; j <= 4; j++) // Inicia el bucle de vueltas. El contador 'j' va de 1 a 4 (4 vueltas).
    {
        // Muestra un 'prompt' pidiendo confirmación para la vuelta actual ('j') y guarda la respuesta en 'atleta'.
        atleta = prompt(`Deseas continuar con la ${j} vuelta SI o NO:`); 

        if(atleta == "no") // Compara si la respuesta del atleta es exactamente "no".
        {
            alert("El atleta se retira") // Si es "no", muestra una alerta de retiro.
            break; // ¡Instrucción clave! Detiene INMEDIATAMENTE el bucle INTERNO (las vueltas) y pasa al siguiente atleta.
        }
        // Si la respuesta es "si", no ocurre nada (continúa con la siguiente vuelta).
    } // Final del bucle de vueltas.

} 