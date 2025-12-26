import * as PIXI from 'pixi.js'
import { createContainer, createSprite, createTEXT } from '../ObjectFunction'
import { gsap } from "gsap";
import { PixiPlugin } from "gsap/PixiPlugin";
gsap.registerPlugin(PixiPlugin);
PixiPlugin.registerPIXI(PIXI);
export default class enemy {
    constructor(game) {
        this.game = game
        this.timeDelay = 0
        this.enemyArr = []
        this.enemySpGsap = []
        this.container = createContainer('enemycontainer')
        this.game.app.stage.mainlayer.addChild(this.container)
    }
    clearEnemy() {
        this.enemyArr.forEach((o) => {
            if (o.parent) {
                o.parent.removeChild(o)
            }
        })
        this.enemyArr = []
    }
    killAni() {
        this.enemyArr.forEach(o => {
            o.gsap.kill()
        })
        this.enemySpGsap.forEach(o => {
            o.kill()
        })
        this.enemySpGsap = []
    }
    createGrazeEffect() {
        let grazeEf = createTEXT(`GRAZE!`)
        grazeEf.gsap = gsap.to(grazeEf, { pixi: { y: -100, alpha: 0 }, duration: 2, onComplete: () => { grazeEf.gsap.kill() } },)
        return grazeEf
    }
    createEnemy(enemyconfig) {
        let GameConfig = this.game.GameConfig
        let app = this.game.app
        let maxDuration = GameConfig.State.initDuration - (GameConfig.State.level * 0.15)
        maxDuration = maxDuration >= 3 ? maxDuration : 3
        let foe = createSprite(enemyconfig.config)
        this.enemyArr.push(foe)
        foe.index = this.enemyArr.length - 1
        foe.grazein = false
        foe.grazeout = false
        foe.getbonus = false
        this.container.addChild(foe)
        let ease = enemyconfig.ease ? enemyconfig.ease : 'none'
        foe.gsap = gsap.to(foe, {
            pixi: { x: -60, y: enemyconfig.GoalY },
            duration: gsap.utils.random(3, maxDuration, 0.3), ease: ease, onComplete: () => {
                if (foe.parent) {
                    foe.parent.removeChild(foe)
                    this.game.GlobalObj.text.setScore(GameConfig.State.score + 1)
                    foe.gsap.kill()
                }
            }, onUpdate: () => {
                if (foe.grazeout && !foe.getbonus) {
                    foe.getbonus = true
                    foe.addChild(this.createGrazeEffect())
                    this.game.GlobalObj.text.setScore(GameConfig.State.score + 2)
                }
            }
        })
        return foe
    }
    createRandomMeteorite() {
        let GameConfig = this.game.GameConfig
        let app = this.game.app
        let randomScale = Math.random() * (GameConfig.State.level * 0.1) + 0.4
        randomScale = randomScale <= 1 ? randomScale : 1
        let randomInitY = Math.random() * app.screen.height
        let randomGoalY = Math.random() * app.screen.height

        let config = {
            texture: new PIXI.Texture.from('meteorite'),
            name: 'meteorite',
            scale: randomScale,
            pos: { x: app.screen.width, y: randomInitY },
            anchor: 0.5,
            collision: true,
            collisionconfig: {
                width: -180,
                height: -100,
                x: 70,
                y: -20,
                objBound: GameConfig.setting.objBound
            }
        }
        let enemyConfig = {
            randomScale: randomScale,
            randomInitY: randomInitY,
            GoalY: randomGoalY,
            config: config
        }
        let foe = this.createEnemy(enemyConfig)
    }
    createRandomUnicorn() {//上下移動
        let GameConfig = this.game.GameConfig
        let app = this.game.app
        let randomScale = Math.random() * (GameConfig.State.level * 0.1) + 1
        randomScale = randomScale <= 1.2 ? randomScale : 1.2
        let randomInitY = Math.random() * app.screen.height
        let randomGoalY = Math.random() * app.screen.height
        let config = {
            texture: new PIXI.Texture.from('unicorn'),
            name: 'unicorn',
            scale: randomScale,
            pos: { x: app.screen.width, y: randomInitY },
            anchor: 0.5,
            collision: true,
            collisionconfig: {
                width: -50,
                height: -50,
                x: 0,
                y: 0,
                objBound: GameConfig.setting.objBound
            }
        }
        let enemyConfig = {
            randomScale: randomScale,
            randomInitY: randomInitY,
            GoalY: randomGoalY,
            config: config
        }
        let foe = this.createEnemy(enemyConfig)
        this.enemySpGsap.push(gsap.to(foe, { pixi: { y: foe.y + 100 }, duration: 0.5, repeat: -1, yoyo: true }))
    }
    createRandomCyaegha() {//往左中移動
        let GameConfig = this.game.GameConfig
        let app = this.game.app
        let randomScale = Math.random() * (GameConfig.State.level * 0.1) + 1
        randomScale = randomScale <= 1.2 ? randomScale : 1.2
        let randomInitY = Math.random() * app.screen.height
        let randomGoalY = app.screen.height / 2
        let config = {
            texture: new PIXI.Texture.from('cyaegha'),
            name: 'cyaegha',
            scale: randomScale,
            pos: { x: app.screen.width, y: randomInitY },
            anchor: 0.5,
            collision: true,
            collisionconfig: {
                width: -60,
                height: -60,
                x: 0,
                y: 0,
                objBound: GameConfig.setting.objBound
            }
        }
        let enemyConfig = {
            randomScale: randomScale,
            randomInitY: randomInitY,
            GoalY: randomGoalY,
            config: config
        }
        let foe = this.createEnemy(enemyConfig)
    }
    createRandomBehemoth() {//直線衝刺
        let GameConfig = this.game.GameConfig
        let app = this.game.app
        let randomScale = Math.random() * (GameConfig.State.level * 0.1) + 1
        randomScale = randomScale <= 1.2 ? randomScale : 1.2
        let randomInitY = Math.random() * app.screen.height
        let randomGoalY = randomInitY
        let config = {
            texture: new PIXI.Texture.from('behemoth'),
            name: 'behemoth',
            scale: randomScale,
            pos: { x: app.screen.width, y: randomInitY },
            anchor: 0.5,
            collision: true,
            collisionconfig: {
                width: -60,
                height: -90,
                x: 0,
                y: 0,
                objBound: GameConfig.setting.objBound
            }
        }
        let enemyConfig = {
            randomScale: randomScale,
            randomInitY: randomInitY,
            GoalY: randomGoalY,
            ease: 'circ.in',
            config: config
        }
        let foe = this.createEnemy(enemyConfig)
    }

    updateCreateEnemy(timeDelay, trigger = 100) {
        trigger = trigger < this.game.GameConfig.State.minEnemyDuration ? this.game.GameConfig.State.minEnemyDuration : trigger
        if (timeDelay >= trigger) {
            let randomValue = Math.floor(Math.random() * 100)
            switch (true) {
                case randomValue <= 10:
                    this.createRandomCyaegha()
                    break
                case randomValue <= 20:
                    this.createRandomUnicorn()
                    break
                case randomValue <= 30:
                    this.createRandomBehemoth()
                    break
                default:
                    this.createRandomMeteorite()
            }
            return true
        }
    }

}