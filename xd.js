






// let num = 1

// for(let i = 1; i <= 100; i++){
//     if(i %2 == 0){
//        console.log(i,"el numero es par")
//     }else{
// console.log(i,"el numero es impar")
//  }
//  }

//  for(let i = 50; i >= 1; i-=5){
//      console.log(i)
//  }









// const h1 = document.createElement("h1")

//  document.body.appendChild(h1)
// h1.textContent = "hola mundo"

//  h1.style.backgroundColor = ("red")
// h1.style.color = ("white")
//  h1.style.fontSize = ("200px")







//  let num = 0
//  while (num >= 100, ){
//      if(num %2 == 0){
//         document.createElement("p")

//      }
//     num = num + 1
//  }

//  p.textContent = "hola mundo"











//let num = 1

// for (let i = 1; i <= 100; i++) {
//     const p = document.createElement("p")
//     document.body.appendChild(p)
//     p.textContent = i


//     if (i % 2 == 0) {
//         console.log(i, "el numero es par")
//         p.style.background = "red"

//     } else {
//         console.log(i, "el numero es impar")
//         p.style.background = "green"
//     }
// }








// for (let i = 0; i <= 100; i++) {
//     const num = Math.floor(Math.random() * 5)
//     console.log(num)
//     if (num == 1) {
//         const p = document.createElement("p")
//         document.body.appendChild(p)
//         p.textContent= num + " creo que tu numero es 1"
//     } else if (num == 2) {
//         const p = document.createElement("p")
//         document.body.appendChild(p)
//         p.textContent = num + " creo que tu numero es el 2"
//     } else if (num == 3) {
//         const p = document.createElement("p")
//         document.body.appendChild(p)
//         p.textContent = num + " creo que tu numero es el 3"

//     }else if (num == 4) {
//         const p = document.createElement("p")
//         document.body.appendChild(p)
//         p.textContent = num + " creo que tu numero es el 4"
//     }else if (num == 5) {
//         const p = document.createElement("p")
//         document.body.appendChild(p)
//         p.textContent = num + " creo que tu numero es el 5"

//     }

// }



for (let i = 1; i <= 10; i++) {
    const fila = document.createElement("tr")
    tabla.appendChild(fila)
    console.log(i);

    for (let y = 1; y <= 10; y++) {
        const columna = document.createElement("td")
        fila.appendChild(columna)
        console.log(y)

        if (i == 1 ) {
            columna.className = "principal2"
        }
        if (i == 3) {
            columna.className = "principal"
        }
        if (i == 5) {
            columna.className = "principal"
        }
        if (i == 7) {
            columna.className = "principal"
        }
        if (i == 9) {
            columna.className = "principal"
        }

        columna.textContent = i * y
    }


}







const frutas = ["manzana", "banana", "naranja"];
console.log(frutas[1]);
