import {Howl, Howler} from 'howler';
export default class soundControl{
    constructor(sounds,EE){
        let keyArr=Object.keys(sounds)
        let valArr=Object.values(sounds)
        this.numofSounds=keyArr.length
        this.nowLoadingSund=0;
        this.muteSound=false
        this.sounds={}
        for(let i=0;i<this.numofSounds;i++){
            this.sounds[`${keyArr[i]}`]=new Howl({
                src:[valArr[i]],
                onload:()=>{
                    this.nowLoadingSund++
                    if(this.isLoadFinished()){
                        EE.emit('soundsloadingfinish')
                    }
                }
            })
        }
    }
    isLoadFinished(){
        if(this.numofSounds===this.nowLoadingSund){
            return true
        }
        return false
    }
    playSound(name,loop){
        if(this.sounds[name]){
            this.sounds[name].play()
            if(loop!==undefined){
                this.sounds[name].loop(loop)
            }
        }else{
            console.warn(`sound ${name} not found!`)
        }
    }
    stopSound(name){
        this.sounds[name].stop()
    }
    muteAllSound(boolean){
        const value=boolean?0:1
        Object.keys(this.sounds).forEach(o=>{
            this.sounds[o].volume(value)
        })
    }
}