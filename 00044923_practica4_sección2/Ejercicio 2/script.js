//Formas de declarar variables
var variable1;
let variable2;
const variable3 = 2;
 //el nombre de las variables pueden contener numeros, letras e iniciar por numeros
 //son sensibles con las mayusculas variable =! VARIABLE 

 console.log(variable);//indefinido porque no se ha declarado ni dado valor

 //el tipo de variable const no puede cambiar su valor

 //tipos de variables: Undefined, Object, Boolean, Number, String, Function, Symbol(ES6)

 //MEtodos para saber el tipo de variable

 typeof variable1;//obtener el valor de la variable

 variable1 instanceof Clase;//comprobar el tipo de una variable

 //objeto
 typeof null;
 typeof { key:2};
 typeof [15,5];
 typeof new Date();

 //boolean
 typeof true;
 typeof false;
 typeof new Boolean(true);

 //string
 typeof "XDD";
 
 //function
 typeof function(){};

 //numero
 typeof 1;
 typeof 1.6;
 typeof NaN;
 typeof Infinity;

 //symbol
 typeof Symbol();
 typeof Symbol("mi simbolo")

 //aritmetica 
 // Suma = 1+1, resta = 2-1, producto = 2*2, division = 4/2, potencia = 3**2,  modulo = 8%3

 //se pueden "sumar" numeros, letras y ambas
 
 const banana =  "b" + "a" + "n" + "a" + "n" + "a";

 //orden de prioridad de operadores: () > * > / > % > + > -

//asignacion de variable y valor(el que el usuario decida)
 const numero = prompt("Elije un numero")

 //alert mensaje que spawnea para dar informacion
alert("mensaje")
 //condicionales

 //IF
 if (condition) {
    
 }else{

 }

//Swich
 switch (key) {
    case value:
        
        break;
 
    default:
        break;
 }

//While
while (condition) {
    
}


for (let index = 0; index < array.length; index++) {
    
}