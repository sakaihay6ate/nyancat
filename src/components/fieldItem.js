import { createContainer, createTEXT } from "../ObjectFunction"
import * as PIXI from 'pixi.js'
import { gsap } from "gsap";
import { PixiPlugin } from "gsap/PixiPlugin";
gsap.registerPlugin(PixiPlugin);
PixiPlugin.registerPIXI(PIXI);
export default class fieldItem {
    constructor(game) {
        this.game = game
        this.timer = 0
        Object.values(game).forEach((o, i) => {
            this[Object.keys(game)[i]] = o
        })
        this.itemArr = []
        this.EEmitter.on('createItem', () => {
            let randomValue = Math.floor(Math.random() * 100)
            switch (true) {
                case randomValue <= 20:
                    return this.itemArr.push(this.createInvincibleItem())
                case randomValue <= 40:
                    return this.itemArr.push(this.createBomb())
                default:
                    this.itemArr.push(this.createOneScore())
            }
        })
        this.container = createContainer('itemcontainer')
        this.app.stage.mainlayer.addChild(this.container)
    }
    killAni() {
        this.itemArr.forEach(o => {
            o.gsap.kill()
        })
    }
    clearItem() {
        this.itemArr.forEach(o => {
            if (o.parent) {
                o.parent.removeChild(o)
            }
        })
        this.itemArr = []
    }
    createItem(config) {
        let item = createTEXT(config.name)
        item.position.set(config.pos.x, config.pos.y)
        item.effect = config.effect
        item.gsap = gsap.to(item, {
            pixi: { x: -10 }, duration: 10, onComplete: () => {
                if (item.parent) {
                    item.parent.removeChild(item)
                    item.gsap.kill()
                }
            }
        })
        this.container.addChild(item)
        return item
    }
    createOneScore() {
        let randomy = Math.random() * (this.app.screen.height - 20)
        let config = {
            name: '+1',
            effect: 'oneScore',
            pos: { x: this.app.screen.width, y: randomy }
        }
        return this.createItem(config)
    }
    createBomb() {
        let randomy = Math.random() * (this.app.screen.height - 40)
        let config = {
            name: 'Bomb',
            effect: 'Bomb',
            pos: { x: this.app.screen.width, y: randomy }
        }
        return this.createItem(config)
    }
    createInvincibleItem() {
        let randomy = Math.random() * (this.app.screen.height - 50)
        let config = {
            name: '無敵',
            effect: 'invicible',
            pos: { x: this.app.screen.width, y: randomy }
        }
        return this.createItem(config)

    }
    updateCreateItem(offsetTime) {
        this.timer += offsetTime
        if (this.timer >= 300) {
            this.EEmitter.emit('createItem')
            this.timer = 0
        }
    }
}