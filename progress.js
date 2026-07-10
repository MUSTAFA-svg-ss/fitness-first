let userData = {


xp:0,

level:1,

rank:"RECRUIT",

workouts:0,

streak:0,

achievements:[]


};




// LOAD DATA


if(localStorage.getItem("gladiatorData")){


userData =
JSON.parse(
localStorage.getItem("gladiatorData")
);


}





function saveData(){


localStorage.setItem(

"gladiatorData",

JSON.stringify(userData)

);


}





function calculateRank(){


if(userData.xp >= 5000){

return "TITAN";

}

else if(userData.xp >=3000){

return "GLADIATOR";

}

else if(userData.xp >=1500){

return "WARRIOR";

}

else if(userData.xp >=500){

return "FIGHTER";

}

else{


return "RECRUIT";


}


}





function updateLevel(){


userData.level =
Math.floor(userData.xp / 500)+1;


}





function addXP(amount){


userData.xp += amount;


updateLevel();


userData.rank =
calculateRank();



saveData();


updateUI();


checkAchievements();


}







function completeWorkout(){


addXP(300);


userData.workouts++;


userData.streak++;


saveData();



showPopup();



}





function updateUI(){


document.getElementById("rank")
.innerText =
userData.rank;



document.getElementById("level")
.innerText =
userData.level;



document.getElementById("xp")
.innerText =
userData.xp;



document.getElementById("workouts")
.innerText =
userData.workouts;



document.getElementById("streak")
.innerText =
userData.streak;




let progress =
(userData.xp % 1000)/10;



document.getElementById("xpBar")
.style.width =
progress+"%";



document.getElementById("xpText")
.innerText =
(userData.xp%1000)
+
" / 1000 XP";


}






function showPopup(){


let popup =
document.getElementById("popup");


popup.classList.add("active");



setTimeout(()=>{


popup.classList.remove("active");


},2000);


}




updateUI();