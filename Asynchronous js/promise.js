 let newPromise = new Promise((resolve,reject)=>{

    let dataReceived = true;

    if(dataReceived){
        resolve("data is received")
    }
    else{
        reject("data is rejected")
    }

 })

 newPromise.then(console.log).catch(console.log);