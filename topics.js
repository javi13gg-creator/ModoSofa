const list = (s) => s.split("|");
const places = list(
  "en una boda|en el zoo|en el cine|en un avión|en el colegio|en una piscina|en la playa|en un cumpleaños|en el supermercado|en un museo|en el autobús|en un camping|en la montaña|en una biblioteca|en un hotel|en un parque de atracciones|en un estadio|en un concierto|en una estación de tren|en una granja|en la cocina|en un castillo|en el gimnasio|en un restaurante|en una feria|en una isla desierta|en el salón de casa|en la peluquería|en un barco|en el espacio|en una tienda de juguetes|en una fiesta de disfraces|en una pista de hielo|en un ascensor|en el circo|en una excursión|en un concurso de televisión|en una casa encantada|en una selva|en una cena de Navidad",
);
const family = list(
  "Algo que podrías perder|Un ruido que oirías|Algo que jamás llevarías|Un buen escondite|Algo que te daría vergüenza hacer|Un regalo que te gustaría recibir|Algo que podría salir mal|Un motivo para reírte|Una frase que dirías|Algo que querrías fotografiar|Un objeto que te sería útil|Algo que te daría miedo encontrar|Un motivo para salir corriendo",
).flatMap((a) => places.map((b) => a + " " + b));
const kids = list(
  "Animales con pelo|Sabores de helado|Nombres de mascota|Cosas que hay en tu mochila|Animales que nadan|Algo redondo|Cosas que vuelan|Frutas|Nombres de persona|Juguetes|Cosas que hay en el baño|Comidas que te gustan|Deportes|Colores|Cosas que se enchufan|Prendas de vestir|Personajes de cuentos|Cosas que hacen ruido|Algo que da miedo|Cosas que caben en un bolsillo|Algo que hay en el parque|Partes del cuerpo|Algo que huele bien|Cosas de la cocina|Profesiones|Algo que puedes dibujar|Medios de transporte|Algo que puedes coleccionar|Cosas de color verde|Animales pequeños|Cosas que hay en clase|Algo blandito|Algo que brilla|Algo que puedes regalar|Cosas que se rompen|Algo dulce|Cosas de verano|Países|Algo que llevarías al cole|Cosas que se pueden abrir",
);
const friends = list(
  "Una excusa para escaquearte de la cena|Una señal de que toca irse del bar|Algo que borrarías del móvil|Un mal sitio para una primera cita|Algo que esconderías si llegan tus padres|Un mensaje que lamentarías mañana|Un motivo para silenciar el grupo|Un apodo para tu ex|Una mentira de currículum|Algo que nunca prestarías|Una mala idea para un tatuaje|Un motivo para cancelar una boda|Una frase para ligar que nunca funciona|Algo que compras de madrugada|Un secreto que se te escaparía brindando|Una excusa para llegar tarde al trabajo|Un plan que solo suena bien a las tres de la mañana|Algo que harías si fueras invisible|Un título para la película de tu última fiesta|Un motivo absurdo para dejar a alguien",
).concat(
  list(
    "Una mala excusa si te pillan|Una metedura de pata|Algo que no le contarías a tu jefe|Una apuesta que perderías",
  ).flatMap((a) => places.map((b) => a + " " + b)),
);
