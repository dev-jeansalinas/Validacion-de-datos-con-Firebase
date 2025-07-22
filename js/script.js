const firebaseConfig = {
    apiKey: "AIzaSyAyh3DlXvDpwEf4Mz7S3R7sfUuidpfSrRw",
    authDomain: "datos-de-formulario-3943a.firebaseapp.com",
    projectId: "datos-de-formulario-3943a",
    storageBucket: "datos-de-formulario-3943a.firebasestorage.app",
    messagingSenderId: "388413183115",
    appId: "1:388413183115:web:38709c8f669719a472708e",
    measurementId: "G-V51X71WS40"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);


// Initialize Cloud Firestore and get a reference to the service
const db = firebase.firestore();

document.getElementById('formulario').addEventListener('submit', (event) => {
    event.preventDefault()

    //validar campo nombre
    let entradaNombre = document.getElementById('name')
    let errorNombre = document.getElementById('nameError')

    if (entradaNombre.value.trim() === '') {
        errorNombre.textContent = 'Por favor introduce tú nombre'
        errorNombre.classList.add('error-message')
    } else {
        errorNombre.textContent = ''
        errorNombre.classList.remove('error-message')
    }

    //validar campo email
    let emailEntrada = document.getElementById('email')
    let emailError = document.getElementById('emailError')
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ //patron de validacio nde correos

    if (!emailPattern.test(emailEntrada.value.trim())) {
        emailError.textContent = 'Por favor introduce un correo valido'
        emailError.classList.add('error-message')
    } else {
        emailError.textContent = ''
        emailError.classList.remove('error-message')
    }


    //validar contraseña
    let passEntrada = document.getElementById('password')
    let passError = document.getElementById('passwordError')
    let passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&#.$($)$-$_])[A-Za-z\d$@$!%*?&#.$($)$-$_]{8,15}$/

    if (!passPattern.test(passEntrada.value)) {
        passError.textContent = 'Por favor introduce una contraseña entre 8 y 15 caracteres, ademas, debe tener números, mayúsculas, minúsculas y caracteres especiales'
        passError.classList.add('error-message')
    } else {
        passError.textContent = ''
        passError.classList.remove('error-message')
    }

    //si todos los campos son validos enviar formulario

    if (!errorNombre.textContent && !emailError.textContent && !passError.textContent) {

        db.collection("users").add({
            nombre: entradaNombre.value,
            email: emailEntrada.value,
            password: passEntrada.value
        })
            .then((docRef) => {
                alert('El formulario se ha enviado con exito', docRef.id)
                document.getElementById('formulario').reset()
            })
            .catch((error) => {
                alert(error)
            });
    }
})