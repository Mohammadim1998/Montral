import FrontLang from '../../../../Funcs/Langs/FrontLang'
import PumpSVG from '../../../../images/dashboardImages/PumpSVG'
import DumpSVG from '../../../../images/dashboardImages/DumpSVG'

const Revenue = ({isProfit , changes}) => {
    const lng = FrontLang('dashboard')

    return (
        <div className="flex items-center gap-2 text-[#4E4E4E]">
            {isProfit ? <PumpSVG className="w-4 h-4" /> : <DumpSVG className="w-4 h-4" />}
            <span
                className={`${isProfit ? 'text-[#00B69B]' : 'text-[#F93C65]'}`}
            >
                {changes}%
            </span>
            {isProfit ? <span>{lng('increase')}</span> : <span>{lng('decrease')}</span>}{' '}
          <span>{lng('comparedToYesterday')}</span>
        </div>
    )
}

export default Revenue
