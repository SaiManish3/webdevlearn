// for (var i=0 ;i<5;i++){
//     console.log(i);
// }


var userinput=2;
var fc=0
for (var i=2;i<userinput;i++){
    if (userinput%i===0){
        fc+=1
    }
}
if (fc==0){
    console.log(userinput+" is a prime number")
}else{
    console.log(userinput+" is not a prime number")
}