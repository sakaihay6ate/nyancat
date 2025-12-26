export function createCookie(testmode = false) {
    if (!getCookie('BestScore')) {
        setCookie('BestScore', '0')
        testmode ? console.log(document.cookie) : null
    } else {
        testmode ? console.log(`already has bestscore:${getCookie('BestScore')}`) : null
    }
    if (!getCookie('sound')) {
        setCookie('sound',this.game.GameConfig.setting.sound)
        testmode ? console.log(document.cookie) : null
    } 
    if (!getCookie('objBound')) {
        setCookie('objBound',this.game.GameConfig.setting.objBound)
        testmode ? console.log(document.cookie) : null
    } 

}
export function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
        return parts.pop().split(';').shift()
    } 
}
export function setCookie(key, value) {
    document.cookie = `${key}=${value} ;expires=Thu, 17 Jun 2077 00:00:00 GMT`
    console.log(`setCookie:${key}=${value}`)
}