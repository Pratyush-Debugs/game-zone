const decreasebtn=document.getElementById("decreasebtn");
const resetbtn=document.getElementById("resetbtn");
const increasebtn=document.getElementById("increasebtn");
const counterlbl=document.getElementById("counterlbl");

let count=0;

decreasebtn.onclick=function(){
    count--;
    counterlbl.textContent=count;
}
increasebtn.onclick=function(){
    count++;
    counterlbl.textContent=count;
}
resetbtn.onclick=function(){
    count=0;
    counterlbl.textContent=count;
}



// age_authenticater

const myage=document.getElementById("myage");
// const allow=document.getElementById("allow");
// const btn=document.getElementById("btn");
// const sub=document.getElementById("sub");

sub.onclick=function(){
    let age=myage.value;
    age=Number(age);
    if(age>=100){
       allow.textContent="You are too old enter the site";
   }
   else if(age<0){
      allow.textContent="Your age cannot be less than zero";
  }
  else if(age==0){
    allow.textContent="You cannot enter, you are just born!"
  }
    else if(age>=18){
        allow.textContent="You can enter the site";
    }
     else if(age<18){
        allow.textContent="You cannot enter the site";
    }

}


// dice roll

roll.onclick=function(){
    let answer=Math.floor(Math.random()*6)+1
    ans.textContent=answer;
}

// guess
start.onclick=function(){
    let no=Math.floor((Math.random()*100)+1)
    let guess;
    let attempts=0;
    let status=true;
    while(status){
        guess=window.prompt("Guess a number between 1 to 100");
        guess=Number(guess);
        if(isNaN(guess) || guess<1|| guess>100  ){
            window.alert("Please enter a valid number");
        }
        else {
            attempts++;
            if(no>guess){
                window.alert("The number is TOO SMALL");
            }
            else if(no<guess){
                window.alert("The number is TOO BIG");
            }
            else{
                window.alert(`CORRECT! Your guess is correct. You took ${attempts}  attempts`);
                status=false;
            }
        }
    }
}