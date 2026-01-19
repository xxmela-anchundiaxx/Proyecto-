// Verificar sesión
window.onload = function() {
    const login = sessionStorage.getItem("login");
    const rol = sessionStorage.getItem("rol");
    
    if (!login || rol !== "admin") {
        alert("Debes iniciar sesión como administrador");
        window.location.href = "login.html";
        return;
    }
    
    cargarDatos();
    renderizar();
}

// Variables globales
let especialidades = [];
let medicos = [];
let pacientes = [];
let citas = [];
let seccionActual = 'dashboard';
let itemEditando = null;

// Cargar datos desde API
function cargarDatos() {
    especialidades = API.obtenerEspecialidades();
    medicos = API.obtenerMedicos();
    pacientes = API.obtenerPacientes();
    citas = API.obtenerCitas();
}

// Cambiar sección - CORREGIDO
function cambiarSeccion(seccion) {
    // Remover clase active de todas las secciones
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    
    // Activar la sección seleccionada
    const seccionElement = document.getElementById(seccion);
    if (seccionElement) {
        seccionElement.classList.add('active');
    }
    
    // Activar el item del menú correspondiente - MEJORADO
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        const itemText = item.textContent.toLowerCase().trim();
        const seccionName = seccion.toLowerCase().replace('_', ' ');
        
        // Comparación más precisa
        if (
            (seccion === 'dashboard' && itemText.includes('dashboard')) ||
            (seccion === 'especialidades' && itemText.includes('especialidades')) ||
            (seccion === 'medicos' && itemText.includes('médicos')) ||
            (seccion === 'pacientes' && itemText.includes('pacientes')) ||
            (seccion === 'citas' && itemText.includes('citas'))
        ) {
            item.classList.add('active');
        }
    });
    
    seccionActual = seccion;
    if (seccion !== 'dashboard') {
        cargarDatos();
        renderizar();
    }
}

// Renderizar
function renderizar() {
    switch(seccionActual) {
        case 'especialidades':
            renderizarEspecialidades();
            break;
        case 'medicos':
            renderizarMedicos();
            break;
        case 'pacientes':
            renderizarPacientes();
            break;
        case 'citas':
            renderizarCitas();
            break;
    }
}

function renderizarEspecialidades() {
    const tbody = document.getElementById('tablaEspecialidades');
    tbody.innerHTML = '';
    
    if (especialidades.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="no-results">No hay especialidades registradas</td></tr>';
        return;
    }

    especialidades.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>${item.descripcion}</td>
                <td>
                    <button class="btn-editar" onclick="editar(${index})">Editar</button>
                    <button class="btn-eliminar" onclick="eliminar(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function renderizarMedicos() {
    const tbody = document.getElementById('tablaMedicos');
    tbody.innerHTML = '';
    
    if (medicos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="no-results">No hay médicos registrados</td></tr>';
        return;
    }

    medicos.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>${item.apellido}</td>
                <td>${item.cedula}</td>
                <td>${item.especialidad}</td>
                <td>${item.telefono}</td>
                <td>
                    <button class="btn-editar" onclick="editar(${index})">Editar</button>
                    <button class="btn-eliminar" onclick="eliminar(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function renderizarPacientes() {
    const tbody = document.getElementById('tablaPacientes');
    tbody.innerHTML = '';
    
    if (pacientes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="no-results">No hay pacientes registrados</td></tr>';
        return;
    }

    pacientes.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>${item.apellido}</td>
                <td>${item.cedula}</td>
                <td>${item.fechaNacimiento}</td>
                <td>${item.telefono}</td>
                <td>
                    <button class="btn-editar" onclick="editar(${index})">Editar</button>
                    <button class="btn-eliminar" onclick="eliminar(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function renderizarCitas() {
    const tbody = document.getElementById('tablaCitas');
    tbody.innerHTML = '';
    
    if (citas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="no-results">No hay citas registradas</td></tr>';
        return;
    }

    citas.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.paciente}</td>
                <td>${item.medico}</td>
                <td>${item.fecha}</td>
                <td>${item.hora}</td>
                <td>${item.estado}</td>
                <td>
                    <button class="btn-editar" onclick="editar(${index})">Editar</button>
                    <button class="btn-eliminar" onclick="eliminar(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

