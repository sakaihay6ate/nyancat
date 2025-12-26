import * as PIXI from 'pixi.js'
import { setText } from '../ObjectFunction';
const loader = PIXI.Loader.shared
export default class text {
    constructor(game) {
        this.game = game
        let app = game.app
        const style = new PIXI.TextStyle({
            fontFamily: 'Arial',
            fontSize: 36,
            fontStyle: 'italic',
            fontWeight: 'bold',
            fill: ['#ffffff', '#00ff99'], // gradient
            stroke: '#4a1850',
            strokeThickness: 5,
            dropShadow: true,
            dropShadowColor: '#000000',
            dropShadowBlur: 4,
            dropShadowAngle: Math.PI / 6,
            dropShadowDistance: 6,
            wordWrap: true,
            wordWrapWidth: 440,
            lineJoin: 'round'
        });
        let score = new PIXI.Text(`Score:0`, style)
        app.stage.foreground.addChild(score)
        score.x = 180
        this.score = score
        let level = new PIXI.Text(`LEVEL:1`, style)
        app.stage.foreground.addChild(level)
        this.level = level
        this.game.EEmitter.on('addScore',(score=1)=>{
            this.setScore(this.game.GameConfig.State.score + score)
        })
    }
    setScore(score) {
        this.game.GameConfig.State.score = score
        setText(this.score, `Score:${score}`)
        if (score > 0) {
            this.checkLevel(score)
        }else{
            setText(this.level, `LEVEL:1`)
        }
    }
    checkLevel(score) {
        let Level = Math.ceil(score * 0.1)
        if (this.game.GameConfig.State.level !== Level) {
            if(Level>this.game.GameConfig.State.level){
                this.game.EEmitter.emit('levelup')
            }
            setText(this.level, `LEVEL:${Level}`)
            this.game.GameConfig.State.level = Level
        }
    }
}