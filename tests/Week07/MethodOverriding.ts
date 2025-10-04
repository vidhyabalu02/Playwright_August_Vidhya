class parentClass {

    phone(){
        console.log("Iphone 14 - Parent class")

    }

}

class childClass extends parentClass {
     phone(){
        console.log("Iphone 15 - child class")

        
    }


}

class grandchildClass extends childClass {

     phone(){

         console.log("Iphone 16 - grand child class")
    }

}

let gcobj = new grandchildClass()
gcobj.phone()