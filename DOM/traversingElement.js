
//Parent
 
function start(){

    
    let parent1 = document.querySelector(".child1")
    console.log(parent1.parentElement)
    console.log(parent1.parentNode)
    
    let parent2 = document.querySelector("html")
    console.log(parent2.parentElement);
    console.log(parent2.parentNode);
} 

function run(){
    let childd = document.querySelector(".parent")
    console.log(childd.childElementCount)
    console.log(childd.firstElementChild)
    console.log(childd.firstChild)
    console.log(childd.lastElementChild)
    console.log(childd.lastChild)
    console.log(childd.children)
    console.log(childd.childNodes)

}

//sibling

let child1 = document.querySelector(".child1")
console.log(child1.nextSibling)
console.log(child1.nextElementSibling)
console.log(child1.previousElementSibling)
console.log(child1.previousSibling)