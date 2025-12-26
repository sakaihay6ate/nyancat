import { Graphics } from "pixi.js";
import { createContainer, createTEXT } from "../ObjectFunction";

export default class nowloading{
    constructor(app){
        let loadingcontainer=this.container=createContainer('loadingcontainer')
        let bg=new Graphics()
        bg.beginFill(0x000000)
        bg.drawRect(0, 0, app.screen.width,app.screen.height)
        bg.endFill()
        let loadingText=createTEXT(`Now Loading...`)
        loadingText.style.fontSize=80
        loadingText.anchor.set(0.5)
        loadingText.x=app.screen.width/2
        loadingText.y=app.screen.height/2
        loadingcontainer.addChild(bg)
        loadingcontainer.addChild(loadingText)
        app.stage.stage.addChild(loadingcontainer)
    }
}