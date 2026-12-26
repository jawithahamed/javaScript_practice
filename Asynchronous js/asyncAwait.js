let newPromise = new Promise ((fullfilled,reject)=>{
    let data = false

    if(data){
        fullfilled("data is received")
    }
    else{
        //reject("data lose")
        throw new Error("error ocuured")
    }
})
 async function mess(){
try{
let message = await newPromise
console.log(message)
}
catch(error){
    console.log(error.message)
}
finally{
    console.log("end")
}
}
mess()
console.log("last ")