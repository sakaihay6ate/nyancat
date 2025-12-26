export const returnGameConfig = () => {
    return {
        State: {
            score: 0,
            level:1,
            nyanSpeed:12,
            nyanX:150,
            nyanY:270,
            initDuration:5,

        },
        setting:{
            objBound:true,
            sound:true,
        },
        gameView: {
            width: 960,
            height: 540,
            backgroundColor: 0x00CC99,
        },
    }
}
export default returnGameConfig()