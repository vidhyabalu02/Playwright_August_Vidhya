class methodoverloading{

ElementClick(locator:string):void
ElementClick(locator:string,forceclick:boolean):void


ElementClick(locator:string,forceclick?:boolean) {
    if(forceclick===true){
        console.log("Locator clicked ", locator)

    }else {
        console.log("Element Clicked", locator)
    }

}

}

let obj = new methodoverloading()
obj.ElementClick("New#id")