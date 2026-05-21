var userinput=66
var rev=0
var num=userinput
while(userinput>0){
    var r=userinput%10
    rev=rev*10+r
    userinput=Math.floor(userinput/10)


}

if (rev===num){
    console.log(rev+" palindrome")

}else{
    console.log(rev+" Not a palindrome")
}