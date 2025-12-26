import { Application } from 'pixi.js'
import gameconfig from './configs/gameconfigs'
import resources from './configs/resources'
import gameover from './components/gameover'
import background from './components/background';
import player from './components/player';
import text from './components/text';
import gameDescription from './components/gameDescription';
import enemy from './components/enemy';
import soundControl from './managers/soundController';
import options from './components/options';
import * as EventEmitter from 'eventemitter3'
import resourcesloader from './managers/resourcesloader';
import gameManager from './managers/gameManager';
import fieldItem from './components/fielditem';
import countdownstart from './components/countdownstart';
import { createContainer } from './ObjectFunction';
import nowloading from './components/nowloading';
import menu from './components/menu';
const testmode = true
let GameConfig = JSON.parse(JSON.stringify(gameconfig))
const app = new Application({
  width: GameConfig.gameView.width,
  height: GameConfig.gameView.height,
})
app.stage.background = createContainer('background')
app.stage.mainlayer = createContainer('mainlayer')
app.stage.foreground = createContainer('foreground')
app.stage.stage = createContainer('stage')
app.stage.addChild(app.stage.background)
app.stage.addChild(app.stage.mainlayer)
app.stage.addChild(app.stage.foreground)
app.stage.addChild(app.stage.stage)
let currentUpdate = null
app.ticker.add((offsettime) => {
  if (currentUpdate !== null)
    currentUpdate(offsettime)
})
const EE = new EventEmitter()
const GlobalObj = {}
const soundController = new soundControl(resources.sounds, EE)
const resourcesLoader = new resourcesloader(resources.texture, EE)
const loading = new nowloading(app)
initWeb()
function initWeb() {
  document.title = 'nyaaaaaaann Cat'
  initPIXI()
}
function initPIXI() {
  document.getElementById('root').appendChild(app.view)
  let game = {
    app: app,
    GameConfig: GameConfig,
    GlobalObj: GlobalObj,
    soundController: soundController,
    EEmitter: EE,
    layer: app.stage,
    testmode: testmode,
  }
  GlobalObj.gameMgr = new gameManager(game)
  EE.on('textureloadingfinish', () => {
    GlobalObj.nowloading = loading
    GlobalObj.background = new background(game)
    GlobalObj.options = new options(game)
    GlobalObj.nyancat = new player(game)
    GlobalObj.gameover = new gameover(game)
    GlobalObj.enemy = new enemy(game)
    GlobalObj.item = new fieldItem(game)
    GlobalObj.text = new text(game)
    GlobalObj.gameDescription = new gameDescription(game)
    GlobalObj.mainmenu = new menu(game)
    GlobalObj.countdown = new countdownstart(game)
    EE.emit('updatechange', 'updateLoadingResources')
  })
}
if (module.hot) {
  module.hot.accept()
}


