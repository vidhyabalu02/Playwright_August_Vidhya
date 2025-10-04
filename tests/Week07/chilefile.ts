import { browser } from "./Parentfile";

class chrome extends browser{

    launchBrowser() {
        console.log("Launching the browser")
        //Can access protected method inside subclass
        super.browserversion()
        //cannot access private method inside subclass
        //super.password()
        
        //Instead create a public method to call private methods
        super.callPrivate()

    }
}

let obj = new chrome()
obj.launchBrowser()
obj.browsertype()
obj.callPrivate()

//cannot access the private & protected class methods outside  directly with object
//obj.browserVersion()
//obj.password()