


function initialize(){
window.alert("hello world");
document.getElementById("printhere").innerHTML = "Helloworld"

let x = "20"
let y = "25"
document.getElementById("datatypes").innerHTML = parseInt(x) + parseInt(y)


x = 5;
y = 9;
if( x != y){document.getElementById("bool").innerHTML = "its true " + x + "!= "+ y}

my_array = ["item1", "item2", "item 3"]
    //reff array by index
    document.getElementById("array").innerHTML = my_array[1]
    my_array[0] = "newItem1"
    document.getElementById("arraya").innerHTML = my_array[0]
    document.getElementById("arrayb").innerHTML = my_array;
    document.getElementById("arrayc").innerHTML = my_array.length;


// for loop

let text = ""
for (i = 0 ; i< 25; i = i +4) {
    text += "the number is"+ i + "<br>"
}
document.getElementById("forloop").innerHTML = text;

let xc = "20"
let yc = "25"
let zc = xc + yc;
console.log("the value of zc is", zc);

}


//function
function datetime(){
    document.getElementById("datetime").innerHTML = Date()
}
