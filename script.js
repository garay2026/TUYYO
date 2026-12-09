
const preguntas = [
    {
        emoji: "🥰",
        texto: "¿Sabes quién hace que mis días sean más bonitos?",
        opciones: ["Yo 😎", "Tú, por supuesto ❤️", "Los dos 💗"],
        mensaje: "¡Exactamente! Tú tienes una manera muy especial de alegrarme."
    },
    {
        emoji: "💑",
        texto: "¿Cuál de estos momentos te gustaría repetir?",
        opciones: ["Un abrazo interminable 🫂", "Una cita juntos 🌹", "Una tarde de risas 😂"],
        mensaje: "Contigo hasta los momentos más sencillos se vuelven inolvidables."
    },
    {
        emoji: "🌷",
        texto: "¿Qué crees que es lo más bonito de nosotros?",
        opciones: ["Nuestra complicidad 💕", "Nuestras sonrisas 🥰", "Todos nuestros recuerdos ✨"],
        mensaje: "Lo bonito es que todavía tenemos muchísimos recuerdos por crear."
    },
    {
        emoji: "😘",
        texto: "Si pudieras pedir un deseo para nosotros, ¿cuál sería?",
        opciones: ["Más aventuras 🌎", "Más abrazos ❤️", "Muchos momentos felices 💗"],
        mensaje: "Ojalá la vida nos regale muchísimos momentos hermosos."
    },
    {
        emoji: "💌",
        texto: "¿Estás preparada para descubrir lo que hice para ti?",
        opciones: ["¡SÍÍÍ! 😍", "No puedo esperar 🥹", "¡Vamos! ❤️"],
        mensaje: "Entonces disfruta cada detalle. Lo preparé pensando en ti."
    }
];

const razones = [
    "Porque tu sonrisa tiene una manera especial de alegrarme el día.",
    "Porque tu forma de ser te hace única e inolvidable.",
    "Porque disfruto incluso los momentos más sencillos contigo.",
    "Porque tienes pequeños detalles que significan muchísimo.",
    "Porque me encanta escucharte y conocer lo que pasa por tu mente.",
    "Porque siempre encuentras una manera de sorprenderme.",
    "Porque admiro muchas cosas de la persona que eres.",
    "Porque me gusta verte feliz y poder sacarte una sonrisa.",
    "Porque cada recuerdo contigo tiene un lugar especial en mi corazón.",
    "Porque entre tantas personas, me encanta que seas tú."
];

let preguntaActual = 0;
let creandoCorazones = true;

function mostrarPantalla(id) {
    document.querySelectorAll(".pantalla").forEach(pantalla => {
        pantalla.classList.remove("activa");
    });

    const destino = document.getElementById(id);

    if (destino) {
        destino.classList.add("activa");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function comenzar() {
    preguntaActual = 0;

    const musica = document.getElementById("musicaFondo");

    if (musica) {
        musica.volume = 0.35;

        musica.play().catch(error => {
            console.log("No se pudo iniciar la música:", error);
        });
    }

    mostrarPregunta();
    mostrarPantalla("quiz");
}

function mostrarPregunta() {
    const pregunta = preguntas[preguntaActual];

    document.getElementById("contador").textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;

    document.getElementById("emoji").textContent = pregunta.emoji;
    document.getElementById("pregunta").textContent = pregunta.texto;
    document.getElementById("respuesta").textContent = "";
    document.getElementById("siguiente").classList.add("oculto");

    const contenedor = document.getElementById("opciones");
    contenedor.innerHTML = "";

    pregunta.opciones.forEach(opcion => {
        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent = opcion;

        boton.addEventListener("click", () => {
            seleccionarOpcion(boton, pregunta);
        });

        contenedor.appendChild(boton);
    });
}

function seleccionarOpcion(boton, pregunta) {
    const opciones = document.querySelectorAll(".opcion");

    if (boton.disabled) return;

    opciones.forEach(opcion => {
        opcion.disabled = true;
        opcion.classList.remove("seleccionada");
    });

    boton.classList.add("seleccionada");

    document.getElementById("respuesta").textContent =
        pregunta.mensaje;

    document.getElementById("siguiente").classList.remove("oculto");
}

function siguientePregunta() {
    preguntaActual++;

    if (preguntaActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarRazones();
    }
}

function mostrarRazones() {
    const lista = document.getElementById("listaRazones");
    lista.innerHTML = "";

    razones.forEach((razon, indice) => {
        const elemento = document.createElement("div");

        elemento.className = "razon";
        elemento.textContent = `${indice + 1}. ${razon}`;
        elemento.style.animationDelay = `${indice * 0.12}s`;

        lista.appendChild(elemento);
    });

    mostrarPantalla("razones");
}

function irANosotros() {
    mostrarPantalla("nosotros");
}

function abrirCarta() {
    const sobre = document.getElementById("sobre");
    const mensaje = document.getElementById("mensajeCarta");

    sobre.classList.remove("abierto");
    sobre.classList.remove("oculto");
    mensaje.classList.add("oculto");

    mostrarPantalla("carta");
}

function revelarCarta() {
    const sobre = document.getElementById("sobre");
    const mensaje = document.getElementById("mensajeCarta");

    if (sobre.classList.contains("abierto")) return;

    sobre.classList.add("abierto");

    setTimeout(() => {
        sobre.classList.add("oculto");
        mensaje.classList.remove("oculto");
    }, 950);
}

function finalizar() {
    mostrarPantalla("final");

    for (let i = 0; i < 18; i++) {
        setTimeout(crearCorazon, i * 100);
    }
}

function crearCorazon() {
    const contenedor = document.getElementById("hearts");

    if (!contenedor || !creandoCorazones || document.hidden) return;

    const simbolos = ["♡", "♥", "💗", "💙", "🌸", "✧", "🦋"];
    const corazon = document.createElement("span");

    corazon.className = "corazon-flotante";
    corazon.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];

    corazon.style.left = Math.random() * 100 + "%";
    corazon.style.fontSize = (14 + Math.random() * 19) + "px";
    corazon.style.animationDuration = (7 + Math.random() * 6) + "s";
    corazon.style.animationDelay = (Math.random() * 1.5) + "s";

    contenedor.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 15000);
}

function prepararFotografias() {
    document.querySelectorAll(".foto-persona").forEach(imagen => {
        const placeholder = imagen.parentElement.querySelector(".foto-placeholder");

        imagen.addEventListener("load", () => {
            imagen.classList.add("cargada");
            placeholder.style.display = "none";
        });

        imagen.addEventListener("error", () => {
            imagen.classList.remove("cargada");
            placeholder.style.display = "flex";
        });

        if (imagen.complete && imagen.naturalWidth > 0) {
            imagen.classList.add("cargada");
            placeholder.style.display = "none";
        }
    });
}

function controlarReproduccion() {
    const audios = [
        document.getElementById("musicaFondo"),
        document.getElementById("cancionPrincesa"),
        document.getElementById("cancionLatin")
    ];

    const video = document.getElementById("videoEspecial");
    const reproductores = [...audios, video].filter(Boolean);

    reproductores.forEach(reproductor => {
        reproductor.addEventListener("play", () => {
            reproductores.forEach(otro => {
                if (otro !== reproductor) {
                    otro.pause();
                }
            });
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    prepararFotografias();
    controlarReproduccion();

    setInterval(crearCorazon, 1100);
});
