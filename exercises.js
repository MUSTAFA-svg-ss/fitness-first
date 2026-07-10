const exercises = [


{
name:"Push Ups",
muscle:"Chest",
difficulty:"Beginner",
equipment:"None",
xp:50,
description:
"A fundamental bodyweight movement for chest and upper body strength."
},


{
name:"Diamond Push Ups",
muscle:"Chest",
difficulty:"Intermediate",
equipment:"None",
xp:70,
description:
"Targets chest and triceps with a narrow hand position."
},


{
name:"Wide Push Ups",
muscle:"Chest",
difficulty:"Beginner",
equipment:"None",
xp:50,
description:
"Builds chest width and shoulder stability."
},



{
name:"Superman Hold",
muscle:"Back",
difficulty:"Beginner",
equipment:"None",
xp:40,
description:
"Strengthens lower back and improves posture."
},



{
name:"Pull Ups",
muscle:"Back",
difficulty:"Advanced",
equipment:"None",
xp:100,
description:
"One of the best exercises for back development."
},



{
name:"Pike Push Ups",
muscle:"Shoulders",
difficulty:"Intermediate",
equipment:"None",
xp:70,
description:
"Build shoulder strength using bodyweight."
},



{
name:"Bicep Curls",
muscle:"Arms",
difficulty:"Beginner",
equipment:"Dumbbells",
xp:50,
description:
"Develop arm strength and muscle."
},



{
name:"Plank",
muscle:"Core",
difficulty:"Beginner",
equipment:"None",
xp:50,
description:
"Improves core stability and endurance."
},



{
name:"Leg Raises",
muscle:"Core",
difficulty:"Intermediate",
equipment:"None",
xp:70,
description:
"Strengthens abdominal muscles."
},



{
name:"Squats",
muscle:"Legs",
difficulty:"Beginner",
equipment:"None",
xp:60,
description:
"Build powerful lower body strength."
},



{
name:"Jump Squats",
muscle:"Legs",
difficulty:"Intermediate",
equipment:"None",
xp:80,
description:
"Explosive movement for power and endurance."
},



{
name:"Burpees",
muscle:"Full Body",
difficulty:"Advanced",
equipment:"None",
xp:120,
description:
"High intensity full body conditioning exercise."
}



];





const container =
document.getElementById(
"exercise-container"
);



function displayExercises(list){


container.innerHTML="";


list.forEach(exercise=>{


container.innerHTML += `


<div class="exercise-card">


<h3>

${exercise.name}

</h3>


<span class="tag">

${exercise.muscle}

</span>


<span class="tag">

${exercise.difficulty}

</span>


<span class="tag">

${exercise.equipment}

</span>



<p>

${exercise.description}

</p>


<h4 class="xp">

+${exercise.xp} XP

</h4>


<button>

START

</button>


</div>


`;


});


}




displayExercises(exercises);






// SEARCH SYSTEM


function filterExercises(){


let search =
document.getElementById("search")
.value
.toLowerCase();



let muscle =
document.getElementById("muscle")
.value;



let difficulty =
document.getElementById("difficulty")
.value;



let equipment =
document.getElementById("equipment")
.value;



let filtered =
exercises.filter(ex=>{


return(

ex.name.toLowerCase()
.includes(search)

&&

(muscle==="all" ||
ex.muscle===muscle)


&&

(difficulty==="all" ||
ex.difficulty===difficulty)


&&

(equipment==="all" ||
ex.equipment===equipment)


);


});


displayExercises(filtered);


}





document.querySelectorAll(
"input,select"
)
.forEach(element=>{


element.addEventListener(
"input",
filterExercises
);


});