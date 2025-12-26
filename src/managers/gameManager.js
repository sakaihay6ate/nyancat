import { createCookie, getCookie, setCookie } from "../components/cookie"
import { Loader } from 'pixi.js'
import { createInvisibleButton } from "../ObjectFunction"
import gameConfig from '../configs/gameconfig'
const loader = Loader.shared
let timeDelay = 0
let currentUpdate = null
let currentUpdateName = null
let textureloaded = false, soundsloaded = false
export default class gameManager {
    constructor(game) {
        this.game = game
        Object.values(game).forEach((o, i) => {
            this[Object.keys(game)[i]] = o
        })
        this.app.ticker.add(
            (offsettime) => {
                if (currentUpdate !== null)
                    currentUpdate(offsettime)
            }
        )
        game.EEmitter.on('textureloadingfinish', () => {
            textureloaded = true
        })
        game.EEmitter.on('soundsloadingfinish', () => {
            soundsloaded = true
        })
        game.EEmitter.on('updatechange', (updatename) => {
            currentUpdateName = updatename
            if (this[updatename] !== undefined) {
                console.log(updatename)
                currentUpdate = this[updatename].bind(this)
            } else {
                currentUpdate = null
                console.error(`${updatename} is undefined!`)
            }
        })
    }

    updateLoadingResources() {
        if (textureloaded && soundsloaded) {
            this.game.EEmitter.emit('updatechange', 'initGame')
            this.GlobalObj.nowloading.container.parent.removeChild(this.GlobalObj.nowloading.container)
        } else {
            console.log(`now loading...`)
        }
    }
    initGame() {
        if (this.testmode) {
            console.log(`===gameconfig===`)
            console.log(this.GameConfig)
            console.log(`===cookies===`)
            console.log(document.cookie)
            console.log(`===loader resources===`)
            console.log(loader.resources)
            console.log(`===sounds resources===`)
            console.log(this.soundController.sounds)
            console.log(`===GLobalObj===`)
            console.log(this.GlobalObj)
        }
        createCookie(this.testmode)
        this.app.stagebutton = createInvisibleButton(0, 0, this.app.screen.width, this.app.screen.height)
        this.app.stagebutton.mousedowngameover = false
        let testclick = false
        if (testclick) {
            this.app.stagebutton.on('pointerdown', () => {
                this.EEmitter.emit('levelup')
            })
        } else {
            this.app.stagebutton.on('pointerdown', () => {
                if (currentUpdateName == 'updateGameStart') {
                    this.GlobalObj.nyancat.setNyanFlyUp()
                } else if (currentUpdateName === 'updateWaitResetGame') {
                    this.app.stagebutton.mousedowngameover = true
                }
            })
            this.app.stagebutton.on('pointerup', () => {
                // if (currentUpdateName == 'updateWaitGameStart') {
                //     this.GlobalObj.gameDescription.showDescription(false)
                //     this.GlobalObj.options.showOptions(false)
                //     this.soundController.stopSound('zangyousenshi')
                //     this.soundController.playSound('nya_miku', true)
                //     this.soundController.playSound('decide18')
                //     this.GlobalObj.countdown.showCountDown()
                //     this.game.EEmitter.emit('updatechange', 'updateCountDownStart')
                // } else
                if (currentUpdateName === 'updateGameStart') {
                    this.GlobalObj.nyancat.setNyanFlyUp(false)
                } else if (currentUpdateName === 'updateWaitResetGame' && this.app.stagebutton.mousedowngameover) {
                    this.app.stagebutton.mousedowngameover = false
                    this.game.EEmitter.emit('updatechange', 'updateResetGame')
                }
            })
        }

        this.app.stage.mainlayer.addChild(this.app.stagebutton)
        this.game.soundController.playSound('zangyousenshi', true)
        // this.game.GlobalObj.options.showOptions()
        this.game.EEmitter.emit('updatechange', 'updateWaitGameStart')
    }
    updateWaitGameStart(offsettime) {
        // this.GlobalObj.gameDescription.patsShine(offsettime)
    }
    updateCountDownStart() {

    }
    updateGameStart(offsettime) {
        timeDelay += offsettime
        if (this.GlobalObj.nyancat.getNyanFlyUp() && this.GlobalObj.nyancat.getNyanPosY() > 55) {
            this.GlobalObj.nyancat.NyanPosYadjust(this.GameConfig.State.nyanSpeed * -1)
        } else if (!this.GlobalObj.nyancat.getNyanFlyUp()) {
            if (this.GlobalObj.nyancat.getNyanPosY() - 80 >= this.app.screen.height) {
                this.game.EEmitter.emit('updatechange', 'updateGameOver')
                this.soundController.playSound('incorrect2')
                this.soundController.playSound('out')
                this.soundController.stopSound('nya_miku')
            } else {
                this.GlobalObj.nyancat.NyanPosYadjust(this.GameConfig.State.nyanSpeed)
            }
        }
        if (this.GlobalObj.nyancat.checkNyanState(this.GlobalObj.enemy.enemyArr, this.GlobalObj.item.itemArr)) {
            this.soundController.playSound('don')
            this.soundController.stopSound('nya_miku')
            this.game.EEmitter.emit('updatechange', 'updateGameOver')
        } else {
            this.GlobalObj.item.updateCreateItem(offsettime)
            if (this.GlobalObj.enemy.updateCreateEnemy(timeDelay, 100 - this.GameConfig.State.level * 5)) {
                timeDelay = 0
            }
        }
    }
    updateGameOver() {
        this.GlobalObj.enemy.killAni()
        this.GlobalObj.item.killAni()
        timeDelay = 0
        if (this.GameConfig.State.score > Number(getCookie('BestScore'))) {
            this.soundController.playSound('gameoverbgm', true)
            this.GlobalObj.gameover.setNewRecord()
            this.game.EEmitter.emit('newrecord', this.GameConfig.State.score)
            setCookie('BestScore', this.GameConfig.State.score)
        } else {
            this.soundController.playSound('requiem', true)
        }
        this.game.EEmitter.emit('updatechange', 'updateGameOverStop')
    }
    updateGameOverStop(offsettime) {
        timeDelay += offsettime
        if (timeDelay >= 60) {
            this.GlobalObj.enemy.clearEnemy()
            this.GlobalObj.item.clearItem()
            if (!this.app.stagebutton.interactive) {
                this.app.stagebutton.interactive = true
            }
            this.GlobalObj.nyancat.nyanGameOver()
            this.GlobalObj.gameover.showGameover()
            this.app.stagebutton.interactive = false
            timeDelay = 0
            this.game.EEmitter.emit('updatechange', 'updateWaitResetGame')
        }
    }
    updateWaitResetGame(offsettime) {
        timeDelay += offsettime
        if (timeDelay >= 80 && !this.app.stagebutton.interactive) {
            this.app.stagebutton.interactive = true
        }
    }
    updateResetGame() {
        this.GameConfig.State = JSON.parse(JSON.stringify(gameConfig.State))
        // this.GlobalObj.gameDescription.showDescription()
        // this.GlobalObj.options.showOptions()
        this.GlobalObj.mainmenu.showMenu()
        this.GlobalObj.text.setScore(this.GameConfig.State.score)
        this.GlobalObj.nyancat.resetNyan()
        this.GlobalObj.gameover.showGameover(false)
        this.soundController.stopSound('requiem')
        this.soundController.stopSound('gameoverbgm')
        this.soundController.playSound('zangyousenshi', true)
        timeDelay = 0
        this.game.EEmitter.emit('updatechange', 'updateWaitGameStart')
    }
}
