const achievements=[


{

name:"FIRST BLOOD",

icon:"🏆",

condition:
(data)=>data.workouts>=1

},


{

name:"UNBREAKABLE",

icon:"🔥",

condition:
(data)=>data.streak>=7

},


{

name:"WARRIOR RISING",

icon:"⚔",

condition:
(data)=>data.workouts>=50

},


{

name:"GLADIATOR",

icon:"🏛",

condition:
(data)=>data.level>=20

}


];






function checkAchievements(){


let box =
document.getElementById(
"achievementBox"
);



let data =
JSON.parse(
localStorage.getItem(
"gladiatorData"
)

);



box.innerHTML="";



achievements.forEach(item=>{


let unlocked =
item.condition(data);



box.innerHTML += `


<div class="achievement">


<h1>

${item.icon}

</h1>


<h3>

${item.name}

</h3>


<p>

${
unlocked ?
"UNLOCKED"
:
"LOCKED"
}

</p>



</div>


`;



});



}




checkAchievements();