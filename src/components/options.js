
import { createContainer, createMask, createTEXT, setText } from "../ObjectFunction"
import { getCookie, setCookie } from "./cookie"

export default class options {
    constructor(game) {
        Object.values(game).forEach((o, i) => {
            this[Object.keys(game)[i]] = o
        })
        this.optionContainer = createContainer('optionContainer')
        this.optionContainer.addChild(this.mask = createMask(0, 0, this.app.screen.width, this.app.screen.height))
        this.mask.interactive = true
        this.mask.on('pointerup', () => {
            this.GlobalObj.mainmenu.showMenu()
            this.showOptions(false)
        })
        const buttonPos = { x: this.app.screen.width / 2, y: 180 }
        const offset = 80
        this.button = {
            Sound: createTEXT(`sound:${this.GameConfig.setting.sound ? 'on' : 'off'}`),
            Bounds: createTEXT(`showBounds:${this.GameConfig.setting.objBound ? 'on' : 'off'}`),
            ClearRecord:createTEXT(`Clear Best Score:${getCookie('BestScore')}`),
        }
        Object.values(this.button).forEach((o, i) => {
            this[`create${Object.keys(this.button)[i]}Option`](o)
            o.style.fontSize = 40
            o.position.set(buttonPos.x, buttonPos.y + offset * i)
            this.optionContainer.addChild(o)
        })
    }
    showOptions(boolean = true) {
        boolean ? this.app.stage.foreground.addChild(this.optionContainer) : this.optionContainer.parent.removeChild(this.optionContainer)
    }
    createSoundOption(soundText) {
        let soundcookie = getCookie('sound')
        if (soundcookie !== undefined) {
            soundcookie == 'true' ? this.GameConfig.setting.sound = true : this.GameConfig.setting.sound = false
        } else {
            console.warn(`soundcookie=undefined`)
            setCookie('sound', this.GameConfig.setting.sound)
        }
        let optionContainer = this.optionContainer
        setText(soundText, `sound:${this.GameConfig.setting.sound ? 'on' : 'off'}`)
        this.soundController.muteAllSound(!this.GameConfig.setting.sound)
        soundText.interactive = true
        soundText.on('click', () => {
            this.soundController.playSound('buttonsound01')
            this.GameConfig.setting.sound = !this.GameConfig.setting.sound
            setCookie('sound', this.GameConfig.setting.sound)
            this.soundController.muteAllSound(!this.GameConfig.setting.sound)
            soundText.text = `sound:${this.GameConfig.setting.sound ? 'on' : 'off'}`
        })
    }
    createBoundsOption(boundText) {
        let optionContainer = this.optionContainer
        let boundcookie = getCookie('objBound')
        if (boundcookie !== undefined) {
            boundcookie == 'true' ? this.GameConfig.setting.objBound = true : this.GameConfig.setting.objBound = false
        } else {
            console.warn(`boundcookie=undefined`)
            setCookie('objBound', this.GameConfig.setting.objBound)
        }
        setText(boundText, `showBounds:${this.GameConfig.setting.objBound ? 'on' : 'off'}`)
        boundText.interactive = true
        boundText.on('click', () => {
            this.soundController.playSound('buttonsound01')

            this.GameConfig.setting.objBound = !this.GameConfig.setting.objBound
            setCookie('objBound', this.GameConfig.setting.objBound)
            boundText.text = `showBounds:${this.GameConfig.setting.objBound ? 'on' : 'off'}`
            this.EEmitter.emit('changeShowBounds', this.GameConfig.setting.objBound)
        })
    }
    createClearRecordOption(clearText) {
        clearText.style.fill = '#199BE3'
        clearText.interactive = true
        this.EEmitter.on('newrecord', (BestScore)=>{
            setText(clearText,`Clear Best Score:${BestScore}`)

        })
        clearText.on('click', () => {
            this.soundController.playSound('buttonsound01')
            this.EEmitter.emit('newrecord', 0)
            setCookie('BestScore', 0)
            setText(clearText,`Clear Best Score:${getCookie('BestScore')}`)
        })
    }
}