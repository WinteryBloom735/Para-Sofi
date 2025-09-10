document.addEventListener("DOMContentLoaded", () => {
  const carta = `Mi amor:

Desde el primer momento en que te vi, supe que mi vida cambiaría para siempre.
Esta página es solo una pequeña muestra de todo lo que siento por vos.
Gracias por ser mi inspiración, mi alegría y mi razón de sonreír cada día.
Gracias por bancarte todos mis defectos y por hacer que la relacion cada dia
sea mas hermosa, sin vos no podria mi amor, sos la princesa de mi corazon y
la que siempre esta ahi incondicionalmente.

Con todo mi corazón,
Gonza 💖`;

  const cartaTexto = document.getElementById("cartaTexto");
  let i = 0;

  function escribirCarta() {
    if (i < carta.length) {
      cartaTexto.textContent += carta.charAt(i);
      i++;
      setTimeout(escribirCarta, 50);
    }
  }

  escribirCarta();
});