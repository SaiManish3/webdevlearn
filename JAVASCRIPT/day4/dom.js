// const change = () => {
//     let display = document.getElementById("display")
//     // display.innerHTML="హలో"
//     // display.style.color="red"
//     // display.style.backgroundColor="yellow"
   
// }



// let display=document.getElementById("display")  
// let count=0
// const inc=()=>{
//     count=count+2000
//     display.innerHTML=count
// }


// let btn=document.getElementById("btn")

let arr =
["a","b","c","d","e","f",0,1,2,3,4,5,6,7,8,9 ]



const changecolor =()=>{
    let box=document.getElementById("box")
    let color="#"

    for (i=0;i<6;i++){
        let random=Math.floor(Math.random()*arr.length)
        color=color+arr[random]
    }
    box.style.backgroundColor=color

    console.log(random);
}


