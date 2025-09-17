//datos de los anillos

const productos = [
    {
        id: 1,
        nombre: "Amatista",
        descripcion: "Anillo mágico de oro con piedra Amatista",
        categoria: "Baño de oro",
        imagen: "./anillos-oro/amatista.jpg"
    },
    {
        id: 2,
        nombre: "Anillo de Citrino",
        descripcion: "Mágico anillo de oro con piedra Citrino",
        categoria: "Baño de oro",
        imagen: "./anillos-oro/citrino-dos-cabezas.jpg"
    },
    {
        id: 3,
        nombre: "Cuarzo Blanco",
        descripcion: "Anillo mágico de oro con piedra Cuarzo Blanco",
        categoria: "Baño de oro",
        imagen: "./anillos-oro/cuarzo-blanco.jpg"
    },
    {
        id: 4,
        nombre: "Citrino un solo",
        descripcion: "Anillo mágico de oro con piedra Citrino un solo",
        categoria: "Baño de oro",
        imagen: "./anillos-oro/citrino.jpg"
    },
    {
        id: 5,
        nombre: "Caurzo Verde",
        descripcion: " Anillo mágico de oro con piedra Cuarzo Verde",
        categoria: "Baño de oro",
        imagen: "./anillos-oro/cuarzoverde.jpg"
    },
    {
        id: 6,
        nombre: "Anillo Selenita",
        descripcion: "Anillo mágico de oro con piedra Selenita",
        categoria: "Baño de oro",
        imagen: "./anillos-oro/selenita.jpg"
    },
    {
        id: 7,
        nombre: "Anillo Turmalina Negra",
        descripcion: "  Anillo mágico de oro con piedra Turmalina Negra",
        categoria: "Baño de oro",
        imagen: "./anillos-oro/turmalina.jpg"
    },
    {
        id: 8,
        nombre: "Collar Aguamarina",
        descripcion: "Collar mágico bañadoen oro con piedra Aguamarina",
        categoria: "Amuletos",
        imagen: "./amuletos/aguamarina.jpg"
    },
    {
        id: 9,
        nombre: "Collar Amatista",
        descripcion: "Collar mágico bañado en oro con piedra Amatista",
        categoria: "Amuletos",
        imagen: "./amuletos/amatista.jpg"
    },
    {
        id: 10,
        nombre: "Collar Cuarzo blanco",
        descripcion: "Collar mágico bañado en oro con piedra Cuarzo Blanco",
        categoria: "Amuletos",
        imagen: "./amuletos/cuarzo-blanco.jpg"
    },
    {
        id: 11,
        nombre: "Collar ojo de tigre",
        descripcion: "Collar mágico bañado en oro con piedra Ojo de Tigre",
        categoria: "Amuletos",
        imagen: "./amuletos/ojo-de-tigre.jpg"
    },
    {
        id: 12,
        nombre: "Anillo Cuarzo Amatista",
        descripcion: "  Anillo mágico de plata con piedra Cuarzo Amatista",
        categoria: "Plata",
        imagen: "./plat/amap.jpg"
    },
    {
        id: 13,
        nombre: "Anilo de pirita",
        descripcion: "Anillo mágico de plata con piedra Pirita",
        categoria: "Plata",
        imagen: "./plat/f1.jpg"
    },
    {
        id: 14,
        nombre: "Anillo Larimar",
        descripcion: "  Anillo mágico de plata con piedra Larimar",
        categoria: "Plata",
        imagen: "./plat/larimar.jpg"
    },
    {
        id: 15,
        nombre: "Anillo Ojo de tigre",
        descripcion: "Anillo mágico de plata con piedra Ojo de Tigre",
        categoria: "Plata",
        imagen: "./plat/ojop.jpg"
    },
    {
        id: 16,
        nombre: "Anillo Cuarzo verde",
        descripcion: "  Anillo mágico de plata con piedra Cuarzo Verde",
        categoria: "Plata",
        imagen: "./plat/P1.jpg"
    },
    {
        id: 17,
        nombre: "Anillo Cuarzo rosa",
        descripcion: "  Anillo mágico de plata con piedra Cuarzo Rosa",
        categoria: "Plata",
        imagen: "./plat/rozap.jpg"
    },
];

document.addEventListener('DOMContentLoaded', function() {
    inicializarApp();
});

function inicializarApp() {
    mostrarProductos(productos);
    configurarFiltros();
    configurarMenuHamburguesa();
    configurarFormularioContacto();
}

function mostrarProductos(listaProductos) {
    const productosGrid = document.getElementById('productos-grid');
    
    // Limpiar el grid antes de agregar nuevos elementos
    productosGrid.innerHTML = '';
    
    if (listaProductos.length === 0) {
        productosGrid.innerHTML = '<p class="no-resultados">No se encontro magia en esta categoría.</p>';
        return;
    }
    
    listaProductos.forEach(producto => {
        const productoCard = document.createElement('div');
        productoCard.classList.add('producto-card');
        
        productoCard.innerHTML = `
            <div class="producto-imagen">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>
            <div class="producto-contenido">
                <h3 class="producto-titulo">${producto.nombre}</h3>
                <p class="producto-descripcion">${producto.descripcion}</p>
                <span class="producto-categoria">${producto.categoria}</span>
            </div>
        `;
        
        productosGrid.appendChild(productoCard);
    });
}


function configurarFiltros() {
    const botonesCategorias = document.querySelectorAll('.categoria-btn');
    
    botonesCategorias.forEach(boton => {
        boton.addEventListener('click', function() {
            // Remover la clase active de todos los botones
            botonesCategorias.forEach(btn => btn.classList.remove('active'));
            
            // Agregar la clase active al botón clickeado
            this.classList.add('active');
            
            // Obtener la categoría seleccionada
            const categoria = this.getAttribute('data-categoria');
            
            // Filtrar los productos según la categoría seleccionada
            let productosFiltrados;
            
            if (categoria === 'todos') {
                productosFiltrados = productos;
            } else {
                productosFiltrados = productos.filter(producto => producto.categoria === categoria);
            }
            
            // Mostrar los productos filtrados
            mostrarProductos(productosFiltrados);
        });
    });
}

function configurarMenuHamburguesa() {
  const hamburguesa = document.querySelector('.nav-hamburguesa');
  const menuNav = document.querySelector('.nav-menu');

  hamburguesa.addEventListener('click', () => {
    menuNav.classList.toggle('active');
    hamburguesa.classList.toggle('active'); // opcional para animar barras
  });

  // Cerrar el menú al hacer clic en un enlace
  const enlacesNav = document.querySelectorAll('.nav-link');
  enlacesNav.forEach(enlace => {
    enlace.addEventListener('click', () => {
      menuNav.classList.remove('active');
      hamburguesa.classList.remove('active');
    });
  });
}

function configurarFormularioContacto() {
    document.getElementById('contacto').addEventListener('submit', function(event) {
    // Evitar que el formulario se envíe realmente
    event.preventDefault();

    // Recopilar datos del formulario
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;

    // Crear un objeto con los datos del formulario
    const formData = {
        nombre: nombre,
        email: email
    };

    // Mostrar los datos recopilados en la consola (como si se hubieran enviado)
    console.log("Formulario enviado (simulado):", formData);
    alert("¡Formulario enviado con éxito!."); 

});
}


