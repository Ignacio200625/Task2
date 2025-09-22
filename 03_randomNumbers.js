//Math.floor(Math.random()*(max-min+1)+min)

const numerosRandom=(maximum,minimum)=>{

    for(let i=0;i<10;i++){

    console.log(Math.floor(Math.random()*maximum-minimum+1)+minimum)

}

}

numerosRandom(9999,0)
console.log("----------")
numerosRandom(40,10)
console.log("----------")
numerosRandom(90,18)
console.log("----------")
numerosRandom(2020,1980)