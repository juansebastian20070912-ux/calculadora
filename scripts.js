const pantalla = document.getElementById ('resultado')
const botones = document.querySelectorAll('button')

pantalla.value = "0"

botones.forEach (boton => {
    boton.addEventListener ('click', () => {
        const botonClick = boton.textContent

        if (botonClick === "C") {
          pantalla.value = "0"
          return
        }

        if (botonClick === "←") {
          if (pantalla.value.length === 1 || pantalla.value === "Error Capa 8") {
            pantalla.value = "0"
          } else {
            pantalla.value = pantalla.value.slice(0, -1)
          }
          return
        }

        if (botonClick === "=") {
          try {
          if (pantalla.value.includes("/0")) {
            throw new Error("División por cero")
          }
          let botonClick = pantalla.value.replace("x","*")
          pantalla.value = eval(botonClick)
          setTimeout(() => {
            pantalla.value = "0"
          }, 2000)
          }
          catch {
            pantalla.value = "Error Capa 8"
            setTimeout(() => {
              pantalla.value = "0"
            }, 2000)
          }
          return
        }

        if (botonClick === "%") {
          pantalla.value = pantalla.value / 100
          setTimeout(() => {
            pantalla.value = "0"
          }, 2000)
          return
        }

        if (pantalla.value === "0" && ["+", "-", "x", "/", "%"].includes(botonClick)) {
          alert ("El formato usado no es valido!" )
          return
        }

        if (botonClick === "." && pantalla.value.includes(".")) {
          return
        }

        if (botonClick === "." && pantalla.value === "0") {
          pantalla.value = "0" + "."
          return

        }

        if (pantalla.value === "0" || pantalla.value === "Error Capa 8") {
          pantalla.value = botonClick
        } else {
          pantalla.value += botonClick
        }
        
    })
})