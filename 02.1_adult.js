let bandera=false

let age=undefined

while(!bandera){

let input=prompt("How old are you?\n")
age=Number(input)

if(age<18){

    alert("Your are a minor")

}else{

    if(isNaN(age)){

        alert("That is not a valid age")

    }else{

        bandera=true

    }

}

}