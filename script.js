document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCita');
    const contenedorCitas = document.getElementById('listaCitasContenedor');
    let editandoIndice = null;

    // Configuración de fechas mínimas y máximas
    const ahora = new Date();
    const hoyISO = ahora.toISOString().split('T')[0];
    const ahoraISO = ahora.toISOString().slice(0, 16);
    document.getElementById('fecha').min = ahoraISO;
    document.getElementById('nacimiento').max = hoyISO;

    // Poner citas en tabla
function mostrarCitas() {
    const citas = JSON.parse(localStorage.getItem('citasDentista')) || [];
    const contenedorCitas = document.getElementById('listaCitasContenedor');
    
    if (citas.length === 0) {
        contenedorCitas.innerHTML = `<h3>Próximas Citas</h3><p class="mensaje-vacio">Dato vacío</p>`;
        return;
    }

    let html = `<h3>Próximas Citas</h3>`;
    citas.forEach((cita, index) => {
        html += `
            <div class="cita-card">
                <div>
                    <p><strong>ID:</strong> #${index + 1}</p>
                    <p><strong>Paciente:</strong> ${cita.paciente} ${cita.apellidos}</p>
                    <p><strong>Fecha:</strong> ${cita.fechaCita.replace('T', ' ')}</p>
                    <p><strong>Teléfono:</strong> ${cita.telefono}</p>
                    <p><strong>Observación:</strong> ${cita.observaciones || 'Sin observaciones'}</p>
                </div>
                <div class="acciones">
                    <button onclick="prepararEdicion(${index})" style="cursor:pointer; background: lightgray; border: 1px solid black; padding: 5px;">Editar</button>
                    <button onclick="eliminarCita(${index})" style="cursor:pointer; background: #ffcccc; border: 1px solid black; padding: 5px;">Borrar</button>
                </div>
            </div>
        `;
    });
    contenedorCitas.innerHTML = html;
}

    // datos editar
    window.prepararEdicion = function(index) {
        const citas = JSON.parse(localStorage.getItem('citasDentista'));
        const cita = citas[index];

        document.getElementById('nombre').value = cita.paciente;
        document.getElementById('apellidos').value = cita.apellidos;
        document.getElementById('dni').value = cita.dni;
        document.getElementById('telefono').value = cita.telefono;
        document.getElementById('fecha').value = cita.fechaCita;
        document.getElementById('nacimiento').value = cita.nacimiento;
        document.getElementById('observaciones').value = cita.observaciones;

        editandoIndice = index;
        form.querySelector('button[type="submit"]').textContent = "Actualizar Cita";
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // guardar o actualizar datos
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const datosCita = {
            paciente: document.getElementById('nombre').value,
            apellidos: document.getElementById('apellidos').value,
            dni: document.getElementById('dni').value.toUpperCase(),
            telefono: document.getElementById('telefono').value,
            fechaCita: document.getElementById('fecha').value,
            nacimiento: document.getElementById('nacimiento').value,
            observaciones: document.getElementById('observaciones').value
        };

        let citas = JSON.parse(localStorage.getItem('citasDentista')) || [];

        if (editandoIndice !== null) {
            citas[editandoIndice] = datosCita;
            editandoIndice = null;
            form.querySelector('button[type="submit"]').textContent = "Solicitar Cita";
        } else {
            citas.push(datosCita);
        }

        localStorage.setItem('citasDentista', JSON.stringify(citas));
        form.reset();
        mostrarCitas();
        alert("¡Cita guardada correctamente!");
    });

    // eliminar cita
    window.eliminarCita = function(index) {
        if(confirm("¿Eliminar esta cita?")) {
            let citas = JSON.parse(localStorage.getItem('citasDentista')) || [];
            citas.splice(index, 1);
            localStorage.setItem('citasDentista', JSON.stringify(citas));
            mostrarCitas();
        }
    };

    mostrarCitas();
});