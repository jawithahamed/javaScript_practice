// fetch("https://fakestoreapi.com/users")
// .then((response)=>{
//     if(!response.ok){
//       throw new Error("data not found")
//     }
//   return response.json()
// })
// .then((response)=>{
//     console.log(response[0])
// })
// .catch((error)=>{
//     console.log(error.message)
// })


async function fetchAPI() {
    

try{
    let data = await fetch("https://fakestoreapi.com/user")
    if(!data.ok){
      throw new Error("data is not found")
    }
    let data2 = await data.json()
    console.log(data2)
}
catch(error){
    console.log(error.message)
}
}
fetchAPI()

