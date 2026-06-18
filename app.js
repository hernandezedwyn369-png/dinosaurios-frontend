const API = "https://dinosaurios-backend-2026.onrender.com/dinosaurios";

const form = document.getElementById("formDino");
const contenedor = document.getElementById("contenedor");

const nombre = document.getElementById("nombre");
const periodo = document.getElementById("periodo");
const alimentacion = document.getElementById("alimentacion");
const altura = document.getElementById("altura");
const imagen = document.getElementById("imagen");

let editando = null;

async function cargar() {
    const res = await fetch(API);
    const datos = await res.json();

    contenedor.innerHTML = "";

    datos.forEach(dino => {
        contenedor.innerHTML += `
            <div class="bg-white rounded-lg shadow">
                <img src="${dino.imagen}" class="w-full h-48 object-cover rounded-t-lg">

                <div class="p-4">
                    <h2 class="text-xl font-bold">${dino.nombre}</h2>
                    <p>Periodo: ${dino.periodo}</p>
                    <p>Alimentación: ${dino.alimentacion}</p>
                    <p>Altura: ${dino.altura} m</p>

                    <button onclick="editar('${dino._id}')"
                        class="bg-yellow-500 text-white px-3 py-1 mt-2 rounded">
                        Editar
                    </button>

                    <button onclick="eliminar('${dino._id}')"
                        class="bg-red-600 text-white px-3 py-1 mt-2 rounded">
                        Eliminar
                    </button>
                </div>
            </div>
        `;
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nuevo = {
        nombre: nombre.value,
        periodo: periodo.value,
        alimentacion: alimentacion.value,
        altura: altura.value,
        imagen: imagen.value
    };

    if (editando) {
        await fetch(`${API}/${editando}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevo)
        });

        editando = null;
    } else {
        await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevo)
        });
    }

    form.reset();
    cargar();
});

async function eliminar(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    cargar();
}

async function editar(id) {
    const res = await fetch(API);
    const datos = await res.json();

    const dino = datos.find(d => d._id === id);

    nombre.value = dino.nombre;
    periodo.value = dino.periodo;
    alimentacion.value = dino.alimentacion;
    altura.value = dino.altura;
    imagen.value = dino.imagen;

    editando = id;
}

cargar();