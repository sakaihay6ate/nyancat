import meteorite from '../assets/Meteorite1.png'
import unicorn from '../assets/fantasy_unicorn_rainbow.png'
import cyaegha from '../assets/cyaegha_green.png'
import behemoth from '../assets/fantasy_behemoth.png'
import background from '../assets/background/background.png'
import nyan00 from '../assets/nyannyancat/nyancat_0.png'
import nyan01 from '../assets/nyannyancat/nyancat_1.png'
import nyan02 from '../assets/nyannyancat/nyancat_2.png'
import nyan03 from '../assets/nyannyancat/nyancat_3.png'
import nyan04 from '../assets/nyannyancat/nyancat_4.png'
import nyan05 from '../assets/nyannyancat/nyancat_5.png'
import gbnyan00 from '../assets/gameboynyan/gbnyan_00.png'
import gbnyan01 from '../assets/gameboynyan/gbnyan_01.png'
import gbnyan02 from '../assets/gameboynyan/gbnyan_02.png'
import gbnyan03 from '../assets/gameboynyan/gbnyan_03.png'
import gbnyan04 from '../assets/gameboynyan/gbnyan_04.png'
import gbnyan05 from '../assets/gameboynyan/gbnyan_05.png'
import gbnyan06 from '../assets/gameboynyan/gbnyan_06.png'
import gbnyan07 from '../assets/gameboynyan/gbnyan_07.png'
import gbnyan08 from '../assets/gameboynyan/gbnyan_08.png'
import gbnyan09 from '../assets/gameboynyan/gbnyan_09.png'
import gbnyan10 from '../assets/gameboynyan/gbnyan_10.png'
import gbnyan11 from '../assets/gameboynyan/gbnyan_11.png'
import gbnyan12 from '../assets/gameboynyan/gbnyan_12.png'
import gbnyan13 from '../assets/gameboynyan/gbnyan_13.png'
import gbnyan14 from '../assets/gameboynyan/gbnyan_14.png'
import gbnyan15 from '../assets/gameboynyan/gbnyan_15.png'
import gameoverimg from '../assets/gameoverimg.png'
import nyanyan from '../sounds/Nyanyanyanyanyanyanya.mp3'
import zangyousenshi from '../sounds/zangyousenshi.mp3'
import gameoverbgm from '../sounds/gameover.mp3'
import decide18 from '../sounds/decide18.mp3'
import don from '../sounds/se_maoudamashii_battle07.mp3'
import buttonsound01 from '../sounds/buttonsound01.mp3'
import bomb from '../sounds/bomb.mp3'
import end1 from '../sounds/broadcasting-end1.mp3'
import incorrect2 from '../sounds/incorrect2.mp3'
import levelup from '../sounds/info-girl1_info-girl1-levelupshitayo1.mp3'
import out from '../sounds/info-girl1_info-girl1-out1.mp3'
import coin03 from '../sounds/coin03.mp3'
import aura2 from '../sounds/aura2.mp3'
import requiem from '../sounds/tam-g09.mp3'
import ready from '../sounds/info-girl1_info-girl1-ready1.mp3'
import go from '../sounds/info-girl1_info-girl1-go2.mp3'
export const returnResources = () => {
    return {
        texture: {
            background: background,
            gameoverimg: gameoverimg,
            nyancat: {
                nyan00,
                nyan01,
                nyan02,
                nyan03,
                nyan04,
                nyan05,
            },
            gbnyan:{
                gbnyan00,
                gbnyan01,
                gbnyan02,
                gbnyan03,
                gbnyan04,
                gbnyan05,
                gbnyan06,
                gbnyan07,
                gbnyan08,
                gbnyan09,
                gbnyan10,
                gbnyan11,
                gbnyan12,
                gbnyan13,
                gbnyan14,
                gbnyan15,
            },
            enemy: {
                meteorite: meteorite,
                unicorn: unicorn,
                cyaegha: cyaegha,
                behemoth: behemoth,
            },
        },
        // button:{
        //     optionon:optionon,
        //     optionoff:optionoff
        // },
        sounds: {
            nya_miku: nyanyan,
            // minamijujisei:minamijujisei,
            zangyousenshi: zangyousenshi,
            gameoverbgm: gameoverbgm,
            decide18: decide18,
            don: don,
            buttonsound01: buttonsound01,
            bomb:bomb,
            end1:end1,
            incorrect2:incorrect2,
            levelup:levelup,
            out:out,
            coin03:coin03,
            aura2:aura2,
            requiem:requiem,
            ready:ready,
            go:go,
        }
    }
}
export default returnResources()