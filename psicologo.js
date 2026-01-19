// ===============================
// VERIFICAR SESIÓN PSICÓLOGO
// ===============================
window.onload = function () {
    const login = sessionStorage.getItem("login");
    const rol = sessionStorage.getItem("rol");

    if (!login || rol !== "psicologo") {
        alert("Debes iniciar sesión como psicólogo");
        window.location.href = "login.html";
        return;
    }

    renderizar();
};

// ===============================
// DATOS DEL PSICÓLOGO
// ===============================
let pacientes = [
    { id: 1, nombre: 'Carlos', apellido: 'López', cedula: '1122334455', telefono: '0998765432' },
    { id: 2, nombre: 'Ahylyn', apellido: 'Martínez', cedula: '5544332211', telefono: '0976543210' }
];

let citas = [
    { id: 1, paciente: 'Carlos López', fecha: '2026-01-20', hora: '10:00', estado: 'Pendiente' },
    { id: 2, paciente: 'Ahylyn Martínez', fecha: '2026-01-21', hora: '14:00', estado: 'Confirmada' }
];

let historias = [
    { id: 1, paciente: 'Carlos López', diagnostico: 'Ansiedad', observaciones: 'Seguimiento mensual recomendado' },
    { id: 2, paciente: 'Ahylyn Martínez', diagnostico: 'Estrés académico', observaciones: 'Terapia cognitivo-conductual' }
];

let seccionActual = 'dashboard';
let itemEditando = null;

// ===============================
// CAMBIAR SECCIÓN
// ===============================
function cambiarSeccion(seccion) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    
    const seccionElement = document.getElementById(seccion);
    if (seccionElement) {
        seccionElement.classList.add('active');
    }
    
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        if (item.textContent.toLowerCase().includes(seccion.replace('_', ' '))) {
            item.classList.add('active');
        }
    });
    
    seccionActual = seccion;
    
    if (seccion !== 'dashboard') {
        renderizar();
    }
}

// ===============================
// RENDERIZAR GENERAL
// ===============================
function renderizar() {
    switch(seccionActual) {
        case 'pacientes':
            renderizarPacientes();
            break;
        case 'citas':
            renderizarCitas();
            break;
        case 'historias':
            renderizarHistorias();
            break;
    }
}

// ===============================
// RENDERIZAR PACIENTES
// ===============================
function renderizarPacientes() {
    const tbody = document.getElementById('tablaPacientes');
    tbody.innerHTML = '';

    if (pacientes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="no-results">No hay pacientes registrados</td></tr>';
        return;
    }

    pacientes.forEach((p, i) => {
        tbody.innerHTML += `
        <tr>
            <td>${p.nombre}</td>
            <td>${p.apellido}</td>
            <td>${p.cedula}</td>
            <td>${p.telefono}</td>
            <td>
                <button class="btn-editar" onclick="editar(${i})">Editar</button>
                <button class="btn-eliminar" onclick="eliminar(${i})">Eliminar</button>
            </td>
        </tr>`;
    });
}

// ===============================
// RENDERIZAR CITAS
// ===============================
function renderizarCitas() {
    const tbody = document.getElementById('tablaCitas');
    tbody.innerHTML = '';

    if (citas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="no-results">No hay citas registradas</td></tr>';
        return;
    }

    citas.forEach((c, i) => {
        tbody.innerHTML += `
        <tr>
            <td>${c.paciente}</td>
            <td>${c.fecha}</td>
            <td>${c.hora}</td>
            <td>${c.estado}</td>
            <td>
                <button class="btn-editar" onclick="editar(${i})">Editar</button>
                <button class="btn-eliminar" onclick="eliminar(${i})">Eliminar</button>
            </td>
        </tr>`;
    });
}

// ===============================
// RENDERIZAR HISTORIAS CLÍNICAS
// ===============================
function renderizarHistorias() {
    const tbody = document.getElementById('tablaHistorias');
    tbody.innerHTML = '';

    if (historias.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="no-results">No hay historias clínicas registradas</td></tr>';
        return;
    }

    historias.forEach((h, i) => {
        tbody.innerHTML += `
        <tr>
            <td>${h.paciente}</td>
            <td>${h.diagnostico}</td>
            <td>${h.observaciones}</td>
            <td>
                <button class="btn-editar" onclick="editar(${i})">Editar</button>
                <button class="btn-eliminar" onclick="eliminar(${i})">Eliminar</button>
            </td>
        </tr>`;
    });
}

