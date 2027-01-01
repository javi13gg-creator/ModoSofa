const newsSources = {
  camp: "https://www.rtve.es/play/videos/campanadas-de-fin-de-ano/",
  dec: "https://www.rtve.es/rtve/20261222/loteria-navidad-2026-directo-sorteo-resumen/17361541.shtml",
  eu: "https://www.consilium.europa.eu/en/council-eu/presidency-council-eu/list-of-presidencies-of-the-council-of-the-european-union/",
  city: "https://culture.ec.europa.eu/whats-new/news/evora-to-be-the-european-capital-of-culture-2027-in-portugal",
  nov: "https://unfccc.int/cop31/about",
  art: "https://www.nasa.gov/mission/artemis-ii/",
  space:
    "https://www.esa.int/media/about-us/directorates/operations/space-safety/hera/hera-s-approach-to-target-asteroids",
  tech: "https://www.apple.com/es/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/",
  sp: "https://www.rtve.es/play/audios/especiales-informativos-rne/eclipse-solar-total-espana-fenomeno-astronomico-del-ano/17189225/",
  euro2:
    "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html",
  esc: "https://digital-strategy.ec.europa.eu/en/news/roaming-now-fully-operational-moldova",
  plan: "https://www.planetadelibros.com/blog/noticias/articulo-isabel-allende-ganadora-premio-planeta-2026-sergio-hernandez-finalista",
  e: "https://www.rtve.es/noticias/20260517/eurovision-2026-cronica-ganador/17070553.shtml",
  music:
    "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
  goya: "https://www.premiosgoya.com/40-edicion/articulos/ver/los-domingos-goya-a-la-mejor-pelicula-2026",
  oscar: "https://www.oscars.org/oscars/ceremonies/2026",
  cup: "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/spain-argentina-final-report-highlights",
  sport:
    "https://www.uefa.com/uefachampionsleague/news/02a5-20c02e59f219-15e92acdc717-1000--/",
  car: "https://www.formula1.com/en/latest/article/this-is-just-the-beginning-antonelli-reflects-on-historic-title-triumph-as-he-receives-world-championship-trophy-at-fia-awards.2Rs13ay4pwKZsEFtaO7ndg",
  ten: "https://ausopen.com/articles/news/major-milestone-alcaraz-completes-slam-set-ao-2026-title",
  copa: "https://www.rtve.es/deportes/20260418/atletico-madrid-real-sociedad-directo-hoy-resumen-resultado-final-copa-rey-2026/17027358.shtml",
  sport2:
    "https://www.rtve.es/deportes/20261026/harry-kane-balon-oro-2026-jugador-meme-a-recibir-mayor-premio-individual-posible/17284333.shtml",
  fest: "https://www.rtve.es/noticias/20260926/festival-san-sebastian-2026-directo-video-gala-clausura-entrega-premios/17242187.shtml",
  deport:
    "https://www.rtve.es/play/videos/esqui-de-montana-jjoo-milano-cortina-2026/oriol-cardona-ana-alonso-bronce-relevo-mixto/16948241/",
  fifa: "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/adidas-golden-boot-race-top-scorer?searchOverlay=1",
  bu0: "https://www.vueltaburgos.com/es/gall-sentencia-la-vuelta-a-burgos-en-una-exhibicion-de-pellizzari-en-las-lagunas-de-neila/",
  bu1: "https://movilidad.aytoburgos.es/es/web/cultura/-/sampedros",
  bu2: "https://www.burgoscf.es/noticias/el-burgos-cf-cierra-un-2026-historico-mirando-a-un-2027-ilusionante",
  bu3: "https://www.enaranda.es/evento/sonorama-miercoles-noche-agosto-2026/",
  bu4: "https://www.atapuerca.org/es/atapuerca/excavaciones",
  bu5: "https://cultura.aytoburgos.es/-/noche-blanca",
  bu6: "https://www.ubu.es/cultura/teatro/las-noches-del-clunia-2026",
  bu7: "https://www.fbcyl.es/noticias/2390/El%20San%20Pablo%20Burgos%20certifica%20la%20permanencia%20en%20ACB%20y%20el%20S%C3%BAper%20Agropal%20Palencia%20se%20jugar%C3%A1%20el%20pase%20a%20la%20F4%20de%20ascenso%20en%20un%20quinto%20partido%20decisivo",
  bu8: "https://www.cajadeburgos.com/actividad/0200801576-salida-eclipse-monte-la-cuesta-adultos/",
  bu9: "https://burgos.es/content/xxvi-festival-ebrovision-miranda-de-ebro",
  bu10: "https://burgos2031.com/gracias-burgos/",
  bu11: "https://www.burgos.es/provincia/cultura/fiestas/fiesta-del-colacho",
  bu12: "https://ceg2023.capitalespanoladelagastronomia.es/hace-10-anos-burgos-elaboro-la-morcilla-de-187-metros-batiendo-el-record-guinness/",
  bu13: "https://idjinscripciones.burgos.es/inscripcion/xxii-cross-internacional-de-atapuerca-carrera-y-relevos-populares/",
  bu14: "https://destinoburgos.com/eventos/1/semana-cidiana-2026",
  bu15: "https://idj.burgos.es/content/feria-de-la-cereza-del-valle-de-las-caderechas",
};
// Edición de enero de 2027. Primera opción correcta en origen, barajada al jugar.
const newsBank =
  `bu0|Burgos|¿Quién ganó la general de la Vuelta a Burgos 2026?|Felix Gall|Giulio Pellizzari|Mikel Landa|Enric Mas
bu0|Burgos|¿Dónde acabó la última etapa de la Vuelta a Burgos 2026?|Lagunas de Neila|Picón Blanco|Alto del Castillo|Puerto del Manquillo
bu1|Burgos|¿A quién se dedica la ofrenda floral de los Sampedros?|Santa María la Mayor|Santa Casilda|San Lesmes|San Pedro
bu1|Burgos|¿Dónde bailan tradicionalmente los Gigantones y Gigantillos durante los Sampedros?|Plaza Mayor|Plaza de España|Plaza de Vega|Plaza de Roma
bu2|Burgos|¿Quién eliminó al Burgos CF de la Copa del Rey en enero de 2026?|Valencia CF|Villarreal CF|Real Betis|Athletic Club
bu2|Burgos|¿Hasta qué ronda de Copa llegó el Burgos CF en la temporada 2025/26?|Octavos de final|Cuartos de final|Semifinales|Dieciseisavos
bu3|Burgos|¿En qué recinto de Aranda arrancó la programación nocturna del Sonorama 2026?|El Picón|El Plantío|La Quinta|El Montecillo
bu3|Burgos|¿Qué festival abrió en Aranda con La Pegatina y Bebe en el cartel del miércoles de 2026?|Sonorama Ribera|Ebrovisión|Demandafolk|Festival Tribu
bu4|Burgos|¿Desde qué año se excava de forma sistemática en la sierra de Atapuerca?|1978|1958|1988|1998
bu4|Burgos|¿Cuándo suelen hacerse las campañas de excavación de Atapuerca?|Junio y julio|Abril y mayo|Agosto y septiembre|Enero y febrero
bu5|Burgos|¿Qué cita cultural gratuita llenó las calles de Burgos el 23 de mayo de 2026?|La Noche Blanca|La Semana Cidiana|El Curpillos|Las Marzas
bu5|Burgos|¿Qué día de la semana se celebra habitualmente la Noche Blanca de Burgos?|Sábado|Jueves|Viernes|Domingo
bu6|Burgos|¿En qué teatro se celebraron Las Noches del Clunia en noviembre de 2026?|Teatro Principal|Teatro Romano de Clunia|Teatro Avenida|Teatro Apolo
bu6|Burgos|¿En qué mes se programó el ciclo Las Noches del Clunia en Burgos en 2026?|Noviembre|Febrero|Junio|Septiembre
bu7|Burgos|¿Quién entrenaba al San Pablo Burgos cuando aseguró la permanencia en la ACB en 2026?|Porfi Fisac|Joan Peñarroya|Pedro Martínez|Pablo Laso
bu7|Burgos|¿Qué equipo perdió y permitió al San Pablo asegurar matemáticamente la permanencia en 2026?|Gran Canaria|Joventut|Baskonia|Unicaja
bu8|Burgos|¿A qué hora del día se vio la fase total del eclipse de agosto de 2026 en Burgos?|Al atardecer|Al amanecer|Al mediodía|A media mañana
bu8|Burgos|¿Hacia dónde tocaba mirar en Burgos para ver el eclipse solar de agosto de 2026?|Oeste|Este|Norte|Sur
bu9|Burgos|¿Qué ciudad burgalesa acogió el festival Ebrovisión 2026?|Miranda de Ebro|Aranda de Duero|Burgos|Medina de Pomar
bu9|Burgos|¿Cuántos escenarios anunció el Ebrovisión de 2026?|Nueve|Tres|Cinco|Doce
bu10|Burgos|¿Para qué año aspiraba Burgos a ser Capital Europea de la Cultura en la selección de 2026?|2031|2028|2030|2035
bu10|Burgos|¿Qué título buscaba Burgos con su candidatura de 2031?|Capital Europea de la Cultura|Capital Mundial del Libro|Capital Verde Europea|Capital Europea del Deporte
bu11|Burgos|¿En qué pueblo de Burgos se celebra El Colacho?|Castrillo de Murcia|Castrillo del Val|Castrillo de la Vega|Castrillo de Riopisuerga
bu11|Burgos|¿A qué festividad sigue el domingo de El Colacho?|Corpus Christi|Domingo de Ramos|San Juan|Todos los Santos
bu12|Burgos|¿Cuánto medía en crudo la morcilla de récord elaborada en Burgos en 2013?|187,2 metros|87,2 metros|127,2 metros|287,2 metros
bu12|Burgos|¿Qué se tomó como referencia para la longitud de la morcilla de récord de Burgos?|Las dos torres de la catedral sumadas|El puente de San Pablo|El paseo del Espolón|La muralla del castillo
bu13|Burgos|¿Qué edición del Cross Internacional de Atapuerca se celebró en 2026?|22.ª|12.ª|32.ª|42.ª
bu13|Burgos|¿En qué mes se disputó el Cross Internacional de Atapuerca de 2026?|Noviembre|Enero|Marzo|Septiembre
bu14|Burgos|¿Qué nombre tenía el protagonista de la Semana Cidiana de Burgos?|Rodrigo Díaz de Vivar|Fernán González|Diego Porcelos|Alfonso VI
bu14|Burgos|¿Cuántos días abarcó la Semana Cidiana de Burgos de 2026?|Nueve|Cinco|Siete|Doce
bu15|Burgos|¿Qué pueblo acoge la Feria de la Cereza del Valle de las Caderechas?|Salas de Bureba|Salas de los Infantes|Oña|Poza de la Sal
bu15|Burgos|¿Qué fruta tardía protagoniza la feria de verano de Salas de Bureba?|Cereza|Manzana|Pera|Ciruela
camp|España|¿Qué cantante presentó las Campanadas de RTVE para recibir 2027 en Madrid?|Manuel Carrasco|Pablo Alborán|Dani Martín|David Bisbal
camp|Televisión|¿Desde dónde dio RTVE las Campanadas peninsulares que abrieron 2027?|Puerta del Sol|Plaza Mayor|Plaza de España|Puerta de Alcalá
dec|Burgos|¿Qué localidad burgalesa recibió una gran parte del Gordo de Navidad de 2026?|Aranda de Duero|Miranda de Ebro|Lerma|Briviesca
dec|España|¿Qué número ganó el Gordo de Navidad de 2026?|11076|41078|72480|88008
eu|Europa|¿Qué país preside el Consejo de la UE en el primer semestre de 2027?|Lituania|Hungría|Polonia|Suecia
eu|Europa|¿A quién le toca presidir el Consejo de la UE a partir de julio de 2027?|Grecia|España|Malta|Alemania
city|Viajes|¿Qué ciudad portuguesa es Capital Europea de la Cultura en 2027?|Évora|Braga|Faro|Coímbra
city|Viajes|Liepāja es Capital Europea de la Cultura en 2027. ¿En qué país está?|Letonia|Estonia|Finlandia|Eslovenia
nov|Planeta|¿Qué país acogió la cumbre climática COP31 en noviembre de 2026?|Turquía|Egipto|Brasil|Japón
nov|Planeta|¿Qué ciudad fue la sede de la COP31 en 2026?|Antalya|Ankara|Estambul|Esmirna
art|Espacio|¿Qué astro rodearon los tripulantes de Artemis II en 2026?|La Luna|Marte|Venus|Mercurio
art|Espacio|¿Cuántas personas viajaron en la cápsula Orion de Artemis II?|4|2|3|6
art|Espacio|¿Cómo se llama la nave que llevó a la tripulación de Artemis II?|Orion|Dragon|Soyuz|Starliner
space|Ciencia|¿Qué estudia la misión europea Hera en Didymos y Dimorphos?|Asteroides|Estrellas|Volcanes de Marte|Anillos de Saturno
space|Ciencia|¿Cómo se llama la misión de defensa planetaria de la ESA que se acercó a Didymos en 2026?|Hera|Rosetta|Gaia|Juice
tech|Tecnología|¿Qué chip presentó Apple con el iPhone 18 Pro?|A20 Pro|M4 Max|Tensor G5|A17 Pro
tech|Tecnología|¿Qué novedad destacó Apple en la cámara principal del iPhone 18 Pro?|Apertura variable|Objetivo desmontable|Flash de xenón|Visión térmica
sp|España|¿Qué fenómeno astronómico se vio desde España el 12 de agosto de 2026?|Eclipse total de Sol|Tránsito de Venus|Eclipse total de Luna|Paso del cometa Halley
sp|Ciencia|¿En qué mes de 2026 se vio un eclipse solar total desde parte de España?|Agosto|Febrero|Mayo|Noviembre
euro2|Europa|¿Qué país empezó a usar el euro el 1 de enero de 2026?|Bulgaria|Polonia|Rumanía|Dinamarca
euro2|Europa|¿Cuántos países de la UE utilizaban el euro tras incorporarse Bulgaria en 2026?|21|19|24|27
esc|Viajes|¿A qué país se amplió la zona de itinerancia móvil de la UE en enero de 2026?|Moldavia|Japón|Marruecos|México
esc|Tecnología|¿Qué servicio europeo se amplió a Moldavia en enero de 2026?|Roaming sin recargos de la UE|WiFi gratis en aviones|Televisión por satélite|Identidad digital universal
plan|Libros|¿Quién ganó el Premio Planeta de 2026?|Isabel Allende|Dolores Redondo|Javier Castillo|Elvira Lindo
plan|Libros|¿Con qué novela ganó Isabel Allende el Planeta 2026?|La hora antes del alba|La casa de los espíritus|Paula|Largo pétalo de mar
e|Música|¿Qué país ganó Eurovisión en 2026?|Bulgaria|Italia|Francia|Suecia
e|Música|¿Quién levantó el Micrófono de Cristal en Eurovisión 2026?|DARA|Loreen|Nemo|Netta
music|Música|Según Spotify Wrapped, ¿quién fue el artista más escuchado del mundo en 2026?|Bad Bunny|Taylor Swift|Bruno Mars|The Weeknd
music|Música|Con el primer puesto de 2026, ¿cuántas veces lideró Bad Bunny el ranking anual mundial de Spotify?|5|2|4|7
goya|Cine|¿Qué película ganó el Goya a mejor película en 2026?|Los domingos|Sirât|Sorda|Maspalomas
goya|Cine|¿Quién dirigió Los domingos, ganadora del Goya de 2026?|Alauda Ruiz de Azúa|Carla Simón|Isabel Coixet|Icíar Bollaín
goya|Cine|¿Qué ciudad acogió la gala de los Goya de 2026?|Barcelona|Granada|Valladolid|Málaga
oscar|Cine|¿Quién ganó el Óscar al mejor actor protagonista en 2026 por Sinners?|Michael B. Jordan|Leonardo DiCaprio|Timothée Chalamet|Brad Pitt
oscar|Cine|¿Qué película ganó el Óscar de animación en 2026?|Las guerreras k-pop|Zootrópolis 2|Elio|Arco
oscar|Cine|¿Por qué película ganó Jessie Buckley el Óscar a mejor actriz en 2026?|Hamnet|Bugonia|Frankenstein|Marty Supreme
cup|Fútbol|¿A qué selección ganó España en la final del Mundial de 2026?|Argentina|Francia|Inglaterra|Brasil
cup|Fútbol|¿Quién marcó el gol decisivo en la final del Mundial de 2026?|Ferran Torres|Lamine Yamal|Dani Olmo|Álvaro Morata
cup|Fútbol|¿Cómo terminó la final del Mundial masculino de 2026?|1-0|2-1|3-2|2-0
sport|Fútbol|¿Qué equipo ganó la Champions masculina de 2026 en los penaltis?|PSG|Arsenal|Real Madrid|Bayern
sport|Fútbol|¿Qué ciudad acogió la final de la Champions masculina de 2026?|Budapest|Múnich|Lisboa|Londres
car|Motor|¿Quién se convirtió en el campeón más joven de la historia de la F1 en 2026?|Kimi Antonelli|Lando Norris|Oscar Piastri|George Russell
car|Motor|¿Qué escudería ganó el Mundial de Constructores de Fórmula 1 en 2026?|Mercedes|Ferrari|Red Bull|McLaren
ten|Tenis|¿Qué tenista completó los cuatro grandes al ganar en Australia en 2026?|Carlos Alcaraz|Jannik Sinner|Alexander Zverev|Daniil Medvédev
ten|Tenis|¿A quién derrotó Alcaraz en la final del Abierto de Australia de 2026?|Novak Djokovic|Jannik Sinner|Taylor Fritz|Ben Shelton
copa|Fútbol|¿Quién levantó la Copa del Rey de fútbol en abril de 2026?|Real Sociedad|Atlético de Madrid|Athletic Club|Valencia
copa|Fútbol|¿Cómo se decidió la final de la Copa del Rey de fútbol de 2026?|En los penaltis|Con gol de oro|En el minuto 90|Con un partido de desempate
sport2|Fútbol|¿Quién recibió el Balón de Oro masculino de 2026?|Harry Kane|Kylian Mbappé|Rodri|Erling Haaland
fest|Cine|¿Qué película se llevó la Concha de Oro en San Sebastián en 2026?|Tender Loving Care|Los domingos|Anora|La habitación de al lado
deport|Deporte|¿En qué disciplina ganaron un bronce olímpico juntos Ana Alonso y Oriol Cardona en 2026?|Esquí de montaña|Biatlón|Patinaje artístico|Curling
deport|Deporte|¿Qué medalla ganó España en el relevo mixto de esquí de montaña en Milano Cortina 2026?|Bronce|Oro|Plata|Ninguna
fifa|Fútbol|¿Quién ganó la Bota de Oro del Mundial masculino de 2026?|Kylian Mbappé|Harry Kane|Lionel Messi|Ferran Torres
fifa|Fútbol|¿Cuántos goles marcó Mbappé en el Mundial de 2026?|10|6|8|12`
    .split("\n")
    .map((line) => line.split("|"));
