const elements =
document.querySelectorAll(
".training-card,.achievement,.mission-card"
);



window.addEventListener(
"scroll",
()=>{


elements.forEach(element=>{


let position =
element.getBoundingClientRect()
.top;



if(position <
window.innerHeight-100){


element.classList.add(
"show"
);


}



});


});