function startMission(){


document.getElementById(
"exerciseName"
).innerText="PUSH UPS";


}



function finishMission(){


let data =
JSON.parse(
localStorage.getItem(
"gladiatorData"
)
);



if(!data){

data={

xp:0,

level:1,

rank:"RECRUIT",

workouts:0,

streak:0

};

}



data.xp +=300;

data.workouts++;

data.streak++;



localStorage.setItem(

"gladiatorData",

JSON.stringify(data)

);



let popup =
document.getElementById(
"completePopup"
);


popup.classList.add(
"active"
);



setTimeout(()=>{


popup.classList.remove(
"active"
);


window.location.href=
"progress.html";


},2000);


}