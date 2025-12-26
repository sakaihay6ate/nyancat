import * as PIXI from 'pixi.js'
export function createMask(x,y,width,height){
    let mask=new PIXI.Graphics()
    mask.beginFill('#FFFFFF')
    mask.drawRect(x,y,width,height)
    mask.endFill()
    mask.alpha=0.5
    return mask
}
export function createInvisibleButton(x,y,width,height){
    let button=new PIXI.Graphics()
    button.beginFill('#FFFFFF')
    button.drawRect(x,y,width,height)
    button.endFill()
    button.alpha=0
    button.interactive=true
    return button
}
export function createContainer(name){
    return new PIXI.Container(name)
}
export function randomColor() {
    let colorStr = '0x'
    const randomArr = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f']
    for (let i = 0; i < 6; i++) {
        colorStr = colorStr.concat('', randomArr[Math.ceil(Math.random() * 15)])
    }
    // console.log(colorStr)
    return colorStr
}
export function setText(text, string) {
    text.text = string
}
export function createSprite(config) {
    let Sprite = new PIXI.Sprite(config.texture)
    
    Sprite.x = config.pos.x ? config.pos.x : 0
    Sprite.y = config.pos.y ? config.pos.y : 0
    config.anchor?Sprite.anchor.set(config.anchor) : null
    config.name?Sprite.name=config.name:null
    if (config.collision) {
        Sprite.rectangle = new PIXI.Graphics()

        Sprite.rectangle.beginFill(randomColor())

        if (config.collisionconfig) {
            Sprite.rectangle.drawRect(0, 0, Sprite.width + config.collisionconfig.width, Sprite.height + config.collisionconfig.height)
            Sprite.rectangle.x -= Sprite.rectangle.width / 2 + config.collisionconfig.x
            Sprite.rectangle.y -= Sprite.rectangle.height / 2 + config.collisionconfig.y
        } else {
            Sprite.rectangle.drawRect(0, 0, Sprite.width, Sprite.height)
            Sprite.rectangle.x -= Sprite.rectangle.width / 2
            Sprite.rectangle.y -= Sprite.rectangle.height / 2
        }
        Sprite.rectangle.endFill();
        config.collisionconfig.objBound?Sprite.rectangle.alpha=0.6:Sprite.rectangle.alpha=0
        Sprite.addChild(Sprite.rectangle)
    }
        config.scale?Sprite.scale.set(config.scale, config.scale):null
    
    return Sprite
}
export function createTEXT(string, style) {
    let defaultStyle = new PIXI.TextStyle({
        fontFamily: 'Arial',
        dropShadow: true,
        dropShadowAlpha: 0.8,
        dropShadowAngle: 2.1,
        dropShadowBlur: 4,
        dropShadowColor: "0x111111",
        dropShadowDistance: 10,
        fill: ['#ffffff'],
        stroke: '#004620',
        fontSize: 30,
        fontWeight: "lighter",
        lineJoin: "round",
        strokeThickness: 12
    });
    let text
    if (style !== undefined) {
        text = new PIXI.Text(string, style)
    } else {
        text = new PIXI.Text(string, defaultStyle)
    }
    text.name=string
    return text
}
export function boxesIntersect(a, b) {
    var ab = a.getBounds();
    var bb = b.getBounds();
    return ab.x + ab.width > bb.x && ab.x < bb.x + bb.width && ab.y + ab.height > bb.y && ab.y < bb.y + bb.height;
}
export function hitTestRectangle(r1, r2) {
    let hit, combinedHalfWidths, combinedHalfHeights, vx, vy;
    hit = false;
    r1.centerX = r1.x + r1.width / 2;
    r1.centerY = r1.y + r1.height / 2;
    r2.centerX = r2.x + r2.width / 2;
    r2.centerY = r2.y + r2.height / 2;
    r1.halfWidth = r1.width / 2;
    r1.halfHeight = r1.height / 2;
    r2.halfWidth = r2.width / 2;
    r2.halfHeight = r2.height / 2;
    vx = r1.centerX - r2.centerX;
    vy = r1.centerY - r2.centerY;
    combinedHalfWidths = r1.halfWidth + r2.halfWidth;
    combinedHalfHeights = r1.halfHeight + r2.halfHeight;
    if (Math.abs(vx) < combinedHalfWidths) {
        if (Math.abs(vy) < combinedHalfHeights) {
            hit = true;
        } else {
            hit = false;
        }
    } else {
        hit = false;
    }
    return hit;
};