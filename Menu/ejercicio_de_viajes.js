console.log ("Menu de Viajes\n1. La Mosquitia\n2. Ruinas de Copan\n3. La Biosfera del Rio Platano\n4. Salir\n")
let op =Number(prompt("Ingrese opcion para viajar:"))

let subtotal =0.0

if (op ==1){
    let grupo =Number(prompt("Ingrese cuantos grupos de 3 van: "))
    let personas = Number(prompt("ingrese numero de personas extras: "))
    subtotal = 5000*grupo +(personas*1000)
    let pa=prompt("Conocimiento de primeros auxilios: Si/No: ")
    if (pa.toLowerCase()=='si')
        subtotal+=300*(grupo*3 + personas)
    
    total=(grupo*3 + personas)*25+subtotal
    
    console.log("Total a pagar es: L.", Number.parseFloat(total).toFixed(2))
}
else if (op ==2){
    let grupo =Number(prompt("Ingrese cuantos grupos de 3 van: "))
    let personas = Number(prompt("ingrese numero de personas extras: "))
    subtotal = 6000*grupo +(personas*1000)
   
    total=(grupo*3 + personas)*25+subtotal
    
    console.log("Total a pagar es: L.",Number.parseFloat(total).toFixed(2))
}
else if (op ==3){
    let grupo =Number(prompt("Ingrese cuantos grupos de 3 van: "))
    let personas = Number(prompt("ingrese numero de personas extras: "))
    subtotal = 6000*grupo +(personas*1400)
    let pa=prompt("Conocimiento de primeros auxilios: Si/No: ")
    if (pa.toLowerCase()=='si')
        subtotal+=300*(grupo*3 + personas)
    
    total=(grupo*3 + personas)*25+subtotal
    
    console.log("Total a pagar es: L.",Number.parseFloat(total).toFixed(2))
}
else
    console.log("He salido del programa")
