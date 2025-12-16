function playGame(userchoice){
    const choices=['stone','paper','scissor']
    const computerchoice=choices[Math.floor(Math.random()*3)]
    //console.log(userchoice)
    //console.log(computerchoice)


document.getElementById("user-choice").textcontent=userchoice
document.getElementById("computer-choice").textcontent=computerchoice

let result=""

if(userchoice===computerchoice){
    result="it'is a draw match"
}

else if((userchoice="stone" && computerchoice==="scissor")
    ||(userchoice==="paper" && computerchoice==="stone")
||(userchoice==="scissor" && computerchoice==="paper"))
{
result+="you win!!!"

}
else{
    result+="computer wins!!!"
}
document.getElementById("winner").textcontent=result
}