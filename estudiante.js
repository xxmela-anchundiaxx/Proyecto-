// ===============================
// VERIFICAR SESIÓN ESTUDIANTE
// ===============================
window.onload = function () {
    const login = sessionStorage.getItem("login");
    const rol = sessionStorage.getItem("rol");

    if (!login || rol !== "estudiante") {
        alert("Debes iniciar sesión como estudiante");
        window.location.href = "login.html";
        return;
    }

    cargarEspecialidades();
    renderizar();
};

// ===============================
// DATOS SIMULADOS
// ===============================
let especialidades = [
    { id: 1, nombre: 'Psicología Clínica' },
    { id: 2, nombre: 'Psicología Mental' },
    { id: 3, nombre: 'Psicología Social' }
];

let medicos = [
    { id: 1, nombre: 'Karen Pérez', especialidad: 'Psicología Clínica' },
    { id: 2, nombre: 'Mateo García', especialidad: 'Psicología Mental' },
    { id: 3, nombre: 'Ana Martínez', especialidad: 'Psicología Social' }
];

let citasProximas = [
    { 
        descripcion: 'Tengo dolor de estómago', 
        especialidad: 'Psicología Clínica', 
        medico: 'Dra. Karen Pérez', 
        fecha: '2021-08-19', 
        hora: '8:00 AM', 
        tipo: 'Consulta' 
    },
    { 
        descripcion: 'Gripe fuerte con síntomas del OMICRON', 
        especialidad: 'Psicología Mental', 
        medico: 'Dr. Mateo García', 
        fecha: '2022-03-17', 
        hora: '8:00 AM', 
        tipo: 'Consulta' 
    }
];

let citasConfirmar = [
    { 
        descripcion: 'Síntomas del COVID 19 en fase II', 
        especialidad: 'Psicología Mental', 
        medico: 'Dra. mayumi huamani', 
        fecha: '2022-03-17', 
        hora: '4:00 PM', 
        tipo: 'Examen' 
    },
    { 
        descripcion: 'Síntomas del COVID 19 en fase II', 
        especialidad: 'Psicología Mental', 
        medico: 'Dra. mayumi huamani', 
        fecha: '2022-03-17', 
        hora: '3:00 PM', 
        tipo: 'Examen' 
    }
];

let citasHistorial = [
    { especialidad: 'Psicología Clínica', fecha: '2021-08-12', hora: '9:00 AM', estado: 'Cancelada' },
    { especialidad: 'Psicología Clínica', fecha: '2021-08-12', hora: '4:00 PM', estado: 'Cancelada' },
    { especialidad: 'Psicología Mental', fecha: '2021-06-02', hora: '8:07 AM', estado: 'Atendida' },
    { especialidad: 'Psicología Mental', fecha: '2020-11-20', hora: '4:36 AM', estado: 'Atendida' }
];

let seccionActual = 'dashboard';
let tabActual = 'proximas';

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
        const texto = item.textContent.toLowerCase().trim();
        if ((seccion === 'dashboard' && texto.includes('dashboard')) ||
            (seccion === 'reservar' && texto.includes('reservar')) ||
            (seccion === 'mis-citas' && texto.includes('mis citas'))) {
            item.classList.add('active');
        }
    });
    
    seccionActual = seccion;
    
    if (seccion === 'mis-citas') {
        renderizar();
    }
}

// ===============================
// CAMBIAR TAB - CORREGIDO
// ===============================
function cambiarTab(tab) {
    // Remover clase active de todos los tabs
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    
    // Activar el tab clickeado - usando el botón correcto
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tabElement => {
        if (tabElement.getAttribute('onclick') && tabElement.getAttribute('onclick').includes(tab)) {
            tabElement.classList.add('active');
        }
    });
    
    // Activar el contenido correspondiente
    const tabContent = document.getElementById('tab-' + tab);
    if (tabContent) {
        tabContent.classList.add('active');
    }
    
    tabActual = tab;
    renderizar();
}

