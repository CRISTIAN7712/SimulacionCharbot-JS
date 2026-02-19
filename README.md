# 🤖 ChatBot con Base de Conocimiento (JS Nativo)

Este proyecto es una interfaz de chat inteligente desarrollada con **HTML5, CSS3 y JavaScript Vanilla**.  
El bot utiliza una base de conocimientos externa en formato JSON y simula un motor de procesamiento de lenguaje natural (NLP) mediante la detección de patrones de coincidencia y el manejo dinámico del DOM.

---

## 🚀 Características Principales

- **Carga asíncrona**: Implementación de `fetch` con `async/await` para el consumo de datos externos (`knowledge.json`).
- **Motor de búsqueda de "intents"**: Lógica de comparación de cadenas para encontrar la mejor respuesta basada en patrones definidos.
- **Interfaz dinámica y reactiva**:
  - **Contador en tiempo real**: Seguimiento del número de mensajes activos en la sesión.
  - **Feedback visual**: Simulación del estado *"Escribiendo..."* para mejorar la experiencia de usuario (UX).
  - **Modo oscuro/claro**: Gestión de temas mediante variables de CSS (`:root`) y manipulación de clases.
- **Manipulación avanzada del DOM**:
  - Clonación temporal de mensajes mediante **doble clic**.
  - Uso de `scrollIntoView` para mantener el foco en el último mensaje.
  - Comando especial **"salir"** para el reinicio controlado del estado de la aplicación.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y contenedores dinámicos.
- **CSS3**:
  - Diseño flexible con **Flexbox**.
  - Soporte para temas (Dark/Light mode).
  - Personalización de `scrollbar` para una estética moderna.
- **JavaScript (ES6+)**:
  - Manejo de eventos (`click`, `keydown`, `dblclick`).
  - Métodos de inserción: `insertAdjacentHTML`, `appendChild` y `replaceChild`.
  - Gestión de temporizadores con `setTimeout`.

---

## 📂 Estructura del Proyecto

```bash
├── index.html      # Estructura y maquetación principal
├── styles.css      # Estilos, variables de color y animaciones
├── script.js       # Lógica del motor, eventos y asincronía
└── knowledge.json  # Base de datos (intents, patterns y responses)
```

---

## 📖 Instrucciones de Uso

### 🔹 Requisito de datos
Asegúrate de que el archivo `knowledge.json` tenga una estructura de `"intents"` que incluya un `tag` **default** para las respuestas no encontradas.

### 🔹 Servidor local
Debido al uso de peticiones asíncronas (`fetch`), es necesario ejecutar el proyecto a través de un servidor local (como Live Server en VS Code) para evitar restricciones de CORS.

### 🔹 Interacción

- Usa la tecla **Enter** o el botón **Enviar** para comunicarte.
- Haz **doble clic** sobre una burbuja de chat para probar la funcionalidad de clonación.
- Escribe **"salir"** para limpiar la pantalla y reiniciar la sesión.

---

## 📝 Notas de Desarrollo

Este proyecto ha sido diseñado con un enfoque educativo, ideal para demostrar conceptos clave en el entrenamiento de nuevos desarrolladores:

- **Gestión de memoria**: Limpieza automática de nodos clonados para evitar el desbordamiento del DOM.
- **Seguridad**: Diferenciación clara entre el uso de `textContent` (entrada de usuario) e `innerHTML` (respuestas controladas).
- **Arquitectura**: Separación de responsabilidades entre la lógica de búsqueda y la lógica de renderizado.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.  
Puedes usarlo, modificarlo y distribuirlo libremente, siempre que mantengas el aviso de licencia original.

---

## 👤 Autor

Desarrollado por un **Trainer en Desarrollo de Software**

**Enfoque:** Educación técnica y creación de materiales didácticos para estudiantes de programación.  
**Especialidad:** Full Stack Development con énfasis en JavaScript, Java y arquitectura de software.  
**Propósito:** Facilitar la comprensión de conceptos abstractos mediante herramientas visuales e interactivas.

---

<p align="center">
  <img width="300" src="https://i.imgur.com/YYf2LgH.png" alt="Logo del autor">
</p>

---
<p align="center">
  2026
</p> 