// ===============================
// ABRIR MODAL
// ===============================
function abrirModal(seccion = null) {
    if (seccion) seccionActual = seccion;
    
    const modal = document.getElementById('modal');
    const titulo = document.getElementById('modalTitulo');
    const formulario = document.getElementById('formulario');
    
    itemEditando = null;
    formulario.innerHTML = '';

    switch(seccionActual) {
        case 'pacientes':
            titulo.textContent = 'Nuevo Paciente';
            formulario.innerHTML = `
                <div class="form-group">
                    <label>Nombre *</label>
                    <input type="text" id="nombre" required>
                    <span class="error-message">Este campo es requerido</span>
                </div>
                <div class="form-group">
                    <label>Apellido *</label>
                    <input type="text" id="apellido" required>
                    <span class="error-message">Este campo es requerido</span>
                </div>
                <div class="form-group">
                    <label>Cédula *</label>
                    <input type="text" id="cedula" required maxlength="10">
                    <span class="error-message">Debe tener 10 dígitos</span>
                </div>
                <div class="form-group">
                    <label>Teléfono *</label>
                    <input type="text" id="telefono" required maxlength="10">
                    <span class="error-message">Debe tener 10 dígitos</span>
                </div>
            `;
            break;

        case 'citas':
            titulo.textContent = 'Nueva Cita';
            formulario.innerHTML = `
                <div class="form-group">
                    <label>Paciente *</label>
                    <select id="paciente" required>
                        <option value="">Seleccione...</option>
                        ${pacientes.map(p => `<option value="${p.nombre} ${p.apellido}">${p.nombre} ${p.apellido}</option>`).join('')}
                    </select>
                    <span class="error-message">Seleccione un paciente</span>
                </div>
                <div class="form-group">
                    <label>Fecha *</label>
                    <input type="date" id="fecha" required>
                    <span class="error-message">Este campo es requerido</span>
                </div>
                <div class="form-group">
                    <label>Hora *</label>
                    <input type="time" id="hora" required>
                    <span class="error-message">Este campo es requerido</span>
                </div>
                <div class="form-group">
                    <label>Estado *</label>
                    <select id="estado" required>
                        <option value="">Seleccione...</option>
                        <option value="Pendiente">Pendiente</option>
                        <option value="Confirmada">Confirmada</option>
                        <option value="Cancelada">Cancelada</option>
                        <option value="Completada">Completada</option>
                    </select>
                    <span class="error-message">Seleccione un estado</span>
                </div>
            `;
            break;

        case 'historias':
            titulo.textContent = 'Nueva Historia Clínica';
            formulario.innerHTML = `
                <div class="form-group">
                    <label>Paciente *</label>
                    <select id="paciente" required>
                        <option value="">Seleccione...</option>
                        ${pacientes.map(p => `<option value="${p.nombre} ${p.apellido}">${p.nombre} ${p.apellido}</option>`).join('')}
                    </select>
                    <span class="error-message">Seleccione un paciente</span>
                </div>
                <div class="form-group">
                    <label>Diagnóstico *</label>
                    <input type="text" id="diagnostico" required>
                    <span class="error-message">Este campo es requerido</span>
                </div>
                <div class="form-group">
                    <label>Observaciones *</label>
                    <textarea id="observaciones" required></textarea>
                    <span class="error-message">Este campo es requerido</span>
                </div>
            `;
            break;
    }

    modal.style.display = 'flex';
}

// ===============================
// EDITAR
// ===============================
function editar(index) {
    abrirModal();
    itemEditando = index;
    
    const titulo = document.getElementById('modalTitulo');
    let datos;

    switch(seccionActual) {
        case 'pacientes':
            titulo.textContent = 'Editar Paciente';
            datos = pacientes[index];
            document.getElementById('nombre').value = datos.nombre;
            document.getElementById('apellido').value = datos.apellido;
            document.getElementById('cedula').value = datos.cedula;
            document.getElementById('telefono').value = datos.telefono;
            break;

        case 'citas':
            titulo.textContent = 'Editar Cita';
            datos = citas[index];
            document.getElementById('paciente').value = datos.paciente;
            document.getElementById('fecha').value = datos.fecha;
            document.getElementById('hora').value = datos.hora;
            document.getElementById('estado').value = datos.estado;
            break;

        case 'historias':
            titulo.textContent = 'Editar Historia Clínica';
            datos = historias[index];
            document.getElementById('paciente').value = datos.paciente;
            document.getElementById('diagnostico').value = datos.diagnostico;
            document.getElementById('observaciones').value = datos.observaciones;
            break;
    }
}

// ===============================
// VALIDAR FORMULARIO
// ===============================
function validarFormulario() {
    const formulario = document.getElementById('formulario');
    const inputs = formulario.querySelectorAll('input, select, textarea');
    let valido = true;

    inputs.forEach(input => {
        const formGroup = input.closest('.form-group');
        formGroup.classList.remove('error');

        if (input.hasAttribute('required') && !input.value.trim()) {
            formGroup.classList.add('error');
            valido = false;
        }

        if (input.id === 'cedula' || input.id === 'telefono') {
            if (input.value.length !== 10 || !/^\d+$/.test(input.value)) {
                formGroup.classList.add('error');
                valido = false;
            }
        }
    });

    return valido;
}

// ===============================
// GUARDAR REGISTROS
// ===============================
function guardar() {
    if (!validarFormulario()) {
        alert('Por favor complete todos los campos correctamente');
        return;
    }

    const datos = {};
    document.querySelectorAll('#formulario input, #formulario select, #formulario textarea').forEach(input => {
        datos[input.id] = input.value;
    });

    switch(seccionActual) {
        case 'pacientes':
            if (itemEditando !== null) {
                pacientes[itemEditando] = { ...pacientes[itemEditando], ...datos };
            } else {
                datos.id = Date.now();
                pacientes.push(datos);
            }
            break;

        case 'citas':
            if (itemEditando !== null) {
                citas[itemEditando] = { ...citas[itemEditando], ...datos };
            } else {
                datos.id = Date.now();
                citas.push(datos);
            }
            break;

        case 'historias':
            if (itemEditando !== null) {
                historias[itemEditando] = { ...historias[itemEditando], ...datos };
            } else {
                datos.id = Date.now();
                historias.push(datos);
            }
            break;
    }

    cerrarModal();
    renderizar();
}

// ===============================
// ELIMINAR
// ===============================
function eliminar(index) {
    if (!confirm("¿Está seguro de eliminar este registro?")) return;

    switch(seccionActual) {
        case 'pacientes':
            pacientes.splice(index, 1);
            break;
        case 'citas':
            citas.splice(index, 1);
            break;
        case 'historias':
            historias.splice(index, 1);
            break;
    }

    renderizar();
}

// ===============================
// CERRAR MODAL
// ===============================
function cerrarModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
    itemEditando = null;
}

// ===============================
// CERRAR SESIÓN
// ===============================
function cerrarSesion() {
    if (confirm('¿Está seguro de que desea cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = "login.html";
    }
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        cerrarModal();
    }
}