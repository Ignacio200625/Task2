const lastDayOfClass = new Date(2026, 2, 15); 
 
setInterval(() => {
    const currentDate = new Date();
    const remainingTimeMs = lastDayOfClass - currentDate;
    const remainingSeconds = Math.floor(remainingTimeMs / 1000);
    
    console.log("Seconds remaining to the end of the course: " + remainingSeconds);
}, 1000); // run every 1000 ms (1 second)