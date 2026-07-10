function generateWorkout(){



let workouts=[


"Push Ups - 3×15\nSquats - 4×20\nPlank - 60 sec",


"Burpees - 3×10\nLunges - 3×15\nMountain Climbers - 50",


"Pull Ups - 3×8\nPush Ups - 3×20\nLeg Raises - 3×15"


];



let random=

workouts[
Math.floor(
Math.random()*workouts.length
)

];



document.getElementById(
"result"
).innerHTML=

`

<h2>

YOUR WARRIOR MISSION

</h2>

<p>

${random.replace(/\n/g,"<br>")}

</p>


<h3>

Reward: +500 XP

</h3>

`;



}