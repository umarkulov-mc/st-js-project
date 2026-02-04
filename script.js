// var result = prompt("sarvar").trim();
// if ( result > 18 && result < 60){
//     console.log("sotiladi");
// } else {
//     console.log("sotilmaydi");
// }
var name = prompt("Enter your name").trim();
if ( name.length < 3){
    console.log("Ism juda qisqa"); }

    var age = prompt("Enter your age").trim();
if ( age > 18 && age < 27){
    // console.log("Yosh noto'g'ri kiritilgan");
    var gander = prompt("Enter your gander").trim();
    if ( gander === "male"){
        var army = prompt("Did you be in army yet?").trim();
        if ( army === "no"){
            console.log("You should go to army!");
        } else {
            console.log("Thanks for ur answer!");
        }
    } else {
        console.log("Thanks!");
    }
}
    else {  
    console.log("Ur age is not suitable");
    }

