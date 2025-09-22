function differenceBetweenDates(Date1,Date2){

    if(Date1>Date2){

        return Math.floor((Date1-Date2)/1000/60/60/24)

    }else{

        return Math.floor((Date2-Date1)/1000/60/60/24)

    }

}

let date1= new Date()

let date2= new Date(2025,0,26)


console.log(differenceBetweenDates(date1,date2))