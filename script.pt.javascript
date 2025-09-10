// Lista de poemas recientes
const poemas = [
    "En mi alma, en mi cuerpo, en mis sueños, en todo lo que soy, estás tú.",
    "No te ofrezco ningún gozo, sino sólo la dicha fecunda de la imposibilidad, como aguijón continuo de la invisible vida de nuestro amor.",
    "Escribir los versos más tristes esta noche. Yo la quise, y a veces ella también me quiso.",
    "Si te miro y me miras, me basta así",
    "En el jardín de mi vida, eres la flor más hermosa, cuyo aroma y color llenan mi existencia de alegría."
];

// URLs de canciones románticas para incrustar
const canciones = [
    "https://www.youtube.com/embed/F_fP45zG2x4", // Ed Sheeran - Perfect
    "https://www.youtube.com/embed/lp-EO5I60CE", // John Legend - All of Me
    "https://www.youtube.com/embed/kYtGl1Ge4pc"  // La Oreja de Van Gogh - Rosas
];

// Clases CSS para los fondos románticos
const fondosRomanticos = [
    "fondo-romantico-1",
    "fondo-romantico-2",
    "fondo-romantico-3",
    "fondo-romantico-4",
    "fondo-romantico-5"
];

// --- Lógica del Contador de Visitas y Días ---
let contadorVisitas = localStorage.getItem('contadorVisitas') || 0;
contadorVisitas++;
localStorage.setItem('contadorVisitas', contadorVisitas);

let fechaInicio = localStorage.getItem('fechaInicio');
if (!fechaInicio) {
    fechaInicio = new Date().getTime();
    localStorage.setItem('fechaInicio', fechaInicio);
}
const fechaActual = new Date().getTime();
const diferenciaMilisegundos = fechaActual - fechaInicio;
const contadorDias = Math.floor(diferenciaMilisegundos / (1000 * 60 * 60 * 24));

// --- Lógica para el fondo diario ---
const indiceFondo = contadorDias % fondosRomanticos.length;
document.body.classList.add(fondosRomanticos[indiceFondo]);


// --- Resto de la lógica (Poema y Canción) ---
const poemaAleatorio = poemas[Math.floor(Math.random() * poemas.length)];
const cancionAleatoria = canciones[Math.floor(Math.random() * canciones.length)];

document.getElementById("poema-container").textContent = poemaAleatorio;
document.getElementById("contador-container").textContent = `Esta página se ha abierto ${contadorVisitas} veces. Han pasado ${contadorDias} días desde la primera visita.`;
document.getElementById("reproductor-musica").src = cancionAleatoria;
