const numerosLoteria=(maximum,minimum)=>{

    let numerosLoteria=[]

    for(let i=0;i<5;i++){

    numerosLoteria[i]= Math.floor(Math.random()*maximum-minimum+1)+minimum
    
}

return numerosLoteria

}

console.log(numerosLoteria(99999,0))



