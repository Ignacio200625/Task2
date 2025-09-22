function tables(number){

    for(let i=0;i<10;i++){

        let resultado=i*number

        console.log(number+" * "+i+"= " +resultado)

    }

}

tables(4)

function tables(){

    for(let i=1;i<=10;i++){

        for(let j=0;j<=10;j++){

            let resultado=i*j

            console.log(i+" * "+j+" = "+resultado)

        }

        console.log("\n")

    }

}