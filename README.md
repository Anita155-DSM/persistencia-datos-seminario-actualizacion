# Sistema de Gestión de Alumnos

Una aplicación web diseñada para la carga, visualización y persistencia de datos de alumnos (nombre, edad y nota). El sistema está diseñado para manejar múltiples clientes de forma simultánea, manteniendo los datos de cada usuario aislados y persistentes durante la sesión.

## Características

* **Frontend Modular:** Interfaz construida con HTML, CSS y JavaScript (Vanilla), separando la lógica de la vista, la comunicación con la API y la gestión de identidad.
* **Persistencia de Sesión:** El cliente genera un ID único que se almacena en el `localStorage`, permitiendo cerrar el navegador y recuperar los datos al volver a abrirlo.
* **Ordenamiento Automático:** Los alumnos se listan ordenados automáticamente de mayor a menor nota. En caso de empate, se ordenan alfabéticamente por nombre.
* **Backend en Memoria:** Servidor construido con Node.js y Express que sirve la aplicación estática y expone una API REST para guardar y consultar los datos en la memoria del servidor, aislados por cada cliente.

## Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3, JavaScript (ES6+).
* **Backend:** Node.js, Express.

## Instalación y Uso

1.  **Clonar o descargar el proyecto.**
2.  **Abrir la terminal** en la carpeta raíz del proyecto.
3.  **Instalar las dependencias** necesarias ejecutando:
    ```bash
    npm install
    ```
4.  **Iniciar el servidor:**
    ```bash
    node server.js
    ```
    *(Si tienes instalado nodemon, puedes usar `npx nodemon server.js` para recargas automáticas durante el desarrollo, nosotros no lo usamos).*

5.  **Acceso Local:** Abre tu navegador y visita `http://localhost:4000`.

---

## Cómo acceder desde otro dispositivo (Celular u otra PC)

El servidor está configurado para escuchar en la IP `0.0.0.0`, lo que significa que acepta conexiones de cualquier dispositivo que esté conectado a tu misma red local (tu mismo WiFi). 

Para que otra persona ingrese a tu aplicación desde su teléfono u otra computadora, necesitas averiguar tu **Dirección IP local** y pasársela.

### Pasos para obtener tu IP local en Windows:

1.  Abre la terminal o símbolo del sistema. Puedes hacerlo presionando la tecla `Windows + R`, escribiendo `cmd` y presionando **Enter**.
2.  En la consola negra que se abre, escribe el siguiente comando y presiona **Enter**:
    ```bash
    ipconfig
    ```
3.  Busca en el texto que aparece la sección que corresponda a tu conexión activa (usualmente se llama "Adaptador de LAN inalámbrica Wi-Fi" si estás por WiFi, o "Adaptador de Ethernet" si estás por cable).
4.  Dentro de esa sección, busca la línea que dice **Dirección IPv4**. Verás un número parecido a este: `10.254.xxx.xx` (tus números serán diferentes).
5.  ¡Esa es tu IP! Ahora, ve al otro dispositivo (celular o PC), asegúrate de que esté conectado al **mismo WiFi**, abre el navegador y escribe esa IP seguida del puerto `:4000`.

**Ejemplo de URL para el otro dispositivo:**
`http://10.254.199.61:4000`

Cada dispositivo que ingrese mediante esta URL tendrá su propia "sesión" y verá únicamente los alumnos que cargue desde su pantalla.

---
**Autor:** Anahí Jacqueline Pérez