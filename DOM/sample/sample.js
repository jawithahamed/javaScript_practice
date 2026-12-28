function Add(){
let create = document.createElement("li")

console.log(create)
let input =document.querySelector("#input")
create.textContent=input.value

let orderlist =document.querySelector("ol")

orderlist.append(create) //we can add element node and text node

//orderlist.appendChild(create) //here we can only element node
//orderlist.insertBefore(create,orderlist.children[0])

//orderlist.replaceChild(create,orderlist.children[0])

//orderlist.remove(create)
//orderlist.removeChild(orderlist.children[0])
//orderlist.prepend(create)
create.style.color="violet"
create.style.textShadow="0px 0px 2px red"

}