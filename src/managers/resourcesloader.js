import { Loader } from 'pixi.js'
export default class resourcesloader {
    constructor(resources,EE) {
        const loader = Loader.shared
        function loadResources(resources) {
            Object.values(resources).forEach((o, i) => {
                if (typeof o === 'string') {
                    loader.add(`${Object.keys(resources)[i]}`, o)
                } else if (typeof o === 'object') {
                    loadResources(o)
                }
            })
        }
        loadResources(resources)
        loader.load(()=>{
            console.log(`textureloadingfinish`)
            EE.emit('textureloadingfinish')
        })

    }
}

