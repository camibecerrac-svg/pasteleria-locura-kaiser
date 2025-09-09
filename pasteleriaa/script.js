// -----------------------------
// Carrito de compras
// -----------------------------
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Agregar producto
function agregarCarrito(nombre, precio) {
  const producto = carrito.find(item => item.nombre === nombre);
  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }
  guardarCarrito();
  alert(`${nombre} fue agregado al carrito.`);
}

// Cargar productos en carrito.html
function cargarCarrito() {
  const tabla = document.querySelector("#tablaCarrito tbody");
  const totalCarrito = document.getElementById("totalCarrito");
  if (!tabla || !totalCarrito) return; // Evita error si no está en carrito.html

  tabla.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    let subtotal = item.precio * item.cantidad;
    total += subtotal;

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${item.nombre}</td>
      <td>$${item.precio.toLocaleString()}</td>
      <td>
        <input type="number" min="1" value="${item.cantidad}" onchange="cambiarCantidad(${index}, this.value)">
      </td>
      <td>$${subtotal.toLocaleString()}</td>
      <td><button onclick="eliminarProducto(${index})">Eliminar</button></td>
    `;
    tabla.appendChild(fila);
  });

  totalCarrito.textContent = `Total: $${total.toLocaleString()}`;
}

// Cambiar cantidad
function cambiarCantidad(index, nuevaCantidad) {
  carrito[index].cantidad = parseInt(nuevaCantidad);
  guardarCarrito();
  cargarCarrito();
}

// Eliminar producto
function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  cargarCarrito();
}

// Finalizar compra
function finalizarCompra() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }
  alert("¡Compra realizada con éxito! Gracias por preferir Pastelería Locura Kaiser.");
  carrito = [];
  guardarCarrito();
  cargarCarrito();
}

// -----------------------------
// Validación de formulario de registro
// -----------------------------
const registroForm = document.getElementById("registroForm");
if (registroForm) {
  registroForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const edad = parseInt(document.getElementById("edad").value);
    const codigo = document.getElementById("codigo").value.trim().toUpperCase();
    const mensaje = document.getElementById("mensajeRegistro");

    let beneficios = [];

    if (edad >= 50) {
      beneficios.push("50% de descuento en todos los productos.");
    }
    if (codigo === "FELICES50") {
      beneficios.push("10% de descuento de por vida.");
    }
    if (correo.endsWith("@duoc.cl")) {
      beneficios.push("Torta gratis en tu cumpleaños 🎂.");
    }

    if (beneficios.length === 0) {
      mensaje.textContent = `¡Bienvenido ${nombre}! Registro exitoso.`;
    } else {
      mensaje.textContent = `¡Bienvenido ${nombre}! Tus beneficios: ${beneficios.join(" | ")}`;
    }

    mensaje.style.color = "green";
    registroForm.reset();
  });
}

// -----------------------------
// Validación de formulario de contacto
// -----------------------------
const contactoForm = document.getElementById("contactoForm");
if (contactoForm) {
  contactoForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const salida = document.getElementById("mensajeContacto");

    if (nombre === "" || email === "" || mensaje === "") {
      salida.textContent = "Por favor completa todos los campos.";
      salida.style.color = "red";
    } else {
      salida.textContent = "¡Gracias por tu mensaje! Te contactaremos pronto.";
      salida.style.color = "green";
      contactoForm.reset();
    }
  });
}

// -----------------------------
// Cargar carrito automáticamente (solo en carrito.html)
// -----------------------------
document.addEventListener("DOMContentLoaded", cargarCarrito);

// -----------------------------
// Búsqueda en catálogo
// -----------------------------
function filtrarProductos() {
  const texto = document.getElementById("buscar").value.toLowerCase();
  const productos = document.querySelectorAll(".producto");
  
  productos.forEach(prod => {
    const nombre = prod.querySelector("h3").textContent.toLowerCase();
    prod.style.display = nombre.includes(texto) ? "inline-block" : "none";
  });
}
