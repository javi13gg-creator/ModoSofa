const newsSources = {
  "local0": "https://movilidad.aytoburgos.es/andando/-/asset_publisher/Hk5zoDFIxwhy/content/l-espol%25C3%25B3n-la-ville-et-le-fleuve/47717",
  "local1": "https://movilidad.aytoburgos.es/andando/-/asset_publisher/Hk5zoDFIxwhy/content/l-espol%25C3%25B3n-la-ville-et-le-fleuve/47717",
  "local3": "https://www.fundacionaspaniasburgos.org/fileadmin/user_upload/Definiciones_LF_Catedral_de_Burgos.pdf#page=75",
  "local8": "https://www.vueltaburgos.com/es/project/parque-de-fuentes-blancas/",
  "local11": "https://burgos.es/provincia/cultura/fiestas/fiestas-del-curpillos",
  "local19": "https://turismoburgos.com/gastronomia/",
  "local24": "https://turismoburgos.org/wp-content/uploads/2017/08/CascadasBU_alta.pdf#page=6",
  "local25": "https://destinoburgos.com/pois/252/visita-las-casas-colgadas-de-frias-en-burgos",
  "local26": "https://paradores.es/es/parador-de-lerma",
  "local28": "https://www.fundaciondinosaurioscyl.com/en/museo/?idsec=17",
  "local30": "https://www.burgoscf.es/noticias/campo-frio-el-plantio",
  "local33": "https://www.sanpabloburgos.com/es/noticia/ver/15427-un-derbi-burgales-de-altura-en-el-coliseum.html",
  "bu1": "https://movilidad.aytoburgos.es/es/web/cultura/-/sampedros",
  "bu9": "https://burgos.es/content/xxvi-festival-ebrovision-miranda-de-ebro",
  "bu14": "https://destinoburgos.com/eventos/1/semana-cidiana-2026",
  "bu15": "https://idj.burgos.es/content/feria-de-la-cereza-del-valle-de-las-caderechas",
  "camp": "https://www.rtve.es/play/videos/campanadas-de-fin-de-ano/",
  "dec": "https://www.rtve.es/rtve/20261222/loteria-navidad-2026-directo-sorteo-resumen/17361541.shtml",
  "art": "https://www.nasa.gov/mission/artemis-ii/",
  "sp": "https://www.rtve.es/play/audios/especiales-informativos-rne/eclipse-solar-total-espana-fenomeno-astronomico-del-ano/17189225/"
};
// La primera respuesta es la correcta antes de barajar.
const newsBank = `local0|Burgos|¿Qué río pasa junto al paseo del Espolón?|Arlanzón|Ebro|Tajo|Guadalquivir
local1|Burgos|¿Cómo se llama el paseo que une el Arco de Santa María con la plaza del Cid?|El Espolón|La Rambla|La Gran Vía|El Retiro
local2|Burgos|¿Qué arco atraviesas para entrar a la plaza de la Catedral desde el puente de Santa María?|Arco de Santa María|Puerta de Alcalá|Arco del Triunfo|Puerta del Sol
local3|Burgos|¿Qué figura abre la boca al dar las horas en la catedral de Burgos?|El Papamoscas|El Gallo de Oro|El Tragaldabas|El Cid
local4|Burgos|¿Qué estilo destaca en la catedral de Burgos?|Gótico|Egipcio|Griego clásico|Modernista
local5|Burgos|¿Qué animal monta el Cid en su estatua de Burgos?|Caballo|Toro|Camello|León
local6|Burgos|¿Cómo se llama la famosa espada del Cid que comparte nombre con un club de baloncesto burgalés?|Tizona|Excalibur|Durandarte|Andúril
local7|Burgos|¿Cuál de estos barrios está en Burgos?|Gamonal|Triana|Malasaña|El Raval
local8|Burgos|¿En qué parque burgalés está la playa fluvial del Arlanzón?|Fuentes Blancas|El Retiro|El Capricho|La Dehesa de Soria
local9|Burgos|¿Dónde está el Ayuntamiento de Burgos?|Plaza Mayor|Plaza de España|Plaza de Vega|Plaza de Toros
local10|Burgos|¿Qué famoso monasterio de Burgos comparte nombre con los paros laborales?|Las Huelgas|Silos|San Pedro de Cardeña|San Juan
local11|Burgos|¿Dónde se reúnen las peñas para comer el día del Curpillos?|El Parral|El Plantío|El Coliseum|La estación de tren
local12|Burgos|¿Cómo llamamos en Burgos a las fiestas de San Pedro y San Pablo?|Sampedros|Sanfermines|Fallas|Pilares
local13|Burgos|¿Qué se entrega a Santa María la Mayor en la ofrenda de los Sampedros?|Flores|Libros|Velas|Pañuelos
local14|Burgos|¿Qué se estudia en los yacimientos de Atapuerca?|Nuestros antepasados|Los volcanes|Las mareas|Las estrellas
local15|Burgos|¿Qué significan las siglas MEH en Burgos?|Museo de la Evolución Humana|Museo Español de Historia|Museo Europeo del Helado|Museo de Escultura Moderna
local16|Burgos|¿Qué cereal lleva la morcilla típica de Burgos?|Arroz|Avena|Centeno|Maíz
local17|Burgos|¿Qué tipo de queso es el tradicional de Burgos, blanco y suave?|Fresco|Azul|Ahumado|Muy curado
local18|Burgos|¿Qué huevo suele coronar un cojonudo burgalés?|De codorniz|De avestruz|De oca|De pato
local19|Burgos|¿Qué legumbre se usa en la olla podrida burgalesa?|Alubias rojas|Garbanzos|Lentejas|Guisantes
local20|Burgos|¿Qué se asa cuando pedimos lechazo en Aranda?|Cordero|Pollo|Cerdo|Pato
local21|Burgos|¿Qué bebida se elabora en las bodegas de la Ribera del Duero?|Vino|Sidra|Ron|Ginebra
local22|Burgos|¿En qué ciudad se celebra el Sonorama Ribera?|Aranda de Duero|León|Segovia|Santander
local23|Burgos|Completa el nombre de la ciudad burgalesa. Miranda de…|Ebro|Duero|Pisuerga|Miño
local24|Burgos|¿Qué pueblo burgalés tiene una cascada que atraviesa sus calles?|Orbaneja del Castillo|Lerma|Briviesca|Villadiego
local25|Burgos|¿Qué ciudad burgalesa tiene casas colgadas y nombre de bajas temperaturas?|Frías|Medina de Pomar|Belorado|Oña
local26|Burgos|¿Qué villa burgalesa es famosa por su Palacio Ducal, hoy Parador?|Lerma|Roa|Pancorbo|Sasamón
local27|Burgos|¿Qué canto hizo famosos a los monjes de Santo Domingo de Silos?|Gregoriano|Flamenco|Rap|Zarzuela
local28|Burgos|¿De qué son los fósiles más famosos del museo de Salas de los Infantes?|Dinosaurios|Ballenas|Tiburones|Corales
local29|Burgos|¿Qué ruta de peregrinación pasa por Burgos rumbo a Galicia?|Camino de Santiago|Ruta de la Seda|Camino del Rocío|Ruta del Quijote
local30|Burgos|¿Cómo se llama el estadio del Burgos CF de toda la vida?|El Plantío|El Sardinero|San Mamés|Mestalla
local31|Burgos|¿Qué colores identifican al Burgos CF?|Blanco y negro|Rojo y azul|Verde y blanco|Amarillo y azul
local32|Burgos|¿A qué deporte juega el San Pablo Burgos?|Baloncesto|Fútbol|Balonmano|Rugby
local33|Burgos|¿Dónde suele jugar en casa el San Pablo Burgos?|Coliseum|El Plantío|Teatro Principal|Fórum Evolución
local34|Burgos|¿Qué vehículo llevan los participantes de la Vuelta a Burgos?|Bicicleta|Moto|Coche|Patinete
local35|Burgos|¿Qué deporte se practica en el Cross de Atapuerca?|Carrera a pie|Natación|Esquí|Remo
local36|Burgos|¿En qué comunidad autónoma está Burgos?|Castilla y León|Castilla-La Mancha|Cantabria|La Rioja
local37|Burgos|¿Qué ciudad está más cerca de Burgos capital?|Palencia|Sevilla|Málaga|Barcelona
local38|Burgos|¿Qué prenda te vendrá mejor para una helada de enero en Burgos?|Abrigo|Bañador|Chanclas|Pantalón corto
local39|Burgos|¿Qué pueblo burgalés tiene un nombre que invita a salir corriendo y tomar las de…?|Villadiego|Covarrubias|Quintanar|Pineda
general1|Animales|¿Qué animal duerme colgado boca abajo?|Murciélago|Koala|Panda|Zorro
general2|Animales|¿Cuántos brazos tiene un pulpo?|Ocho|Seis|Diez|Cuatro
general3|Animales|¿Qué animal fabrica la miel que tomamos en casa?|Abeja|Hormiga|Mosquito|Grillo
general4|Animales|¿Cuál de estos animales es un mamífero?|Delfín|Tiburón|Sardina|Trucha
general5|Animales|¿Qué ave puede nadar pero no volar?|Pingüino|Gaviota|Águila|Golondrina
general6|Animales|¿Qué animal cambia de color y tiene una lengua muy larga?|Camaleón|Erizo|Mapache|Hámster
general8|Cocina|¿Qué fruta se usa para hacer guacamole?|Aguacate|Manzana|Pera|Mango
general9|Cocina|¿Qué fruto se muele para hacer chocolate?|Cacao|Café|Coco|Cacahuete
general10|Cocina|¿Qué ingrediente da el color rojo al gazpacho tradicional?|Tomate|Pepino|Ajo|Pan
general11|Cocina|¿De qué país es típico el sushi?|Japón|México|Italia|Grecia
general12|Cocina|¿Qué se bate con patatas para hacer una tortilla española clásica?|Huevos|Nata|Agua|Yogur
general13|Cocina|¿Qué se suele mojar en el chocolate caliente en una churrería?|Churros|Aceitunas|Patatas|Croquetas
general15|Música|¿Qué instrumento tiene teclas blancas y negras y pedales?|Piano|Guitarra|Violín|Trompeta
general16|Música|¿Qué grupo británico cantaba con Freddie Mercury?|Queen|The Beatles|ABBA|U2
general17|Música|¿De qué país es Shakira?|Colombia|España|Argentina|México
general18|Música|¿Cuántas cuerdas tiene una guitarra española clásica?|Seis|Cuatro|Ocho|Doce
general19|Música|¿Qué se usa para tocar el violín al frotar sus cuerdas?|Arco|Baquetas|Pedal|Boquilla
general20|Música|¿Qué baile se asocia con Argentina y Uruguay?|Tango|Jota|Sevillanas|Vals vienés
general22|Deporte|¿Qué color tiene la tarjeta que expulsa a un futbolista?|Rojo|Amarillo|Azul|Verde
general23|Deporte|¿Cuántos puntos vale un tiro libre en baloncesto?|Uno|Dos|Tres|Cuatro
general24|Deporte|¿En qué deporte se juega Wimbledon?|Tenis|Pádel|Golf|Bádminton
general25|Deporte|¿Qué objeto se pasa en una carrera de relevos de atletismo?|Testigo|Balón|Disco|Raqueta
general26|Deporte|¿Cuántos aros tiene el símbolo olímpico?|Cinco|Cuatro|Seis|Siete
general27|Deporte|¿Qué pieza del ajedrez se mueve en forma de L?|Caballo|Reina|Torre|Alfil
general29|Viajes|¿En qué ciudad está la Torre Eiffel?|París|Roma|Londres|Viena
general30|Viajes|¿Qué país tiene forma de bota en el mapa?|Italia|Portugal|Francia|Suiza
general31|Viajes|¿Dónde está la Sagrada Familia?|Barcelona|Madrid|Granada|Valencia
general32|Viajes|¿Qué océano separa España de América?|Atlántico|Pacífico|Índico|Ártico
general33|Viajes|¿A qué ciudad viajarías para visitar la Alhambra?|Granada|Toledo|Córdoba|Málaga
general34|Viajes|¿Qué moneda se usa en Portugal?|Euro|Libra|Dólar|Franco
general36|Ciencia|¿Qué planeta se conoce como el planeta rojo?|Marte|Venus|Saturno|Neptuno
general37|Ciencia|¿Qué gas necesitamos del aire para respirar?|Oxígeno|Helio|Hidrógeno|Neón
general38|Ciencia|¿Qué instrumento mide la temperatura?|Termómetro|Brújula|Barómetro|Cronómetro
general39|Ciencia|¿Qué parte de una planta absorbe agua del suelo?|Raíz|Flor|Fruto|Pétalo
general40|Ciencia|En una tormenta lejana, ¿qué percibimos primero?|El relámpago|El trueno|Ambos a la vez|El eco del trueno
general41|Ciencia|¿Cuál es el planeta más grande del sistema solar?|Júpiter|La Tierra|Mercurio|Marte
general43|Palabras|¿Cómo se llama un grupo de lobos?|Manada|Rebaño|Enjambre|Banco
general44|Palabras|¿Qué palabra significa lo contrario de «valiente»?|Cobarde|Atrevido|Audaz|Intrépido
general45|Palabras|¿Qué letra viene después de la N en el abecedario español?|Ñ|O|M|P
general46|Palabras|¿Qué palabra se lee igual de izquierda a derecha y al revés?|Radar|Radio|Rueda|Reloj
general47|Palabras|¿Qué libro cuenta las aventuras de un hidalgo y Sancho Panza?|Don Quijote|La Celestina|El Lazarillo|La Odisea
general48|Palabras|Completa el refrán. A caballo regalado…|No le mires el diente|Al mal tiempo|Buena cara|Poco a poco
general50|Ingenio|Si adelantas al segundo en una carrera, ¿en qué puesto vas?|Segundo|Primero|Tercero|Último
general51|Ingenio|¿Cuántos meses del año tienen al menos 28 días?|Doce|Uno|Dos|Once
general52|Ingenio|¿Qué pesa más, un kilo de plumas o un kilo de hierro?|Pesan igual|El hierro|Las plumas|Depende del color
general53|Ingenio|Si hoy es viernes, ¿qué día será pasado mañana?|Domingo|Sábado|Lunes|Jueves
general54|Ingenio|¿Cuántos calcetines hay en tres pares?|Seis|Tres|Cuatro|Nueve
general55|Ingenio|Si partes dos manzanas por la mitad, ¿cuántas mitades tienes?|Cuatro|Dos|Tres|Ocho
general57|Cine y tele|¿Qué se suele comer en el cine en un cubo de cartón?|Palomitas|Sopa|Gazpacho|Tortilla
general58|Cine y tele|¿Qué premios de cine españoles llevan el apellido de un pintor?|Goya|Óscar|César|Emmy
general59|Cine y tele|¿En qué concurso de televisión se completa un rosco de letras?|Pasapalabra|La ruleta de la suerte|MasterChef|El precio justo
general60|Cine y tele|¿En qué programa compiten los participantes cocinando?|MasterChef|La Voz|Saber y ganar|El Grand Prix
general61|Cine y tele|¿Qué suele gritar el director para empezar a rodar una escena?|¡Acción!|¡Corten!|¡Descanso!|¡Fin!
general62|Cine y tele|¿En qué ciudad de EE. UU. está Hollywood?|Los Ángeles|Miami|Boston|Chicago
general64|Vida diaria|¿Qué botón del mando corta el sonido sin apagar la tele?|Silencio|Pausa|Inicio|Canal siguiente
general65|Vida diaria|¿Qué indica la luz verde de un semáforo peatonal?|Se puede cruzar|Hay que esperar|Fin de la calle|Paso de tren
general66|Vida diaria|¿Qué herramienta usarías para apretar un tornillo de estrella?|Destornillador|Martillo|Serrucho|Lima
general67|Vida diaria|¿Qué aparato sirve para orientarse buscando el norte?|Brújula|Reloj de arena|Linterna|Calculadora
general68|Vida diaria|¿Qué objeto suele tener dientes y sirve para arreglarse el pelo?|Peine|Espejo|Secador|Toalla
general69|Vida diaria|¿Qué usamos para leer un código QR con el móvil?|Cámara|Altavoz|Micrófono|Linterna
bu1|Burgos|¿Dónde bailan tradicionalmente los Gigantones y Gigantillos durante los Sampedros?|Plaza Mayor|Plaza de España|Plaza de Vega|Plaza de Roma
bu9|Burgos|¿Qué ciudad burgalesa acogió el festival Ebrovisión 2026?|Miranda de Ebro|Aranda de Duero|Burgos|Medina de Pomar
bu14|Burgos|¿Qué nombre tenía el protagonista de la Semana Cidiana de Burgos?|Rodrigo Díaz de Vivar|Fernán González|Diego Porcelos|Alfonso VI
bu15|Burgos|¿Qué fruta tardía protagoniza la feria de verano de Salas de Bureba?|Cereza|Manzana|Pera|Ciruela
camp|Televisión|¿Desde dónde dio RTVE las Campanadas peninsulares que abrieron 2027?|Puerta del Sol|Plaza Mayor|Plaza de España|Puerta de Alcalá
dec|Burgos|¿Qué localidad burgalesa recibió una gran parte del Gordo de Navidad de 2026?|Aranda de Duero|Miranda de Ebro|Lerma|Briviesca
art|Espacio|¿Qué astro rodearon los tripulantes de Artemis II en 2026?|La Luna|Marte|Venus|Mercurio
sp|España|¿Qué fenómeno astronómico se vio desde España el 12 de agosto de 2026?|Eclipse total de Sol|Tránsito de Venus|Eclipse total de Luna|Paso del cometa Halley`
    .split("\n")
    .map((line) => line.split("|"));
