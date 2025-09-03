document.addEventListener("DOMContentLoaded", () => {
    const ingreso = document.getElementById("item");
    const button = document.getElementById("agregar");
    const contenedor = document.getElementById("contenedor");
    const borrar = document.getElementById("limpiar");
    
    let lista = JSON.parse(localStorage.getItem("listaItems")) || []; 

    lista.forEach(element => {
        const li = document.createElement("li");
        li.textContent = element;
        contenedor.appendChild(li);
    }); 

    button.addEventListener("click", () => {
        const texto = ingreso.value.trim();
        if(texto){
            lista.push(texto);

            const li = document.createElement("li");
            li.textContent = texto;
            contenedor.appendChild(li);
            
            localStorage.setItem('listaItems', JSON.stringify(lista));  //aca agrego directamente a la lista 

            ingreso.value = "";
        } else{
            alert("Ingresa valores");
        }
        console.log(localStorage.getItem(items));
    })
    
    borrar.addEventListener("click", () => {
        localStorage.clear(); 
        contenedor.innerHTML = "";
    })
});
