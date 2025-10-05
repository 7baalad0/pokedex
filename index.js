document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("boton-buscar")
        .addEventListener("click", async (e) => {
            e.preventDefault();                    
            
            let pokemon = document.getElementById("buscar").value;
            let pokecopia;

            
        
        
        
            await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)    
            .then((respuesta)=>{
                return respuesta.json();
            }).then((copiapokemon)=>{
                pokecopia = copiapokemon;
            }).catch((error)=>{
                console.log("Te ha dao un error macho ",{error});
            });
        
            
            document.getElementById("imagen_principal").src=pokecopia.sprites.other["official-artwork"].front_default;
        
            document.getElementById("nombre").innerHTML=`${pokecopia.forms[0].name.toUpperCase()}`
        
            document.getElementById("sprite1").src=pokecopia.sprites.other.showdown.front_default;
        
            document.getElementById("sprite2").src=pokecopia.sprites.other.showdown.back_default;

            document.getElementById("sprite3").src=pokecopia.sprites.other.showdown.front_shiny;

            document.getElementById("sprite4").src=pokecopia.sprites.other.showdown.back_shiny;

            document.getElementById("sonido").src=pokecopia.cries.latest;
            


            const stats = document.getElementById("stats");
            stats.innerHTML="";
            pokecopia.stats.forEach((stat) => {
                const valor=stat.base_stat;
                const nombre_stat=stat.stat.name;
                stats.innerHTML+=`<li>${nombre_stat}: ${valor}</li>`;

            });

        
         
        })
})