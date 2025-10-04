export class browser {

    public browserType:string = "Chrome"
    public browserVersion:string = "3.47"
    private myPassword:string = "Newpass"

    browsertype() {
        console.log("browser: browserType", this.browserType)

    }

    protected browserversion() {
        console.log("browser: browser Version",this.browserVersion)

    }

    private password() {
        console.log("browser:My password is " , "******")
        console.log("browser:My password is " , this.myPassword)

    }

    callPrivate() {
        this.password()
    }
}