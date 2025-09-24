const lastDayOfClass = new Date(2026, 2, 15); 
const outDiv= document.getElementById("output")
const button = document.getElementById("stop")
let interval =setInterval(() => {
    let date = new Date()
    const currentDate = new Date();
    const remainingTimeMs = lastDayOfClass - currentDate;
    const remainingSeconds = Math.floor(remainingTimeMs / 1000);
    console.log("Date: "+date)
    outDiv.innerHTML += `<p>Date: ${date}</p>`
    console.log("Seconds remaining to the end of the course: " + remainingSeconds);
}, 1000); // run every 1000 ms (1 second)


button.addEventListener("click", () =>{
clearInterval(interval)
})
