function Recordatorio(){
var dia = prompt("Escriba qué día es hoy (iniciado en mayuscula y con tildes) ")
    switch (dia) {
        case "Lunes":
            alert("Tarea de hoy: Atender al cliente Don Pollo");
            break;
        case "Martes":
                alert("Tarea para hoy: Vistar la agencia Humbrella fuera de la ciudad");
            break;
        case "Miércoles":
                alert("Tarea para hoy: Llevar a Gaby al ballet(balé)");
            break;
        case "Jueves":
                alert("Tarea para hoy: Priorizar entregas en desarrollo");
            break;
        case "Viernes":
                alert("Tarea para hoy: Atender problemas de manera remota");
            break;
        case "Sábado":
                alert("Tarea de hoy: Atender los deseos de mi esposa");
            break;
        case "Domingo":
                alert("Hoy no tienes ningún pendienten distruta tu día jugando SilkSong");
            break;
        
        default:
            alert("Día inválido o escrito incorrectamente, intente de nuevo");
            break;
    }
}; 
