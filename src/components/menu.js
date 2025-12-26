import { createContainer, createTEXT } from "../ObjectFunction";

export default class menu {
    constructor(game) {
        Object.values(game).forEach((o, i) => {
            this[Object.keys(game)[i]] = o
        })
        const buttonPos = { x: this.app.screen.width / 2, y: 180 }
        this.container = createContainer('menu')
        this.button = {
            START: createTEXT('START GAME'),
            CHANGE: createTEXT(`CHANGE`),
            OPTIONS: createTEXT('OPTIONS'),
            HELP: createTEXT('HELP'),
        }
        const offset = 80
        Object.values(this.button).forEach((o, i) => {
            this[`set${Object.keys(this.button)[i]}`](o)
            o.style.fontSize = 40
            o.position.set(buttonPos.x, buttonPos.y + offset * i)
            this.container.addChild(o)
        })
        this.layer.foreground.addChild(this.container)
    }
    showMenu(boolean = true) {
        boolean ? this.layer.foreground.addChild(this.container) : this.container.parent.removeChild(this.container)
    }
    setSTART(button) {
        button.interactive = true
        button.on('pointerup', () => {
            this.soundController.stopSound('zangyousenshi')
            this.soundController.playSound('nya_miku', true)
            this.soundController.playSound('decide18')
            this.showMenu(false)
            this.GlobalObj.countdown.showCountDown()
            this.EEmitter.emit('updatechange', 'updateCountDownStart')
        })
    }
    setCHANGE(button) {
        button.interactive = true
        button.on('pointerup', () => {
            this.soundController.playSound('buttonsound01')
            this.GlobalObj.nyancat.changeSkin()
            console.log(`click change`)
        })
    }
    setOPTIONS(button) {
        button.interactive = true
        button.on('pointerup', () => {
            this.soundController.playSound('buttonsound01')
            this.showMenu(false)
            this.GlobalObj.options.showOptions()
        })
    }
    setHELP(button) {
        button.interactive = true
        button.on('pointerup', () => {
            this.soundController.playSound('buttonsound01')
            this.showMenu(false)
            this.GlobalObj.gameDescription.showDescription(true)
        })
    }
}