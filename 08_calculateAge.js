function calculateAge(Birthday){

    let now = new Date()

    return Math.floor((now-Birthday)/1000/60/60/24/365)

}

let Birthday= new Date(2006,5,25)
console.log(calculateAge(Birthday))