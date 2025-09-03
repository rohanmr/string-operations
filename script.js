inputElement=document.querySelector("#large-input")
resultElement=document.querySelector("#result")

function capitalise(){
 textInput=inputElement.value
 resultElement.textContent=textInput.toUpperCase()
}
function reset(){
 resultElement.textContent=null
}
function resetInput(){

 textInput=inputElement.value=""

}

function smallCase(){
    textInput=inputElement.value
    resultElement.textContent=textInput.toLowerCase()
}

function CountVowels(){
    vowels='aeiouAEIOU'
    countVowels=0
    textInput=inputElement.value
    len=textInput.length

    for(i=0;i<len;i++){
        if(vowels.includes(textInput.charAt(i))){
            countVowels++
            console.log(textInput.charAt(i))
        }
    }
    resultElement.textContent=countVowels
}

function CountCosonents(){
    vowels='aeiouAEIOU'
    countVowels=0
    textInput=inputElement.value
    len=textInput.length

    for(i=0;i<len;i++){
        if(!vowels.includes(textInput.charAt(i))){
            countVowels++
            console.log(textInput.charAt(i))
        }
    }
    resultElement.textContent=countVowels
}