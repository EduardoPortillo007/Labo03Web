//comprueba que si aserción es verdadera
console.assert("Legolas">"GimLi")

//Limpia la consola
console.clear();

//lista de forma interactiva las propiedades de un objeto 
console.dir(window);

//muestra una representación HTML del objeto 
console.dirxml(document.body);


const Marvel = ['Spider-Man', 'Iron-Man', 'Capitan America', 'Aguja Dinámica']

//permite agrupar diferentes valores
console.group('Superhéroes de Marvel') //0 group collapse

Marvel.forEach(superhero => console.log(superhero));

//indica fin del grupo
console.groupEnd();