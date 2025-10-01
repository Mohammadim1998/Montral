import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'

const Optional = () => {
    const lng = FrontLang('dashboard')
    return <span className="text-[#808080] mr-1 text-[12px]">{lng('optional')}</span>
}

export default Optional