// ===============================
// CARGAR ESPECIALIDADES
// ===============================
function cargarEspecialidades() {
    const select = document.getElementById('especialidad');
    if (!select) return;
    
    select.innerHTML = '<option value="">Seleccionar especialidad</option>';
    
    especialidades.forEach(esp => {
        select.innerHTML += `<option value="${esp.nombre}">${esp.nombre}</option>`;
    });
}

// ===============================
// CARGAR MÉDICOS
// ===============================
function cargarMedicos() {
    const especialidadSeleccionada = document.getElementById('especialidad').value;
    const selectMedico = document.getElementById('medico');
    
    if (!especialidadSeleccionada) {
        selectMedico.disabled = true;
        selectMedico.innerHTML = '<option value="">Seleccione primero una especialidad</option>';
        return;
    }
    
    selectMedico.disabled = false;
    selectMedico.innerHTML = '<option value="">Seleccione un médico</option>';
    
    const medicosFiltrados = medicos.filter(m => m.especialidad === especialidadSeleccionada);
    medicosFiltrados.forEach(med => {
        selectMedico.innerHTML += `<option value="${med.nombre}">${med.nombre}</option>`;
    });
}

// ===============================
// CARGAR HORARIOS
// ===============================
function cargarHorarios() {
    const medico = document.getElementById('medico').value;
    const fecha = document.getElementById('fecha').value;
    const container = document.getElementById('horariosContainer');
    
    if (!medico || !fecha) {
        container.className = 'info-box';
        container.innerHTML = 'Seleccione un médico y una fecha, para ver sus horas disponibles.';
        return;
    }
    
    // Horarios disponibles simulados
    const horarios = [
        '7:00 AM - 7:30 AM',
        '7:30 AM - 8:00 AM',
        '3:00 PM - 3:30 PM',
        '3:30 PM - 4:00 PM',
        '4:30 PM - 5:00 PM',
        '5:00 PM - 5:30 PM',
        '5:30 PM - 6:00 PM'
    ];
    
    container.className = 'horarios-grid';
    container.innerHTML = '';
    
    horarios.forEach((horario, index) => {
        container.innerHTML += `
            <label class="radio-option">
                <input type="radio" name="horario" value="${horario}" ${index === 2 ? 'checked' : ''}>
                <span>${horario}</span>
            </label>
        `;
    });
}

// ===============================
// GUARDAR CITA
// ===============================
function guardarCita() {
    if (!validarFormulario()) {
        alert('Por favor complete todos los campos correctamente');
        return;
    }
    
    const descripcion = document.getElementById('descripcion').value;
    const especialidad = document.getElementById('especialidad').value;
    const medico = document.getElementById('medico').value;
    const fecha = document.getElementById('fecha').value;
    const horario = document.querySelector('input[name="horario"]:checked');
    const tipo = document.querySelector('input[name="tipo"]:checked');
    
    if (!horario) {
        alert('Por favor seleccione un horario');
        return;
    }
    
    if (!tipo) {
        alert('Por favor seleccione un tipo de consulta');
        return;
    }
    
    const nuevaCita = {
        descripcion,
        especialidad,
        medico: 'Dr. ' + medico,
        fecha,
        hora: horario.value.split(' - ')[0],
        tipo: tipo.value
    };
    
    citasConfirmar.push(nuevaCita);
    
    alert('Cita registrada exitosamente');
    limpiarFormulario();
    cambiarSeccion('mis-citas');
    cambiarTab('confirmar');
}

// ===============================
// VALIDAR FORMULARIO
// ===============================
function validarFormulario() {
    const descripcion = document.getElementById('descripcion');
    const especialidad = document.getElementById('especialidad');
    const medico = document.getElementById('medico');
    const fecha = document.getElementById('fecha');
    
    let valido = true;
    
    [descripcion, especialidad, medico, fecha].forEach(input => {
        const formGroup = input.closest('.form-group');
        formGroup.classList.remove('error');
        
        if (!input.value.trim()) {
            formGroup.classList.add('error');
            valido = false;
        }
    });
    
    return valido;
}

