let userInput = document.getElementById("userInput")
let heading = document.getElementById("heading")

let lengthCalc = ()=>{
    let userLength = userInput.value
    console.log(userLength.length)
    heading.innerText = userLength.length
    // console.log(b)
}

userInput.addEventListener("input",lengthCalc)