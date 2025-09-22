const nowDate = ()=>{

    let date = new Date()

    let years=String(date.getFullYear())

    let month=String(date.getMonth())

    let days= String(date.getDay())

    let hours=String(date.getHours())

    let minutes=String(date.getMinutes())

    let seconds=String(date.getSeconds())

    return `${years}-${month}-${days} ${hours}:${minutes}:${seconds}`
}

console.log(nowDate())