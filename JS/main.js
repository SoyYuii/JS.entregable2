
let stop = 1;
let precio_total = 0;
let pedido = "";
let cantidad = 0;
let stock_carrot = 5;
const precio_carrot= 150;
let stock_choco = 10;
const precio_choco= 200;
let stock_chips = 7;
const precio_chips= 130;

do{
    let producto = prompt("TIENDA DE BUDINES: Te presentamos nuestro menú:\na. Budin de zanahoria y nueces: $150. \nb. Budin de chocolate: $200. \nc. Budin de vainilla chips: $130.\n\nGracias por elegirnos!.\nElige la opcion que deseas:");

        switch(producto){
            case "a" || "A":
                cantidad = Number(prompt("Cuantos vas a querer?"));
                if(stock_carrot==0){
                    alert("Lo siento, ya no contamos con stock de este producto"); 
                }else if(cantidad > stock_carrot){
                    alert("Lo sentimos. No tenemos suficiente stock de este producto. Elija " + stock_carrot + " o menos");
                    }else{
                    stock_carrot = stock_carrot - cantidad;
                    precio_total = precio_total + (precio_carrot*cantidad);
                    pedido = pedido + (cantidad + " Budines de zanahoria\n");
                    stop = Number(prompt("Tu pedido: " + pedido + "\nCuenta: " + precio_total + "\nOprime 1 Para seguir comprando\nCualquier tecla para finalizar la compra."));
                }
                break;


            case "b" || "B":
                cantidad = Number(prompt("Cuantos vas a querer?"));
                if(stock_choco == 0){
                    alert("Lo siento, ya no contamos con stock de este producto");
                }else if(cantidad > stock_choco){
                    alert("Lo sentimos. No tenemos suficiente stock de este producto. Elija " + stock_choco + " o menos");               
                }else{
                    precio_total = precio_total + (precio_choco*cantidad);
                    stock_choco = stock_choco - cantidad;
                    pedido = pedido + (cantidad + " Budines de Chocolate\n");
                    stop = Number(prompt("Tu pedido: " + pedido + "\nCuenta: " + precio_total + "\nOprime 1 Para seguir comprando\nCualquier tecla para finalizar la compra."));
                }
                break;


            case "c" || "C":
                cantidad = Number(prompt("Cuantos vas a querer?"));
                if(stock_chips == 0){
                    alert("Lo siento, ya no contamos con stock de este producto"); 
                                   
                }else if(cantidad > stock_chips){
                    alert("Lo sentimos. No tenemos suficiente stock de este producto. Elija " + stock_chips + " o menos");
                }else{
                    precio_total = precio_total + (precio_chips*cantidad);
                    stock_chips = stock_chips - cantidad;
                    pedido = pedido + (cantidad + " Budines de Vainilla Chips\n");
                    stop = Number(prompt("Tu pedido: " + pedido + "\nCuenta: " + precio_total + "\nOprime 1 Para seguir comprando\nCualquier tecla para finalizar la compra."));
                }
                break;
            
            default:
                alert("No has elegido un producto del Menú");
                let salir = Number(prompt("Oprime 1 si deseas continuar con tu compra o cualquier tecla para finalizar"));
                if(salir!= 1){
                    stop = 2; 
                }      
                break;
        }

        

}while(stop == 1);

if(pedido==""){
    alert("No seleccionaste ningun producto. Vuelve pronto! "); 
  }else{
     alert("Tu pedido: \n" + pedido + "\nTotal a pagar: " + precio_total + "\nGracias por tu compra!");
}