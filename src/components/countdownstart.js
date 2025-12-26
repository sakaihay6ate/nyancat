import { createContainer, createTEXT, randomColor } from "../ObjectFunction"
import * as PIXI from 'pixi.js'
import { gsap } from "gsap";
import { PixiPlugin } from "gsap/PixiPlugin";
gsap.registerPlugin(PixiPlugin);
PixiPlugin.registerPIXI(PIXI);
export default class countdownstart {
    constructor(game) {
        this.game = game
        Object.values(game).forEach((o, i) => {
            this[Object.keys(game)[i]] = o
        })
        this.countdownContainer = this.createCountDown()
    }
    showCountDown(boolean = true) {
        this.soundController.playSound('ready')
        this.app.stage.foreground.addChild(this.countdownContainer)
        this.animation = gsap.fromTo(this.ready, { pixi: { scale: 2, alpha: 1 } }, { pixi: { scale: 0.3, alpha: 0 }, duration: 2 })
            .then(
                () => {
                    this.soundController.playSound('go')
                    this.EEmitter.emit('updatechange', 'updateGameStart')
                    gsap.fromTo(this.go, { pixi: { alpha: 1, x: this.app.screen.width / 2 } }, { pixi: { x: this.app.screen.width + 100, alpha: 0.5 }, duration: 0.5 })
                })

    }
    createCountDown() {
        let container = createContainer()
        const Style = new PIXI.TextStyle({
            fontFamily: 'Arial',
            dropShadow: true,
            dropShadowAlpha: 0.8,
            dropShadowAngle: 2.1,
            dropShadowBlur: 4,
            dropShadowColor: "0x111111",
            dropShadowDistance: 10,
            fill: [randomColor()],
            stroke: '#004620',
            fontSize: 60,
            fontWeight: "lighter",
            lineJoin: "round",
            strokeThickness: 5
        });
        let ready = this.ready = createTEXT('READY...', Style)
        ready.anchor.set(0.5)
        ready.x = this.app.screen.width / 2
        ready.y = this.app.screen.height / 2
        let go = this.go = createTEXT('GO!', Style)
        go.anchor.set(0.5)
        go.x = this.app.screen.width / 2
        go.y = this.app.screen.height / 2
        go.alpha = 0
        container.addChild(ready)
        container.addChild(go)
        return container
    }
}