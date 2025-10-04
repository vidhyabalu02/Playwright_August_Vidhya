import test from '@playwright/test'
import {LoginPage}from '../Pages/loginpage'


test("Login Page",async({page})=>{


const lp= new LoginPage(page)


await lp.loadURL("http://leaftaps.com/opentaps/control/main")
await lp.loginData("democsr","crmsfa")
await lp.clickLogin()


//democsr , demoCSR2 ,Demosalesmanager



})