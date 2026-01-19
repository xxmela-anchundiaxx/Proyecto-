// ===============================
// API SIMULADA CON LOCALSTORAGE
// ===============================

const API = {
    // Inicializar datos
    inicializar() {
        if (!localStorage.getItem('datosULEAM')) {
            const datosIniciales = {
                "usuarios": [
                    { 
                        "id": 1, 
                        "correo": "melanie@uleam.com", 
                        "password": "Melanie123", 
                        "rol": "admin", 
                        "nombre": "Melanie", 
                        "apellido": "Anchundia", 
                        "foto": "foto formal.jpg" 
                    },
                    { 
                        "id": 2, 
                        "correo": "psicologo@uleam.com", 
                        "password": "Psicolo123", 
                        "rol": "psicologo", 
                        "nombre": "Dr. Juan", 
                        "apellido": "Pérez", 
                        "foto": "foto formal.jpg" 
                    },
                    { 
                        "id": 3, 
                        "correo": "estudiante@uleam.com", 
                        "password": "Student123", 
                        "rol": "estudiante", 
                        "nombre": "Carlos", 
                        "apellido": "López", 
                        "cedula": "1122334455", 
                        "foto": "foto formal.jpg" 
                    }
                ],
                "especialidades": [
                    { "id": 1, "nombre": "Psicología Clínica", "descripcion": "Atención psicológica para problemas clínicos" },
                    { "id": 2, "nombre": "Psicología Mental", "descripcion": "Tratamiento de salud mental y emocional" },
                    { "id": 3, "nombre": "Psicología Social", "descripcion": "Intervención en problemas sociales y grupales" }
                ],
                "medicos": [
                    { "id": 1, "nombre": "Karen", "apellido": "Pérez", "cedula": "1234567890", "especialidad": "Psicología Clínica", "telefono": "0991234567" },
                    { "id": 2, "nombre": "Mateo", "apellido": "García", "cedula": "0987654321", "especialidad": "Psicología Mental", "telefono": "0987654321" }
                ],
                "pacientes": [
                    { "id": 1, "nombre": "Carlos", "apellido": "López", "cedula": "1122334455", "fechaNacimiento": "1990-05-15", "telefono": "0998765432" },
                    { "id": 2, "nombre": "Ahylyn", "apellido": "Martínez", "cedula": "5544332211", "fechaNacimiento": "1998-08-20", "telefono": "0976543210" }
                ],
                "citas": [
                    { "id": 1, "paciente": "Carlos López", "medico": "Karen Pérez", "fecha": "2026-01-20", "hora": "10:00", "estado": "Pendiente" },
                    { "id": 2, "paciente": "Ahylyn Martínez", "medico": "Mateo García", "fecha": "2026-01-21", "hora": "14:00", "estado": "Confirmada" }
                ],
                "historiasClinicas": [
                    { "id": 1, "paciente": "Carlos López", "diagnostico": "Ansiedad", "observaciones": "Seguimiento mensual" },
                    { "id": 2, "paciente": "Ahylyn Martínez", "diagnostico": "Estrés académico", "observaciones": "Terapia cognitivo-conductual" }
                ]
            };
            localStorage.setItem('datosULEAM', JSON.stringify(datosIniciales));
        }
    },

    obtenerDatos() {
        return JSON.parse(localStorage.getItem('datosULEAM'));
    },

    guardarDatos(datos) {
        localStorage.setItem('datosULEAM', JSON.stringify(datos));
    },

    // Reiniciar datos (útil para testing)
    reiniciar() {
        localStorage.removeItem('datosULEAM');
        this.inicializar();
    },

    // USUARIOS
    validarUsuario(correo, password) {
        const datos = this.obtenerDatos();
        return datos.usuarios.find(u => u.correo === correo && u.password === password);
    },

    // ESPECIALIDADES
    obtenerEspecialidades() {
        return this.obtenerDatos().especialidades;
    },

    agregarEspecialidad(especialidad) {
        const datos = this.obtenerDatos();
        especialidad.id = Date.now();
        datos.especialidades.push(especialidad);
        this.guardarDatos(datos);
        return especialidad;
    },

    actualizarEspecialidad(index, especialidad) {
        const datos = this.obtenerDatos();
        datos.especialidades[index] = { ...datos.especialidades[index], ...especialidad };
        this.guardarDatos(datos);
    },

    eliminarEspecialidad(index) {
        const datos = this.obtenerDatos();
        datos.especialidades.splice(index, 1);
        this.guardarDatos(datos);
    },

    // MÉDICOS
    obtenerMedicos() {
        return this.obtenerDatos().medicos;
    },

    agregarMedico(medico) {
        const datos = this.obtenerDatos();
        medico.id = Date.now();
        datos.medicos.push(medico);
        this.guardarDatos(datos);
        return medico;
    },

    actualizarMedico(index, medico) {
        const datos = this.obtenerDatos();
        datos.medicos[index] = { ...datos.medicos[index], ...medico };
        this.guardarDatos(datos);
    },

    eliminarMedico(index) {
        const datos = this.obtenerDatos();
        datos.medicos.splice(index, 1);
        this.guardarDatos(datos);
    },

    // PACIENTES
    obtenerPacientes() {
        return this.obtenerDatos().pacientes;
    },

    agregarPaciente(paciente) {
        const datos = this.obtenerDatos();
        paciente.id = Date.now();
        datos.pacientes.push(paciente);
        this.guardarDatos(datos);
        return paciente;
    },

    actualizarPaciente(index, paciente) {
        const datos = this.obtenerDatos();
        datos.pacientes[index] = { ...datos.pacientes[index], ...paciente };
        this.guardarDatos(datos);
    },

    eliminarPaciente(index) {
        const datos = this.obtenerDatos();
        datos.pacientes.splice(index, 1);
        this.guardarDatos(datos);
    },

    // CITAS
    obtenerCitas() {
        return this.obtenerDatos().citas;
    },

    agregarCita(cita) {
        const datos = this.obtenerDatos();
        cita.id = Date.now();
        datos.citas.push(cita);
        this.guardarDatos(datos);
        return cita;
    },

    actualizarCita(index, cita) {
        const datos = this.obtenerDatos();
        datos.citas[index] = { ...datos.citas[index], ...cita };
        this.guardarDatos(datos);
    },

    eliminarCita(index) {
        const datos = this.obtenerDatos();
        datos.citas.splice(index, 1);
        this.guardarDatos(datos);
    },

    // HISTORIAS CLÍNICAS
    obtenerHistorias() {
        return this.obtenerDatos().historiasClinicas;
    },

    agregarHistoria(historia) {
        const datos = this.obtenerDatos();
        historia.id = Date.now();
        datos.historiasClinicas.push(historia);
        this.guardarDatos(datos);
        return historia;
    },

    actualizarHistoria(index, historia) {
        const datos = this.obtenerDatos();
        datos.historiasClinicas[index] = { ...datos.historiasClinicas[index], ...historia };
        this.guardarDatos(datos);
    },

    eliminarHistoria(index) {
        const datos = this.obtenerDatos();
        datos.historiasClinicas.splice(index, 1);
        this.guardarDatos(datos);
    }
};

// Inicializar
API.inicializar();