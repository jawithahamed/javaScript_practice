//  let newPromise = new Promise((resolve,reject)=>{

//     let dataReceived = true;

//     if(dataReceived){
//         resolve("data is received")
//     }
//     else{
//         reject("data is rejected")
//     }

//  })

//  newPromise.then((mes)=>{
//     console.log("success : "+mes)
//  }).catch((err)=>{
//     console.log("failure : "+err)
//  }).finally(()=>{
//     console.log("end")
//  });


let funtionProfile = new Promise((successCallback,errorCallback)=>{
    let data = true

    if(data){
        successCallback("data received")
    }
    else{
        errorCallback("data not received")
    }
})
funtionProfile.then((message)=>{
    console.log("success : "+message)
     return "nextmessage : " +message
}).then((nextMsg)=>{
    console.log(nextMsg)
})
.catch(
(error)=>{
    console.log("failure : "+error)
})