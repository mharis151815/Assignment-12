
// < 5 ==> too cold you may ill
// < 10 ==> too cold dont go outside
// < 20 ==> cold take a jacket
// < 32 ==> normal temprature
// < 40 ==> too much heat take a water bottle
// >50 ==> too much heat, you may have a heat stroke

let temprature = prompt("enter temprature of your area")

if (temprature > 50) {
     alert("too much heat, you may have a heat stroke")

} else if (temprature >= 40 && temprature < 50) {
    alert("too much heat take a water bottle")

} else if (temprature >= 32 && temprature < 40){
    alert("normal temperature")

} else if (temprature >= 20 && temprature < 32){
    alert("cold take a jacket")

} else if (temprature >= 10 && temprature <20){
    alert("too cold dont go outside")

} else {
     alert("too cold you may ill")
}