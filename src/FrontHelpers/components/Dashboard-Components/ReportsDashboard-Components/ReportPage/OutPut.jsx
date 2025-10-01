import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import Excel from '../../../../images/dashboardImages/excel.png'

const OutPut = ({onClick}) => {
    const lng = FrontLang('dashboard')
    
    return (
        <div className="px-2 md:px-4 py-2 rounded-[10px] flex items-center gap-2 cursor-pointer border border-[#E7E7E7] bg-[#FCFCFC]" onClick={onClick}>
            <h5 className="max-md:hidden">{lng('output')}</h5>
            <img src={Excel.src} alt="" />
        </div>
    )
}

export default OutPut