// ===============================
// LIMPIAR FORMULARIO
// ===============================
function limpiarFormulario() {
    const formCita = document.getElementById('formCita');
    if (formCita) {
        formCita.reset();
    }
    
    const selectMedico = document.getElementById('medico');
    if (selectMedico) {
        selectMedico.disabled = true;
    }
    
    const horariosContainer = document.getElementById('horariosContainer');
    if (horariosContainer) {
        horariosContainer.className = 'info-box';
        horariosContainer.innerHTML = 'Seleccione un médico y una fecha, para ver sus horas disponibles.';
    }
    
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
}

// ===============================
// RENDERIZAR TABLAS
// ===============================
function renderizar() {
    switch(tabActual) {
        case 'proximas':
            renderizarProximas();
            break;
        case 'confirmar':
            renderizarConfirmar();
            break;
        case 'historial':
            renderizarHistorial();
            break;
    }
}

function renderizarProximas() {
    const tbody = document.getElementById('tablaProximas');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (citasProximas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="no-results">No hay citas próximas</td></tr>';
        return;
    }
    
    citasProximas.forEach((cita, i) => {
        tbody.innerHTML += `
        <tr>
            <td>${cita.descripcion}</td>
            <td>${cita.especialidad}</td>
            <td>${cita.medico}</td>
            <td>${cita.fecha}</td>
            <td>${cita.hora}</td>
            <td>${cita.tipo}</td>
            <td>
                <button class="btn-cancelar-cita" onclick="cancelarCita('proximas', ${i})">Cancelar</button>
            </td>
        </tr>`;
    });
}

function renderizarConfirmar() {
    const tbody = document.getElementById('tablaConfirmar');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (citasConfirmar.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="no-results">No hay citas por confirmar</td></tr>';
        return;
    }
    
    citasConfirmar.forEach((cita, i) => {
        tbody.innerHTML += `
        <tr>
            <td>${cita.descripcion}</td>
            <td>${cita.especialidad}</td>
            <td>${cita.medico}</td>
            <td>${cita.fecha}</td>
            <td>${cita.hora}</td>
            <td>${cita.tipo}</td>
            <td>
                <button class="btn-confirmar" onclick="confirmarCita(${i})">Confirmar</button>
                <button class="btn-cancelar-cita" onclick="cancelarCita('confirmar', ${i})">Cancelar</button>
            </td>
        </tr>`;
    });
}

function renderizarHistorial() {
    const tbody = document.getElementById('tablaHistorial');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (citasHistorial.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="no-results">No hay historial de citas</td></tr>';
        return;
    }
    
    citasHistorial.forEach((cita, i) => {
        tbody.innerHTML += `
        <tr>
            <td>${cita.especialidad}</td>
            <td>${cita.fecha}</td>
            <td>${cita.hora}</td>
            <td>${cita.estado}</td>
        </tr>`;
    });
}

// ===============================
// ACCIONES DE CITAS
// ===============================
function cancelarCita(tipo, index) {
    if (!confirm('¿Está seguro de cancelar esta cita?')) return;
    
    if (tipo === 'proximas') {
        const cita = citasProximas[index];
        citasHistorial.unshift({
            especialidad: cita.especialidad,
            fecha: cita.fecha,
            hora: cita.hora,
            estado: 'Cancelada'
        });
        citasProximas.splice(index, 1);
    } else {
        const cita = citasConfirmar[index];
        citasHistorial.unshift({
            especialidad: cita.especialidad,
            fecha: cita.fecha,
            hora: cita.hora,
            estado: 'Cancelada'
        });
        citasConfirmar.splice(index, 1);
    }
    
    renderizar();
    alert('Cita cancelada');
}

function confirmarCita(index) {
    const cita = citasConfirmar[index];
    citasProximas.push(cita);
    citasConfirmar.splice(index, 1);
    
    renderizar();
    alert('Cita confirmada exitosamente');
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