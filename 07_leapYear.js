function leapYear(Year){

    if(Year%400==0 || Year%4==0 && Year%100!=0){

        return true

    }else{

        return false

    }

}

console.log(leapYear(2024))