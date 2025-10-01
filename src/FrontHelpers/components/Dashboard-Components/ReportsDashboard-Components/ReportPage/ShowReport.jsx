import FrontLang from '../../../../Funcs/Langs/FrontLang'

const ShowReport = () => {
    const lng = FrontLang('dashboard')
    return (
        <div className="flex items-center justify-center w-[104px] h-7 bg-[#FCFDFD] border border-[#D4D4D4] text-[#2B303466] rounded text-[12px] cursor-pointer">
            {lng('showReport')}
        </div>
    )
}

export default ShowReport