// Abrir modal
function abrirModal(seccion = null) {
    if (seccion) seccionActual = seccion;
    
    const modal = document.getElementById('modal');
    const titulo = document.getElementById('modalTitulo');
    const formulario = document.getElementById('formulario');
    
    itemEditando = null;
    formulario.innerHTML = '';

    switch(seccionActual) {
        case 'especialidades':
            titulo.textContent = 'Nueva Especialidad';
            formulario.innerHTML = `
                <div class="form-group">
                    <label>Nombre *</label>
                    <input type="text" id="nombre" required>
                    <span class="error-message">Este campo es requerido</span>
                </div>
                <div class="form-group">
                    <label>Descripción *</label>
                    <input type="text" id="descripcion" required>
                    <span class="error-message">Este campo es requerido</span>
                </div>
            `;
            break;

        case 'medicos':
            titulo.textContent = 'Nuevo Médico';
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
                    <label>Especialidad *</label>
                    <select id="especialidad" required>
                        <option value="">Seleccione...</option>
                        ${especialidades.map(e => `<option value="${e.nombre}">${e.nombre}</option>`).join('')}
                    </select>
                    <span class="error-message">Seleccione una especialidad</span>
                </div>
                <div class="form-group">
                    <label>Teléfono *</label>
                    <input type="text" id="telefono" required maxlength="10">
                    <span class="error-message">Debe tener 10 dígitos</span>
                </div>
            `;
            break;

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
                    <label>Fecha de Nacimiento *</label>
                    <input type="date" id="fechaNacimiento" required>
                    <span class="error-message">Este campo es requerido</span>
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
                    <label>Médico *</label>
                    <select id="medico" required>
                        <option value="">Seleccione...</option>
                        ${medicos.map(m => `<option value="${m.nombre} ${m.apellido}">${m.nombre} ${m.apellido}</option>`).join('')}
                    </select>
                    <span class="error-message">Seleccione un médico</span>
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
    }

    modal.style.display = 'flex';
}

// Editar
function editar(index) {
    abrirModal();
    itemEditando = index;
    
    const titulo = document.getElementById('modalTitulo');
    let datos;

    switch(seccionActual) {
        case 'especialidades':
            titulo.textContent = 'Editar Especialidad';
            datos = especialidades[index];
            document.getElementById('nombre').value = datos.nombre;
            document.getElementById('descripcion').value = datos.descripcion;
            break;

        case 'medicos':
            titulo.textContent = 'Editar Médico';
            datos = medicos[index];
            document.getElementById('nombre').value = datos.nombre;
            document.getElementById('apellido').value = datos.apellido;
            document.getElementById('cedula').value = datos.cedula;
            document.getElementById('especialidad').value = datos.especialidad;
            document.getElementById('telefono').value = datos.telefono;
            break;

        case 'pacientes':
            titulo.textContent = 'Editar Paciente';
            datos = pacientes[index];
            document.getElementById('nombre').value = datos.nombre;
            document.getElementById('apellido').value = datos.apellido;
            document.getElementById('cedula').value = datos.cedula;
            document.getElementById('fechaNacimiento').value = datos.fechaNacimiento;
            document.getElementById('telefono').value = datos.telefono;
            break;

        case 'citas':
            titulo.textContent = 'Editar Cita';
            datos = citas[index];
            document.getElementById('paciente').value = datos.paciente;
            document.getElementById('medico').value = datos.medico;
            document.getElementById('fecha').value = datos.fecha;
            document.getElementById('hora').value = datos.hora;
            document.getElementById('estado').value = datos.estado;
            break;
    }
}

// Validar formulario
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

// Guardar
function guardar() {
    if (!validarFormulario()) {
        alert('Por favor complete todos los campos correctamente');
        return;
    }

    let datos = {};
    const formulario = document.getElementById('formulario');
    const inputs = formulario.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        datos[input.id] = input.value;
    });

    switch(seccionActual) {
        case 'especialidades':
            if (itemEditando !== null) {
                API.actualizarEspecialidad(itemEditando, datos);
            } else {
                API.agregarEspecialidad(datos);
            }
            break;

        case 'medicos':
            if (itemEditando !== null) {
                API.actualizarMedico(itemEditando, datos);
            } else {
                API.agregarMedico(datos);
            }
            break;

        case 'pacientes':
            if (itemEditando !== null) {
                API.actualizarPaciente(itemEditando, datos);
            } else {
                API.agregarPaciente(datos);
            }
            break;

        case 'citas':
            if (itemEditando !== null) {
                API.actualizarCita(itemEditando, datos);
            } else {
                API.agregarCita(datos);
            }
            break;
    }

    cerrarModal();
    cargarDatos();
    renderizar();
}

// Eliminar
function eliminar(index) {
    if (!confirm('¿Está seguro de eliminar este registro?')) return;

    switch(seccionActual) {
        case 'especialidades':
            API.eliminarEspecialidad(index);
            break;
        case 'medicos':
            API.eliminarMedico(index);
            break;
        case 'pacientes':
            API.eliminarPaciente(index);
            break;
        case 'citas':
            API.eliminarCita(index);
            break;
    }

    cargarDatos();
    renderizar();
}

// Cerrar modal
function cerrarModal() {
    document.getElementById('modal').style.display = 'none';
    itemEditando = null;
}

// Cerrar sesión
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