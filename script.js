const input = document.getElementById("input");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const contador = document.getElementById("contador");
const themeBtn = document.getElementById("themeBtn");
const titulo = document.getElementById("titulo");

let knowledgeBase = null;

/* =====================================================
1️⃣ Manipulación inicial
===================================================== */

titulo.textContent = "🤖 ChatBot con Base de Conocimiento";
titulo.innerHTML += " <small style='font-size:12px;'>Simulación Inteligente</small>";

messages.insertAdjacentHTML("beforeend",
"<div class='message bot'>Hola 👋 Estoy cargando mi conocimiento...</div>"
);

contador.style.cssText = "font-weight:bold; margin-top:5px;";
titulo.setAttribute("data-version","3.0");

/* =====================================================
2️⃣ Cargar JSON externo
===================================================== */

async function cargarConocimiento(){
    try {
        const response = await fetch("knowledge.json");
        knowledgeBase = await response.json();

        messages.insertAdjacentHTML("beforeend",
        "<div class='message bot'>✅ Base de conocimiento cargada correctamente.</div>"
        );

        actualizarContador();

    } catch(error){
        messages.insertAdjacentHTML("beforeend",
        "<div class='message bot'>❌ Error cargando knowledge.json</div>"
        );
    }
}

cargarConocimiento();

/* =====================================================
3️⃣ Motor de búsqueda inteligente
===================================================== */

function buscarRespuesta(texto){

    if(!knowledgeBase) return "Estoy cargando información... ⏳";

    texto = texto.toLowerCase();

    let mejorIntent = null;
    let maxCoincidencias = 0;

    knowledgeBase.intents.forEach(intent => {

        let coincidencias = 0;

        intent.patterns.forEach(pattern => {
            if(texto.includes(pattern.toLowerCase())){
                coincidencias++;
            }
        });

        if(coincidencias > maxCoincidencias){
            maxCoincidencias = coincidencias;
            mejorIntent = intent;
        }
    });

    if(mejorIntent && maxCoincidencias > 0){
        const respuestas = mejorIntent.responses;
        return respuestas[Math.floor(Math.random()*respuestas.length)];
    }

    const fallback = knowledgeBase.intents.find(i => i.tag === "default");
    return fallback.responses[Math.floor(Math.random()*fallback.responses.length)];
}

/* =====================================================
4️⃣ Crear mensajes dinámicamente
===================================================== */

function actualizarContador(){
    contador.textContent = "Mensajes: " + messages.children.length;
}

function crearMensaje(texto,tipo){

    const mensaje = document.createElement("div");
    mensaje.classList.add("message",tipo);

    if(tipo==="user"){
        mensaje.textContent = texto;
    }else{
        mensaje.innerHTML = texto;
    }

    mensaje.setAttribute("data-role",tipo);

    messages.appendChild(mensaje);
    messages.scrollTop = messages.scrollHeight;

    actualizarContador();

    return mensaje;
}

/* =====================================================
5️⃣ Función central de envío
===================================================== */

function enviarMensaje(){
    const textoUsuario = input.value.trim();
    if(textoUsuario === "") return;

    // Lógica de salida/reinicio
    if(textoUsuario.toLowerCase() === "salir"){
        crearMensaje(textoUsuario, "user");
        input.value = "";
        
        const despedida = crearMensaje("Cerrando sesión y reiniciando... 👋", "bot");
        
        // Esperamos un momento para que el usuario vea el mensaje antes de borrar todo
        setTimeout(() => {
            reiniciarChat();
        }, 1500);
        return; // Detenemos la ejecución aquí
    }

    crearMensaje(textoUsuario, "user");
    input.value = "";

    const typing = crearMensaje("Escribiendo...", "bot");
    typing.classList.add("typing");

    setTimeout(() => {
        const respuestaTexto = buscarRespuesta(textoUsuario);
        const respuesta = document.createElement("div");
        respuesta.classList.add("message", "bot");
        respuesta.innerHTML = respuestaTexto;

        messages.replaceChild(respuesta, typing);
        actualizarContador();
    }, 1000);
}

/* =====================================================
6️⃣ Eventos
===================================================== */

// Click en botón
sendBtn.addEventListener("click", enviarMensaje);

// Enviar con Enter
input.addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){
        e.preventDefault();
        enviarMensaje();
    }
});

/* =====================================================
7️⃣ Clonar y eliminar mensajes
===================================================== */

messages.addEventListener("dblclick",(e)=>{

    if(e.target.classList.contains("message")){

        const clon = e.target.cloneNode(true);
        messages.insertBefore(clon,e.target.nextSibling);

        setTimeout(()=>{
            if(messages.contains(clon)){
                messages.removeChild(clon);
                actualizarContador();
            }
        },2000);
    }

});

/* =====================================================
8️⃣ Tema dinámico
===================================================== */

themeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("light");
});

/* =====================================================
9️⃣ Función de Reinicio
===================================================== */

function reiniciarChat() {
    // 1. Limpiar el contenedor de mensajes
    messages.innerHTML = "";
    
    // 2. Mensaje de bienvenida inicial
    messages.insertAdjacentHTML("beforeend",
        "<div class='message bot'>🔄 Chat reiniciado. ¡Hola de nuevo!</div>"
    );
    
    // 3. Resetear el input y contador
    input.value = "";
    actualizarContador();
}
