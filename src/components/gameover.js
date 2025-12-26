import * as PIXI from 'pixi.js'
import { gsap } from "gsap";
import { PixiPlugin } from "gsap/PixiPlugin";
import { createTEXT } from '../ObjectFunction';
import { getCookie } from './cookie';
gsap.registerPlugin(PixiPlugin);
PixiPlugin.registerPIXI(PIXI);
const loader = PIXI.Loader.shared
export default class gameover {
    constructor(game) {
        this.game = game
        this.app = game.app
        this.hasnewrecord = false
        this.createGameover()
    }
    createGameover() {
        this.gameoverContainer = new PIXI.Container('gameoverContainer')
        let texture = PIXI.Texture.from('gameoverimg')
        let gameover = new PIXI.Sprite(texture)
        this.gameover = gameover
        gameover.name = 'gameover'
        gameover.anchor.set(0.5)
        gameover.scale.set(0.5, 0.5)
        gameover.x = this.app.screen.width / 2
        gameover.y = this.app.screen.height / 2
        this.gameoverContainer.addChild(gameover)
        let bestscore = createTEXT('Best Score:0')
        this.bestscore = bestscore
        bestscore.name = 'bestscore'
        bestscore.anchor.set(0.5)
        bestscore.x = gameover.x
        bestscore.y = gameover.y - 130
        this.gameoverContainer.addChild(bestscore)
        bestscore.alpha = 0

        const newrecordstyle = new PIXI.TextStyle({
            fontFamily: 'Arial',
            fontSize: 60,
            fontStyle: 'italic',
            fontWeight: 'bold',
            fill: ['#c33fde', '#eb7a70'], // gradient
            stroke: '#4a1850',
            strokeThickness: 5,
            dropShadow: true,
            dropShadowColor: '#FFFFFF',
            dropShadowBlur: 4,
            dropShadowAngle: Math.PI / 6,
            dropShadowDistance: 6,
            lineJoin: 'round'
        });
        let newrecord = createTEXT('NEW RECORD!!!!', newrecordstyle)
        newrecord.name = 'newrecord'
        newrecord.anchor.set(0.5)
        newrecord.x = gameover.x
        newrecord.y = newrecord.height
        newrecord.gsap = gsap.to(newrecord, { pixi: { alpha: 0 }, duration: 1, repeat: -1, yoyo: true, paused: true })
        this.newrecord = newrecord

    }
    setNewRecord(boolean = true) {
        this.hasnewrecord = boolean
    }
    showNewRecord(boolean = true) {
        if (boolean) {
            this.gameoverContainer.addChild(this.newrecord)
            this.newrecord.gsap.play()
        } else {
            this.newrecord.parent ? this.gameoverContainer.removeChild(this.newrecord) : null
            this.newrecord.gsap.pause()
        }
    }
    setBestScore() {
        if (this.hasnewrecord) {
            this.showNewRecord()
            this.setNewRecord(false)
        }
        this.bestscore.text = `Best Score:${getCookie('BestScore')}`
    }
    showGameover(boolean = true) {
        let self = this
        if (boolean) {
            this.app.stage.foreground.addChild(self.gameoverContainer);
            this.bestscore.alpha = 0
            self.gameover.gsap = gsap.fromTo(self.gameover, { pixi: { scale: 0, rotation: 3600 } }, {
                pixi: { scale: 0.5, rotation: 0 }, duration: 0.5, onComplete: () => {
                    this.setBestScore()
                    self.bestscore.gsap = gsap.fromTo(self.bestscore, { pixi: { alpha: 0 } }, { pixi: { alpha: 1 }, duration: 1 })
                }
            })
        } else {
            // if (this.hasnewrecord) {
                this.showNewRecord(false)
                this.setNewRecord(false)
            // }
            self.gameoverContainer.parent.removeChild(self.gameoverContainer);

        }
    }
}