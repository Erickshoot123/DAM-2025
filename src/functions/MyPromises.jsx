/*function MyFunctions() {

    function fcnSumarUno( numero, fcnResultadoCallBack ){ 
        setTimeout(function(){ 
        fcnResultadoCallBack( numero + 1 ); 
        }, 800); 
    };
    console.log("Programa de Funciones");
    
 
    fcnSumarUno (5, function(nuevoValor1){
        
        fcnSumarUno(nuevoValor1, function(nuevoValor2){
            fcnSumarUno(nuevoValor2, function(nuevoValor3){
                console.log("Resultado:", nuevoValor3);
            });
        });
    });
    
    
    return (
        <>
            <div>
                <h1>
                    Programa de Funciones
                </h1>
            </div>
        
        </>
    );
};
export default MyFunctions;*/


function MyPromises() {
   
    function fcnSumarUno( numero ){
        var promesa = new Promise(function(resolve, reject){
            if (numero >= 7 ){
                reject('El numero ya es muy alto');
            }
            setTimeout(function(){
                resolve( numero + 1 );
                }, 800);
        });
    return promesa;
    };
    fcnSumarUno(5) 
        .then( fcnSumarUno) 
        .then( fcnSumarUno) 
        .then( nuevoNumero=>{ 
        console.log("Resultado:",nuevoNumero); 
    }) 
    .catch(error =>{ 
        console.log('Error en la Promesa', error); 
    });
    
    return (
        <>
            <div>
                <h1>
                    Programa de Funciones con Promesas
                </h1>
            </div>
        
        </>
    );
};
export default MyPromises;