# Actividad 4: Juego de Adivinar el Número con Angular

## Descripción General

Esta es una aplicación de Angular que implementa un juego interactivo de "Adivinar el Número". El objetivo es simple: el usuario debe adivinar un número secreto generado por la aplicación. La interfaz es moderna, reactiva y fácil de usar, construida con las últimas características de Angular, incluyendo Signals para la gestión del estado y la nueva sintaxis de control de flujo en las plantillas.

La aplicación ofrece tres niveles de dificultad (Fácil, Medio, Difícil), cada uno con un rango de números diferente. Proporciona retroalimentación en tiempo real al usuario, indicando si su intento es demasiado alto, demasiado bajo o correcto. Además, mantiene un historial de los intentos del usuario y muestra estadísticas de la partida, como la probabilidad de acierto y la efectividad del jugador.

## Características Implementadas

### Diseño y Estilo

*   **Estética Moderna:** La interfaz de usuario es limpia, visualmente atractiva y sigue los principios de diseño moderno. Utiliza una paleta de colores equilibrada, tipografía clara y un diseño bien espaciado para una experiencia de usuario agradable.
*   **Componentes Interactivos:** El juego incluye botones, campos de entrada y paneles de estado que responden a las interacciones del usuario. Los elementos visuales, como el cambio de color al ganar, mejoran la retroalimentación y la inmersión.
*   **Diseño Responsivo:** La aplicación está diseñada para ser completamente funcional en diferentes tamaños de pantalla, desde dispositivos móviles hasta ordenadores de escritorio.
*   **Iconografía y Efectos Visuales:** Se utilizan iconos para mejorar la comprensión de los elementos de la interfaz. Los efectos, como una sutil animación al ganar, añaden un toque de dinamismo.

### Funcionalidades del Juego

*   **Niveles de Dificultad:**
    *   **Fácil:** Adivina un número entre 1 y 10.
    *   **Medio:** Adivina un número entre 1 y 50.
    *   **Difícil:** Adivina un número entre 1 y 100.
*   **Gestión del Estado con Signals:** El estado del juego (número secreto, intentos, mensajes, etc.) se gestiona de forma reactiva utilizando Angular Signals, lo que garantiza una actualización eficiente y automática de la interfaz.
*   **Lógica del Juego:**
    *   El usuario introduce un número en un campo de texto.
    *   La aplicación compara el número introducido con el número secreto.
    *   Se muestra un mensaje indicando si el número es "demasiado alto", "demasiado bajo" o si ha adivinado correctamente.
    *   La aplicación actualiza el número de intentos con cada intento.
*   **Historial de Intentos:** Se muestra una lista de los números que el usuario ha intentado, permitiéndole llevar un registro de sus conjeturas.
*   **Estadísticas de la Partida:**
    *   **Probabilidad de Acierto:** Calcula y muestra la probabilidad de adivinar el número en el primer intento.
    *   **Efectividad:** Muestra el porcentaje de efectividad del jugador, calculado a partir del número de intentos.
*   **Reinicio del Juego:** El usuario puede reiniciar el juego en cualquier momento, lo que genera un nuevo número secreto y restablece el estado de la partida.

## Plan de Desarrollo Futuro

### Próximas Características

*   **Animaciones y Efectos de Sonido:**
    *   **Plan:** Mejorar la experiencia del usuario añadiendo animaciones al adivinar correctamente, al cambiar de dificultad o al reiniciar el juego. Incorporar efectos de sonido para hacer el juego más interactivo.
    *   **Pasos:**
        1.  Integrar una biblioteca de animaciones de Angular o utilizar CSS para crear transiciones suaves.
        2.  Añadir efectos de sonido para eventos clave como "adivinar" o "ganar".
*   **Temas Personalizables:**
    *   **Plan:** Permitir a los usuarios elegir entre diferentes temas de color para personalizar la apariencia del juego.
    *   **Pasos:**
        1.  Definir varias paletas de colores en el archivo de estilos.
        2.  Añadir un selector de temas en la interfaz de usuario.
        3.  Aplicar dinámicamente las clases de estilo correspondientes al tema seleccionado.
