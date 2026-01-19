// ===============================
// LOGIN DEL SISTEMA
// ===============================

function login() {
    const correo = document.getElementById('correo').value.trim();
    const password = document.getElementById('password').value.trim();
    const rol = document.getElementById('rol').value;
    const mensaje = document.getElementById('mensaje');

    // Validar campos vacíos
    if (!correo || !password || !rol) {
        mensaje.style.color = '#c62828';
        mensaje.textContent = '⚠️ Por favor complete todos los campos';
        return;
    }

    // Validar correo institucional
    if (!correo.includes('@uleam.com') && !correo.includes('@uleam.edu.ec')) {
        mensaje.style.color = '#c62828';
        mensaje.textContent = '⚠️ Debe usar un correo institucional ULEAM';
        return;
    }

    // Validar usuario con la API
    const usuario = API.validarUsuario(correo, password);

    if (!usuario) {
        mensaje.style.color = '#c62828';
        mensaje.textContent = '❌ Correo o contraseña incorrectos';
        return;
    }

    // Validar que el rol coincida
    if (usuario.rol !== rol) {
        mensaje.style.color = '#c62828';
        mensaje.textContent = '❌ El rol seleccionado no coincide con su cuenta';
        return;
    }

    // Login exitoso
    mensaje.style.color = '#2e7d32';
    mensaje.textContent = '✅ Ingreso exitoso. Redirigiendo...';

    // Guardar sesión
    sessionStorage.setItem('login', 'true');
    sessionStorage.setItem('rol', usuario.rol);
    sessionStorage.setItem('usuario', JSON.stringify(usuario));

    // Redireccionar según el rol
    setTimeout(() => {
        switch (usuario.rol) {
            case 'admin':
                window.location.href = 'admin.html';
                break;
            case 'estudiante':
                window.location.href = 'estudiante.html';
                break;
            case 'psicologo':
                window.location.href = 'psicologo.html';
                break;
            default:
                mensaje.style.color = '#c62828';
                mensaje.textContent = '❌ Rol no reconocido';
        }
    }, 1000);
}

// Permitir login con Enter
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                login();
            }
        });
    });

    // Limpiar sesión al cargar login
    sessionStorage.clear();
});

// ===============================
// CREDENCIALES DE PRUEBA (Para referencia)
// ===============================
/*
ADMINISTRADOR:
Correo: melanie@uleam.com
Password: Melanie123
Rol: admin

PSICÓLOGO:
Correo: psicologo@uleam.com
Password: Psico1234
Rol: psicologo

ESTUDIANTE:
Correo: estudiante@uleam.com
Password: Student123
Rol: estudiante
*/