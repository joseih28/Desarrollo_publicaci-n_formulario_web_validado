// Declaración de variables
const formularioInscripcion = document.querySelector('#formularioInscripcion')
const inputNombre = document.querySelector('#nombre')
const inputCorreo = document.querySelector('#correo')
const inputEdad = document.querySelector('#edad')
const inputFecha = document.querySelector('#fecha')
const selectActividad = document.querySelector('#actividad')
const checkCondiciones = document.querySelector('#condiciones')

const generoH = document.querySelector('#generoH')
const generoM = document.querySelector('#generoM')
const generoO = document.querySelector('#generoO')

const listaInscripciones = document.querySelector('#listaInscripciones')
const mensajes = document.querySelector('#mensajes')

const errorNombre = document.querySelector('#errorNombre')
const errorCorreo = document.querySelector('#errorCorreo')
const errorEdad = document.querySelector('#errorEdad')
const errorFecha = document.querySelector('#errorFecha')
const errorActividad = document.querySelector('#errorActividad')
const errorGenero = document.querySelector('#errorGenero')
const errorCondiciones = document.querySelector('#errorCondiciones')


// Mensajes generales
function limpiarMensaje() {
    mensajes.textContent = ''
    mensajes.className = ''
}

function mostrarMensaje(texto, tipo) {
    limpiarMensaje()
    mensajes.textContent = texto
    mensajes.classList.add(tipo)
}


// Marcar errores
function marcarError(campo, contenedor, texto) {
    campo.classList.remove('input-ok')
    campo.classList.add('input-error')
    contenedor.textContent = texto
}

function marcarOK(campo, contenedor) {
    campo.classList.remove('input-error')
    campo.classList.add('input-ok')
    contenedor.textContent = ''
}


// Validación HTML basica
function validarHTML(campo, contenedor) {
    if (campo.checkValidity()) {
        marcarOK(campo, contenedor)
        return true
    }

    let mensaje = 'Valor no válido'

    if (campo.validity.valueMissing) mensaje = 'Este campo es obligatorio'
    else if (campo.validity.tooShort) mensaje = `Mínimo ${campo.minLength} caracteres`
    else if (campo.validity.typeMismatch) mensaje = 'Formato no válido'

    marcarError(campo, contenedor, mensaje)
    return false
}


// Validación extra del nombre
function validarNombreJS() {
    const baseOk = validarHTML(inputNombre, errorNombre)
    if (!baseOk) return false

    const texto = inputNombre.value.trim()
    const partes = texto.split(/\s+/)

    if (partes.length < 2) {
        inputNombre.setCustomValidity('Escribe nombre y apellidos')
        marcarError(inputNombre, errorNombre, 'Escribe nombre y apellidos')
        return false
    }

    inputNombre.setCustomValidity('')
    marcarOK(inputNombre, errorNombre)
    return true
}


// Validación del género
function validarGenero() {
    if (generoH.checked || generoM.checked || generoO.checked) {
        errorGenero.textContent = ''
        return true
    }

    errorGenero.textContent = 'Selecciona un género'
    return false
}


// Obtener texto del curso
function obtenerTextoActividad() {
    const opcion = selectActividad.options[selectActividad.selectedIndex]
    return opcion ? opcion.textContent : ''
}


// Genero
function obtenerGenero() {
    if (generoH.checked) return 'Hombre'
    if (generoM.checked) return 'Mujer'
    if (generoO.checked) return 'Otro'
    return ''
}


// Añadir inscripción a la lista
function añadirInscripcion() {
    const nombre = inputNombre.value.trim()
    const correo = inputCorreo.value.trim()
    const edad = inputEdad.value.trim()
    const fecha = inputFecha.value.trim()
    const actividadTexto = obtenerTextoActividad()
    const genero = obtenerGenero()

    const li = document.createElement('li')

    const texto = document.createElement('span')
    texto.textContent = `${nombre} - ${genero} - ${actividadTexto} (${correo})`

    const botonEliminar = document.createElement('button')
    botonEliminar.type = 'button'
    botonEliminar.textContent = 'Eliminar'

    botonEliminar.addEventListener('click', () => {
        li.remove()
        mostrarMensaje('Inscripción eliminada', 'mensaje-ok')
    })

    li.appendChild(texto)
    li.appendChild(botonEliminar)
    listaInscripciones.appendChild(li)
}


// Limpiar estados visuales
function limpiarEstados() {
    const campos = [inputNombre, inputCorreo, inputEdad, inputFecha, selectActividad, checkCondiciones]
    const errores = [errorNombre, errorCorreo, errorEdad, errorFecha, errorActividad, errorGenero, errorCondiciones]

    for (const campo of campos) {
        campo.classList.remove('input-error')
        campo.classList.remove('input-ok')
    }

    for (const contenedor of errores) {
        contenedor.textContent = ''
    }
}


// Manejo del submit
formularioInscripcion.addEventListener('submit', function (event) {
    event.preventDefault()
    limpiarMensaje()
    limpiarEstados()

    let todoOk = true

    if (!validarNombreJS()) todoOk = false
    if (!validarHTML(inputCorreo, errorCorreo)) todoOk = false
    if (!validarHTML(inputEdad, errorEdad)) todoOk = false
    if (!validarHTML(inputFecha, errorFecha)) todoOk = false
    if (!validarHTML(selectActividad, errorActividad)) todoOk = false
    if (!validarGenero()) todoOk = false

    if (!checkCondiciones.checked) {
        marcarError(checkCondiciones, errorCondiciones, 'Debes aceptar las condiciones')
        todoOk = false
    } else {
        marcarOK(checkCondiciones, errorCondiciones)
    }

    if (!todoOk) {
        mostrarMensaje('Revisa los errores antes de enviar.', 'mensaje-error')
        return
    }

    añadirInscripcion()
    mostrarMensaje('Inscripción añadida correctamente.', 'mensaje-ok')
    formularioInscripcion.reset()
    limpiarEstados()
})
