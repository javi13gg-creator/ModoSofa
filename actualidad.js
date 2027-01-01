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

Object.assign(newsSources,{
  "mid0": "https://catedralburgos.com/visitar-catedral-burgos/escalera-dorada/",
  "mid1": "https://www.cajadeburgos.com/centro/cultural-cordon/",
  "mid2": "https://turismoburgos.es/monumentosburgos/monumentosburgos_008.htm",
  "mid3": "https://www.atapuerca.org/es/ficha/ZB1648BBB-8012-4BD3-9B4C72EC4AEB4F1D/gran-dolina-td6",
  "mid4": "https://caminosnaturales.es/es/red-de-caminos-naturales/poi-detalle/ID.01.34.06.09/575eb61b-8f23-43fe-9331-795ebe61f4cd",
  "mid5": "https://caminodesantiago.consumer.es/los-caminos-de-santiago/camino-frances/etapa-de-burgos-a-hontanas",
  "mid6": "https://www.archiburgos.es/wp-content/uploads/amo-a-mi-pueblo.pdf#page=961",
  "mid7": "https://burgos.es/provincia/cultura/monumentos/ermita-de-san-bernabe",
  "mid8": "https://destinoburgos.com/pois/249/visita-el-puente-medieval-de-frias-en-burgos",
  "mid9": "https://www.riberadelduero.es/la-do-ribera-del-duero/variedades-de-uva",
  "mid10": "https://cultura.aytoburgos.es/home/-/asset_publisher/siDD5olxauJN/content/san-lesmes.-30-de-enero",
  "mid11": "https://cultura.burgos.es/turismo/rutas-e-itinerarios/camino-del-cid",
  "mid12": "https://burgosfilmcommission.org/localizacion/el-pozo-azul/",
  "mid13": "https://burgosfilmcommission.org/lugares/cementerio-sad-hill/",
  "mid14": "https://castillayleonfilm.com/localizacion/teatro-de-clunia/",
  "mid15": "https://www.burgos.es/provincia/cultura/monumentos/monasterio-de-las-huelgas",
  "mid16": "https://mesonlosherreros.es/",
  "mid17": "https://www.burgos.es/provincia/gastronomia/alimentos/alubias-de-ibeas",
  "mid18": "https://www.vueltaburgos.com/es/gall-sentencia-la-vuelta-a-burgos-en-una-exhibicion-de-pellizzari-en-las-lagunas-de-neila/",
  "mid19": "https://acb.com/es/liga/noticias/el-hereda-san-pablo-burgos-reina-por-segunda-vez-en-europa-59-64-133265",
  "mid20": "https://burgos.es/provincia/cultura/espacios/canon-de-rio-lobos",
  "mid21": "https://www.spain.info/es/agenda/fiestas-san-juan-monte/",
  "mid22": "https://www.burgos.es/provincia/municipio/briviesca",
  "mid24": "https://turismoburgos.org/wp-content/uploads/2017/08/Folleto-familias-Planes-Zonas.pdf#page=3",
  "mid26": "https://www.burgos.es/node/49706",
  "mid27": "https://www.turismocastillayleon.com/es/eurovelo1cyl.ficheros/188816-Recorre%20EUROVELO%201%20por%20Castilla%20y%20Le%C3%B3n.pdf#page=10",
  "mid29": "https://catedraldeburgos.es/historia/",
  "mid31": "https://www.turisigno.fundacioncnse.org/burgos/barrios-puente-san-pablo.php",
  "mid32": "https://www.archiburgos.es/parroquias/parroquia-sta-maria-la-real-y-antigua-burgos",
  "mid33": "https://burgos.es/provincia/cultura/fiestas/fiestas-del-curpillos",
  "mid35": "https://www.cultura.burgos.es/provincia/cultura/fiestas/fiesta-del-colacho",
  "mid36": "https://www.cdmirandes.com/estadio",
  "mid39": "https://www.burgos.es/provincia/gastronomia/alimentos/cerezas-caderechas"
});
const mediumBank = `mid0|Burgos|¿Quién diseñó la Escalera Dorada de la catedral?|Diego de Siloé|Juan de Herrera|Antonio Gaudí|Juan de Colonia
mid1|Burgos|¿Dónde recibieron los Reyes Católicos a Colón tras su segundo viaje?|Casa del Cordón|Palacio de la Isla|Arco de Santa María|Castillo de Burgos
mid2|Burgos|¿Dónde están enterrados los padres de Isabel la Católica?|Cartuja de Miraflores|Las Huelgas|Catedral de Burgos|San Pedro de Cardeña
mid3|Burgos|¿En qué yacimiento de Atapuerca aparecieron los restos de Homo antecessor del nivel TD6?|Gran Dolina|Sima de los Huesos|El Portalón|Cueva del Mirador
mid4|Burgos|¿Qué río desemboca en el Arlanzón dentro de Burgos capital?|Vena|Oca|Arlanza|Pisuerga
mid5|Burgos|Si haces el Camino Francés desde Burgos hacia León, ¿qué pueblo te queda por delante?|Hornillos del Camino|Belorado|Agés|Villafranca Montes de Oca
mid6|Burgos|¿Qué río pasa por Covarrubias y Lerma?|Arlanza|Arlanzón|Esgueva|Oca
mid7|Burgos|¿En qué complejo de cuevas está la ermita de San Bernabé?|Ojo Guareña|Atapuerca|El Soplao|Valporquero
mid8|Burgos|¿Qué río cruza el puente fortificado de Frías?|Ebro|Nela|Duero|Arlanza
mid9|Burgos|¿Qué uva se conoce en la Ribera del Duero como Tinta del País?|Tempranillo|Garnacha|Mencía|Monastrell
mid10|Burgos|¿En qué mes celebra Burgos la fiesta de su patrón San Lesmes?|Enero|Marzo|Junio|Septiembre
mid11|Burgos|¿De qué localidad sale la ruta del Destierro del Camino del Cid?|Vivar del Cid|Cardeñajimeno|Santo Domingo de Silos|Covarrubias
mid12|Burgos|¿Junto a qué pueblo está el Pozo Azul, famoso por el espeleobuceo?|Covanera|Orbaneja del Castillo|Frías|Puentedey
mid13|Burgos|¿Para qué película se construyó el cementerio de Sad Hill?|El bueno, el feo y el malo|Por un puñado de dólares|Hasta que llegó su hora|La muerte tenía un precio
mid14|Burgos|¿Qué ciudad romana de Burgos conserva un gran teatro al aire libre?|Clunia|Numancia|Segóbriga|Itálica
mid15|Burgos|¿Qué rey de Castilla fundó el monasterio de Las Huelgas?|Alfonso VIII|Alfonso X|Fernando III|Juan II
mid16|Burgos|Para convertir un cojonudo en una cojonuda, ¿qué sustituye al chorizo?|Morcilla|Jamón|Cecina|Panceta
mid17|Burgos|¿De qué localidad son las alubias más típicas de la olla podrida burgalesa?|Ibeas de Juarros|Lerma|Villadiego|Espinosa de los Monteros
mid18|Burgos|¿De qué color es el maillot del líder de la Vuelta a Burgos masculina?|Morado|Rojo|Amarillo|Rosa
mid19|Burgos|¿En qué país ganó el San Pablo Burgos su segunda Champions de baloncesto en 2021?|Rusia|Grecia|Turquía|España
mid20|Burgos|¿Con qué provincia comparte Burgos el parque natural del Cañón del Río Lobos?|Soria|Segovia|Palencia|La Rioja
mid21|Burgos|¿Dónde se celebran las fiestas de San Juan del Monte?|Miranda de Ebro|Aranda de Duero|Briviesca|Medina de Pomar
mid22|Burgos|¿Qué localidad es la capital de La Bureba?|Briviesca|Oña|Belorado|Pancorbo
mid23|Burgos|¿Qué provincia rodea el enclave burgalés de Treviño?|Álava|Vizcaya|La Rioja|Cantabria
mid24|Burgos|¿Cuál de estas provincias no limita con Burgos?|León|Segovia|Palencia|Valladolid
mid25|Burgos|¿Qué puerto atraviesas por la A-1 de Burgos a Madrid al dejar Segovia?|Somosierra|Navacerrada|Pajares|El Escudo
mid26|Burgos|¿En qué sierra está el pico San Millán, el más alto de Burgos?|Sierra de la Demanda|Sierra de Gredos|Sierra de Guadarrama|Sierra de Urbión
mid27|Burgos|¿Qué nombre recibe el tramo burgalés del Camino de Santiago que pasa por Castrojeriz?|Camino Francés|Camino del Norte|Camino Primitivo|Vía de la Plata
mid28|Burgos|¿Qué dos personajes descansan bajo el crucero de la catedral de Burgos?|El Cid y Jimena|Los Reyes Católicos|Alfonso VIII y Leonor|Juana y Felipe el Hermoso
mid29|Burgos|¿Qué rey puso la primera piedra de la catedral gótica de Burgos en 1221?|Fernando III|Alfonso VIII|Carlos I|Felipe II
mid30|Burgos|¿Qué edificio está junto al Museo de la Evolución Humana?|Fórum Evolución|Teatro Principal|Casa del Cordón|Palacio de la Isla
mid31|Burgos|¿Qué puente de Burgos está decorado con esculturas de personajes del entorno del Cid?|San Pablo|Santa María|San Amaro|Puente de la Universidad
mid32|Burgos|¿En qué barrio está la iglesia de Santa María la Real y Antigua?|Gamonal|San Pedro de la Fuente|Capiscol|Villímar
mid33|Burgos|¿Qué día de la semana se celebra el Curpillos burgalés?|Viernes|Jueves|Sábado|Domingo
mid34|Burgos|¿Cuál de estas localidades pertenece a Las Merindades?|Medina de Pomar|Roa|Lerma|Salas de los Infantes
mid35|Burgos|¿En qué localidad se celebra la fiesta de El Colacho?|Castrillo de Murcia|Castrillo del Val|Castrillo de la Vega|Castrillo de Riopisuerga
mid36|Burgos|¿Qué equipo juega como local en Anduva?|Mirandés|Arandina|Burgos CF|Numancia
mid37|Burgos|¿Qué equipo de fútbol juega en El Montecillo?|Arandina|Mirandés|Burgos CF|Gimnástica Segoviana
mid38|Burgos|¿En qué ciudad se celebra el festival Ebrovisión?|Miranda de Ebro|Logroño|Zaragoza|Tudela
mid39|Burgos|¿Qué fruta da fama al valle de las Caderechas además de la manzana reineta?|Cereza|Ciruela|Pera|Melocotón
mid40|Geografía|¿Qué capital europea está a orillas del Danubio?|Budapest|Praga|Varsovia|Berlín
mid41|Geografía|¿Qué país comparte la frontera terrestre más larga con España?|Portugal|Francia|Andorra|Marruecos
mid42|Geografía|¿Qué isla canaria está más al este?|Lanzarote|Fuerteventura|La Palma|Gran Canaria
mid43|Geografía|¿Cuál es la capital de Australia?|Canberra|Sídney|Melbourne|Brisbane
mid44|Geografía|¿Qué mar separa Italia de Croacia?|Adriático|Egeo|Tirreno|Negro
mid45|Geografía|¿Qué río pasa por Córdoba y Sevilla?|Guadalquivir|Guadiana|Segura|Tajo
mid46|Cocina|¿Qué fruto seco lleva el pesto genovés tradicional?|Piñón|Nuez|Almendra|Avellana
mid47|Cocina|¿Qué legumbre es la base del hummus clásico?|Garbanzo|Lenteja|Alubia blanca|Soja
mid48|Cocina|¿Qué queso lleva el tiramisú tradicional?|Mascarpone|Ricotta|Mozzarella|Burrata
mid49|Cocina|¿Qué especia da su color amarillo a la paella tradicional?|Azafrán|Pimentón|Comino|Jengibre
mid50|Cocina|¿Qué cereal se utiliza para preparar el sake japonés?|Arroz|Trigo|Cebada|Maíz
mid51|Cocina|¿Qué salsa se hace con mantequilla, harina y leche?|Bechamel|Holandesa|Carbonara|Tártara
mid52|Naturaleza|¿Cuál de estos mamíferos pone huevos?|Ornitorrinco|Koala|Delfín|Murciélago
mid53|Naturaleza|¿Cuántos corazones tiene un pulpo?|Tres|Uno|Dos|Cuatro
mid54|Naturaleza|¿Qué animal es el pariente vivo más cercano de las ballenas entre estos cuatro?|Hipopótamo|Foca|Manatí|Morsa
mid55|Naturaleza|¿Qué parte de la planta es la patata que comemos?|Tallo subterráneo|Raíz|Fruto|Semilla
mid56|Naturaleza|¿Cuál de estos animales es un anfibio?|Salamandra|Lagartija|Camaleón|Gecko
mid57|Naturaleza|¿Qué ave es capaz de volar hacia atrás de forma sostenida?|Colibrí|Vencejo|Golondrina|Halcón
mid58|Deporte|¿Quién ganó el Mundial masculino de fútbol de 2006?|Italia|Brasil|Francia|Alemania
mid59|Deporte|¿En qué superficie se juega Roland Garros?|Tierra batida|Hierba|Pista dura|Moqueta
mid60|Deporte|¿Qué distancia tiene una maratón oficial?|42,195 km|42,095 km|42,500 km|41,195 km
mid61|Deporte|¿Cuántos jugadores de un equipo de balonmano hay en pista contando al portero, sin exclusiones?|Siete|Seis|Ocho|Nueve
mid62|Deporte|¿Qué maillot distingue al líder de la montaña en el Tour de Francia?|Blanco con lunares rojos|Verde|Amarillo|Blanco liso
mid63|Deporte|¿Qué ciudad acogió los Juegos Olímpicos de verano tras Barcelona 92?|Atlanta|Sídney|Seúl|Atenas
mid64|Historia|¿Qué civilización construyó Machu Picchu?|Inca|Azteca|Maya|Olmeca
mid65|Historia|¿Cuál de estos acontecimientos ocurrió primero?|Revolución francesa|Guerra Civil española|Primera Guerra Mundial|Hundimiento del Titanic
mid66|Historia|¿En qué década cayó el Muro de Berlín?|Años 80|Años 60|Años 70|Años 90
mid67|Historia|¿Qué rey español fue apodado «el Sabio»?|Alfonso X|Alfonso VIII|Felipe II|Carlos III
mid68|Historia|¿Qué pueblo fundó la ciudad de Cádiz según la tradición histórica?|Fenicios|Romanos|Griegos|Visigodos
mid69|Historia|¿Quién completó la primera vuelta al mundo tras la muerte de Magallanes?|Juan Sebastián Elcano|Vasco de Gama|Cristóbal Colón|Hernán Cortés
mid70|Música|¿En qué ciudad se formaron los Beatles?|Liverpool|Londres|Mánchester|Birmingham
mid71|Música|¿Qué grupo tenía como vocalista a Ana Torroja?|Mecano|Fangoria|Amaral|Presuntos Implicados
mid72|Música|¿Cuál de estos instrumentos pertenece a la familia de viento madera?|Saxofón|Trompeta|Trombón|Tuba
mid73|Música|¿Qué compositor escribió «Las cuatro estaciones»?|Vivaldi|Mozart|Bach|Beethoven
mid74|Música|¿Qué cantante nació en Barbados?|Rihanna|Beyoncé|Adele|Shakira
mid75|Música|¿De qué país era el grupo ABBA?|Suecia|Noruega|Finlandia|Dinamarca
mid76|Cine y tele|¿Quién dirigió «Jurassic Park» en 1993?|Steven Spielberg|James Cameron|George Lucas|Ridley Scott
mid77|Cine y tele|¿Qué película de Almodóvar ganó el Óscar a mejor película extranjera?|Todo sobre mi madre|Volver|Dolor y gloria|Mujeres al borde de un ataque de nervios
mid78|Cine y tele|¿En qué ciudad se ambienta principalmente la serie «Friends»?|Nueva York|Boston|Chicago|Seattle
mid79|Cine y tele|¿Qué actor protagonizó «Forrest Gump»?|Tom Hanks|Robin Williams|Tom Cruise|Kevin Costner
mid80|Cine y tele|¿Qué festival de cine entrega la Concha de Oro?|San Sebastián|Cannes|Venecia|Berlín
mid81|Cine y tele|¿De qué país es la película «Parásitos» de Bong Joon-ho?|Corea del Sur|Japón|China|Tailandia
mid82|Ciencia|¿Qué elemento químico tiene el símbolo K?|Potasio|Calcio|Sodio|Fósforo
mid83|Ciencia|¿Qué planeta tarda menos en dar una vuelta al Sol?|Mercurio|Venus|Marte|La Tierra
mid84|Ciencia|¿En qué órgano se produce la insulina?|Páncreas|Hígado|Bazo|Estómago
mid85|Ciencia|¿Qué unidad mide la resistencia eléctrica?|Ohmio|Amperio|Vatio|Voltio
mid86|Ciencia|¿Qué gas es el más abundante en la atmósfera terrestre?|Nitrógeno|Oxígeno|Argón|Dióxido de carbono
mid87|Ciencia|¿Cuál es el hueso más largo del cuerpo humano?|Fémur|Tibia|Húmero|Peroné
mid88|Ingenio|De la 1.ª a la 3.ª campanada pasan 4 s. ¿Y de la 1.ª a la 6.ª al mismo ritmo?|10 segundos|8 segundos|12 segundos|6 segundos
mid89|Ingenio|¿Cuántas veces aparece el dígito 9 al escribir los números del 1 al 20?|2|1|3|4
mid90|Ingenio|Un jersey de 60 € tiene un 25 % de descuento. ¿Cuánto pagas?|45 €|40 €|48 €|50 €
mid91|Ingenio|Si ayer fue domingo, ¿qué día será dentro de tres días?|Jueves|Miércoles|Viernes|Martes
mid92|Ingenio|¿Cuántas caras suman dos cubos separados?|12|8|16|10
mid93|Ingenio|Tienes 12 monedas. Gastas un tercio y luego la mitad de las que quedan. ¿Cuántas conservas?|4|2|3|6
mid94|Arte y letras|¿Quién pintó «Las meninas»?|Velázquez|Goya|Murillo|El Greco
mid95|Arte y letras|¿Quién escribió «Cien años de soledad»?|Gabriel García Márquez|Mario Vargas Llosa|Julio Cortázar|Jorge Luis Borges
mid96|Arte y letras|¿Qué arquitecto diseñó la Casa Batlló?|Antoni Gaudí|Santiago Calatrava|Rafael Moneo|Lluís Domènech i Montaner
mid97|Arte y letras|¿En qué museo de Madrid se exhibe el «Guernica»?|Reina Sofía|Prado|Thyssen|Sorolla
mid98|Arte y letras|¿Qué poeta escribió «Romancero gitano»?|Federico García Lorca|Antonio Machado|Rafael Alberti|Miguel Hernández
mid99|Arte y letras|¿Qué pintor se cortó parte de una oreja?|Van Gogh|Monet|Dalí|Picasso`.split("\n").map(line => line.split("|"));
