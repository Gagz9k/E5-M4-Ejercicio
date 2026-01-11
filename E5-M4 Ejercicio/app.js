// ===============================
// Selección de elementos del DOM
// ===============================
const btnCargarXHR = document.querySelector("#cargar-xhr");
const btnCargarFetch = document.querySelector("#cargar-fetch");
const resultado = document.querySelector("#resultado");

const URL_USUARIOS = "https://jsonplaceholder.typicode.com/users";

// ===============================
// Utilidades de UI
// ===============================
const mostrarCargando = (metodo) => {
  resultado.innerHTML = `
    <p><strong>${metodo}:</strong> Cargando usuarios...</p>
  `;
};

const mostrarError = (mensaje) => {
  resultado.innerHTML = `
    <p style="color: #b00020;"><strong>Error:</strong> ${mensaje}</p>
  `;
};

// ===============================
// Render común: XHR y Fetch
// ===============================
const renderizarUsuarios = (usuarios) => {
  // Limpia lo anterior
  resultado.innerHTML = "";

  // Validación básica
  if (!Array.isArray(usuarios) || usuarios.length === 0) {
    resultado.innerHTML = "<p>No se encontraron usuarios.</p>";
    return;
  }

  const lista = document.createElement("ul");

  usuarios.forEach((usuario) => {
    const item = document.createElement("li");

    const nombre = document.createElement("h4");
    nombre.textContent = usuario.name;

    const email = document.createElement("p");
    email.textContent = usuario.email;

    item.appendChild(nombre);
    item.appendChild(email);
    lista.appendChild(item);
  });

  resultado.appendChild(lista);
};

// ===============================
// Parte 1: XMLHttpRequest (XHR)
// ===============================
const cargarUsuariosXHR = () => {
  mostrarCargando("XHR");

  const xhr = new XMLHttpRequest();
  xhr.open("GET", URL_USUARIOS, true);

  xhr.onload = function () {
    // Éxito
    if (this.status === 200) {
      try {
        const usuarios = JSON.parse(this.responseText);
        renderizarUsuarios(usuarios);
      } catch (e) {
        console.error(e);
        mostrarError("No se pudo parsear la respuesta JSON.");
      }
      return;
    }

    // Errores HTTP (404, 500, etc.)
    mostrarError(`Respuesta HTTP inválida. Status: ${this.status}`);
  };

  xhr.onerror = function () {
    mostrarError("Error de red al intentar conectar con la API (XHR).");
  };

  xhr.send();
};

btnCargarXHR.addEventListener("click", cargarUsuariosXHR);

// ===============================
// Parte 2: Fetch API
// ===============================
const cargarUsuariosFetch = () => {
  mostrarCargando("Fetch");

  fetch(URL_USUARIOS)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Respuesta HTTP inválida. Status: ${response.status}`);
      }
      return response.json();
    })
    .then((usuarios) => {
      renderizarUsuarios(usuarios);
    })
    .catch((error) => {
      console.error(error);
      mostrarError("Error de red o parsing al intentar conectar con la API (Fetch).");
    });
};

btnCargarFetch.addEventListener("click", cargarUsuariosFetch);
