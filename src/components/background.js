import * as PIXI from 'pixi.js'
const loader = PIXI.Loader.shared
export default class background {
    constructor(game) {
        let app = game.app
        let GameConfig = game.GameConfig
        let texture = PIXI.Texture.from('background')
        const tilingSprite = new PIXI.TilingSprite(
            texture,
            GameConfig.gameView.width,
            GameConfig.gameView.height
        )
        this.tilingSprite = tilingSprite
        app.stage.background.addChild(tilingSprite)
        app.ticker.add(() => { this.updateBackground() })
    }
    updateBackground() {
        this.tilingSprite.tilePosition.x -= 1
    }
}