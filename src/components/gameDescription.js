import * as PIXI from 'pixi.js'
import { createMask, createTEXT, randomColor } from '../ObjectFunction'
const loader = PIXI.Loader.shared
export default class gameDescription {
    constructor(game) {
        this.game = game
        let app = game.app
        let GlobalObj = this.game.GlobalObj
        const gameDescription = new PIXI.Container('gameDescription')
        let texture = PIXI.Texture.from('meteorite')
        const meteorite = new PIXI.Sprite(texture)
        meteorite.scale.set(0.5, 0.5)
        meteorite.anchor.set(0.5)
        meteorite.x = app.screen.width / 2
        meteorite.y = app.screen.height / 2
        gameDescription.addChild(meteorite)
        gameDescription.addChild(this.mask = createMask(0, 0, this.game.app.screen.width, this.game.app.screen.height))
        this.mask.interactive = true
        this.mask.on('pointerup', () => {
            this.game.GlobalObj.mainmenu.showMenu()
            this.showDescription(false)
        })


        let itsu = createTEXT('PLAYER')
        itsu.anchor.set(0.5)
        itsu.style.fontSize = 18
        itsu.x = GlobalObj.nyancat.nyancat.x + 10
        itsu.y = GlobalObj.nyancat['nyancat'].y + GlobalObj.nyancat.nyancat.height
        gameDescription.addChild(itsu)

        let score = createTEXT('now level      now score')
        gameDescription.addChild(score)
        score.y = GlobalObj.text['score'].y + 30

        let enemy = createTEXT('ENEMY')
        gameDescription.addChild(enemy)
        enemy.x = app.screen.width / 2
        enemy.y = app.screen.height / 2

        let howtoplayStyle = new PIXI.TextStyle({
            fontFamily: 'Arial',
            dropShadow: true,
            dropShadowAlpha: 0.8,
            dropShadowAngle: 2.1,
            dropShadowBlur: 4,
            dropShadowColor: "0x111111",
            dropShadowDistance: 10,
            fill: ['#ffffff'],
            stroke: '#004620',
            fontSize: 18,
            fontWeight: "lighter",
            lineJoin: "round",
            strokeThickness: 12
        });

        let howtoplay = createTEXT('按住滑鼠左鍵上升\n放開滑鼠左鍵下降\n控制彩虹貓閃避敵人', howtoplayStyle)
        gameDescription.addChild(howtoplay)
        howtoplay.y = app.screen.height / 2 + 120

        // let pressanywheretostart = createTEXT('PRESS ANYWHERE TO START')
        // pressanywheretostart.anchor.set(0.5)
        // pressanywheretostart.x = app.screen.width / 2
        // pressanywheretostart.y = app.screen.height / 2 + 150
        // pressanywheretostart.name = 'pressanywheretostart'
        // pressanywheretostart.alphaflg = true
        // gameDescription.addChild(pressanywheretostart)

        let thanks = createTEXT(`thanks:魔王魂,TAM Music Factory,甘茶の音楽工房,効果音ラボ,音人　etc`)
        thanks.style.fontSize = 12
        thanks.y = app.screen.height - thanks.height
        gameDescription.addChild(thanks)
        const bestscorestyle = new PIXI.TextStyle({
            fontFamily: 'Arial',
            fontSize: 50,
            fontStyle: 'italic',
            fontWeight: 'bold',
            fill: ['#c33fde', randomColor()], // gradient
            stroke: '#4a1850',
            strokeThickness: 5,
            dropShadow: true,
            dropShadowColor: '#FFFFFF',
            dropShadowBlur: 4,
            dropShadowAngle: Math.PI / 6,
            dropShadowDistance: 6,
            lineJoin: 'round'
        });
        // let bestScore = createTEXT(`BestScore:${getCookie('BestScore')}`, bestscorestyle)
        // bestScore.anchor.set(0.5)
        // bestScore.x = this.game.app.screen.width / 2 + 20
        // bestScore.y = bestScore.height / 2

        // this.game.EEmitter.on('newrecord', (newrecord) => {
        //     setText(bestScore,`BestScore:${newrecord}`)
        // })
        // gameDescription.addChild(bestScore)
        this.gameDescription = gameDescription
    }
    showDescription(boolean = true) {
        if (boolean) {
            this.game.layer.foreground.addChild(this.gameDescription);
        } else {
            this.gameDescription.parent.removeChild(this.gameDescription);
        }
    }
    patsShine(offsettime) {
        let pats = this.gameDescription.getChildByName('pressanywheretostart')
        if (pats.alphaflg) {
            pats.alpha -= 0.01
            if (pats.alpha <= 0) {
                pats.alphaflg = false
            }
        } else {
            pats.alpha += 0.025
            if (pats.alpha >= 1) {
                pats.alphaflg = true
            }
        }
    }

}