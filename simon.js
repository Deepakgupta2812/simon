let gameSeq=[];
let userSeq=[];

let btns=["yellow","red","green","purple"]

let started =false;
let level=0;
let h2=document.querySelector("h2");

let highScore = localStorage.getItem("highScore") || 0;

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game is started");
        started=true;
        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;

    //rendom btn choose
    let randIdx=Math.floor(Math.random()*4);
    let randcolor=btns[randIdx];
    let randbtn=document.querySelector(`.${randcolor}`);
    
    gameSeq.push(randcolor);
    console.log(gameSeq);
    gameFlash(randbtn);
};
function checkAns(idx){
    // console.log("curr level :",level);
    // let idx=level-1;
    if(userSeq[idx]===gameSeq[idx]){
          if(level>highScore){
            highScore=level;
            localStorage.setItem("highScore",highScore);
           
        }
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
        
    }  else{
        h2.innerHTML=  `Game Over!<b>Your score was ${level}</b><br /> Your highest score is ${highScore}<br /> Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}
function btnPress() {
    // console.log(this)
    let btn=this;
   userFlash(btn);

   userColor=btn.getAttribute
("id");
userSeq.push(userColor);
//    console.log(userColor);
checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn"); // use querySelectorAll (not querySelector)
for (let btn of allBtns) { // declare 'btn' with let
    btn.addEventListener("click", btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}
