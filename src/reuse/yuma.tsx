import DarkIcone from '../assets/YumaIcone-D.svg'
import DarkLogo from '../assets/YumaLogo-D.svg'
import LightIcone from '../assets/YumaIcone-L.svg'
import LightLogo from '../assets/YumaLogo-L.svg'

// LOGO

export function Logo({mode = ""}) {
    return (
        <img src={mode == "darck" ? DarkLogo : LightLogo} alt='logo Yuma'
            className="object-cover"
        />
    )
};

export function Icone ({mode = ""}) {
    return (
        <img src={mode == "darck" ? DarkIcone : LightIcone} alt='Icone Yuma'
            className='object-cover'
        />
    )
}