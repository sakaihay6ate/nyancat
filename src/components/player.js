import * as PIXI from 'pixi.js'
import { gsap } from "gsap";
import { PixiPlugin } from "gsap/PixiPlugin";
import { boxesIntersect, createTEXT } from '../ObjectFunction'
const loader = PIXI.Loader.shared
gsap.registerPlugin(PixiPlugin);
PixiPlugin.registerPIXI(PIXI);
export default class player {
  constructor(game) {
    this.game = game
    let app = game.app
    const frames = []
    for (let i = 0; i < 5; i++) {
      const val = i < 10 ? `0${i}` : i
      frames.push(PIXI.Texture.from(`nyan${val}`))
    }
    let nyancat = new PIXI.AnimatedSprite(frames)
    this.defaultskin = frames
    const gbnyanframes = []
    for (let i = 0; i < 15; i++) {
      const val = i < 10 ? `0${i}` : i
      gbnyanframes.push(PIXI.Texture.from(`gbnyan${val}`))
    }
    this.gbskin = gbnyanframes
    // nyancat.textures=gbnyanframes
    nyancat.anchor.set(0.5)
    nyancat.catRectangle = new PIXI.Graphics()
    nyancat.catRectangle.beginFill(0x00CC99)
    nyancat.catRectangle.drawRect(0, 0, 50, 50)
    nyancat.catRectangle.endFill();
    nyancat.catRectangle.x -= nyancat.catRectangle.width / 2
    nyancat.catRectangle.y -= nyancat.catRectangle.height / 2
    game.GameConfig.setting.objBound ? nyancat.catRectangle.alpha = 0.4 : nyancat.catRectangle.alpha = 0
    nyancat.addChild(nyancat.catRectangle)
    nyancat.scale.set(0.7, 0.7)
    app.stage.mainlayer.addChild(nyancat)
    nyancat.animationSpeed = 0.3
    nyancat.play()
    this.nyancat = nyancat
    this.resetNyan()
    game.EEmitter.on('changeShowBounds', (boolean) => { this.showBound(boolean) })
    game.EEmitter.on('getItem', (item) => {
      console.log(`getItem:${item.effect}`)
      this.setEffect(item.effect)
      item.parent.removeChild(item)
      item.gsap.kill()
    })
    game.EEmitter.on('levelup', () => {
      this.setEffect('levelup')
    })
    nyancat.lvUpEf = this.createLvUpEffect()
    nyancat.addChild(nyancat.lvUpEf)
  }
  changeSkin() {
    switch (this.nyancat.textures) {
      case this.defaultskin:
        this.nyancat.textures = this.gbskin
        break;
      default:
        this.nyancat.textures = this.defaultskin
    }
    this.nyancat.play()
  }
  createLvUpEffect() {
    let LvUpEf = createTEXT(` Lv Up!`)
    LvUpEf.alpha = 0
    LvUpEf.anchor.set(0.5)
    return LvUpEf
  }
  setEffect(effect) {
    switch (effect) {
      case 'invicible':
        this.game.soundController.playSound('aura2')
        if (!this.nyancat.effect.has(effect)) {
          this.nyancat.effect.add(effect)
          this.nyancat.invicible = true
          this.nyancat.EfGsap[effect] = (gsap.to(this.nyancat, {
            pixi: { alpha: 0.2 }, duration: 0.5, repeat: 9, yoyo: true, onComplete: () => {
              console.log(`invicible comp`)
              this.nyancat.effect.delete(effect)
            }
          }))
        } else {
          this.nyancat.EfGsap[effect].restart()
        }
        break;
      case 'Bomb':
        this.game.soundController.playSound('bomb')
        this.game.GlobalObj.enemy.killAni()
        this.game.GlobalObj.enemy.clearEnemy()
        break
      case 'oneScore':
        this.game.soundController.playSound('coin03')
        this.game.EEmitter.emit('addScore')
        break
      case 'levelup':
        this.game.soundController.playSound('levelup')
        if (this.nyancat.EfGsap[effect]) {
          this.nyancat.EfGsap[effect].kill()
        }
        this.nyancat.EfGsap[effect] = gsap.fromTo(this.nyancat.lvUpEf, { pixi: { alpha: 1, y: 0, scale: 1 } }, { pixi: { y: -100, alpha: 0, scale: 2 }, duration: 2, onComplete: () => { this.nyancat.EfGsap[effect].kill() } },)
        break
      default:
        console.warn(`undefined effect:${effect}`)
    }

  }

  showBound(boolean) {
    let value
    boolean ? value = 0.4 : value = 0
    this.nyancat.catRectangle.alpha = value
  }
  nyanGameOver() {
    if (this.nyancat.gsap) {
      this.nyancat.gsap.kill()
    }
    this.nyancat.gsap = gsap.to(this.nyancat, { pixi: { rotation: 3600, x: -50, y: -100 }, duration: 0.5 })
  }
  nyanLookup() {
    if (this.nyancat.flyup && !this.nyancat.lookup) {
      this.nyancat.lookup = true
      if (this.nyancat.gsap) {
        this.nyancat.gsap.kill()
      }
      this.nyancat.gsap = gsap.to(this.nyancat, { pixi: { rotation: "340_short" }, duration: 0.1 })
    } else if (!this.nyancat.flyup && this.nyancat.lookup) {
      this.nyancat.lookup = false
      if (this.nyancat.gsap) {
        this.nyancat.gsap.kill()
      }
      this.nyancat.gsap = gsap.to(this.nyancat, { pixi: { rotation: "10_short" }, duration: 0.1 })
    }
  }
  resetNyan() {
    let game = this.game
    this.nyancat.EfGsap = []
    this.nyancat.effect ? this.nyancat.effect.clear() : this.nyancat.effect = new Set()
    this.nyancat.y = game.GameConfig.State.nyanY
    this.nyancat.x = game.GameConfig.State.nyanX
    this.nyancat.flyup = false
    this.nyancat.lookup = false
    this.nyancat.graze = false
    this.nyancat.rotation = 0
  }
  checkNyanState(enemyArr, itemArr) {
    let nyan = this.nyancat.catRectangle
    let gameover = false
    this.nyanLookup()
    if (itemArr.length > 0) {
      itemArr.forEach(o => {
        if (o.parent) {
          if (boxesIntersect(nyan, o)) {
            this.game.EEmitter.emit('getItem', o)
          }
        }
      })
    }

    if (enemyArr.length > 0) {
      if (!this.nyancat.effect.has('invicible')) {
        enemyArr.some(o => {
          if (o.parent) {
            gameover = boxesIntersect(nyan, o.rectangle)
            return gameover
          }
        })
      }
      enemyArr.forEach(o => {
        if (o.parent) {
          if (!o.grazein) {
            o.grazein = boxesIntersect(this.nyancat, o.rectangle)
          } else if (!boxesIntersect(this.nyancat, o.rectangle)) {
            o.grazeout = true
          }
        }
      })
    }
    return gameover
  }
  NyanPosYadjust(value) {
    this.nyancat.y += value
  }
  setNyanFlyUp(boolean = true) {
    this.nyancat.flyup = boolean
  }
  setNyanPosY(y) {
    this.nyancat.y = y
  }
  getNyanFlyUp() {
    return this.nyancat.flyup
  }
  getNyanPosY() {
    return this.nyancat.y
  }
  getGraze() {
    return this.nyancat.graze
  }
}