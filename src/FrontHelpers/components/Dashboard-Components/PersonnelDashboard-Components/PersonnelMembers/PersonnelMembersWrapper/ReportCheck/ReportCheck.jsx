import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import GrowthSVG from '../../../../../../images/dashboardImages/GrowthSVG'
import CustomersSVG from '../../../../../../images/dashboardImages/CustomersSVG'
import Note from '../../../../../../images/dashboardImages/Note'
import CloseProf from '../../../../../../images/dashboardImages/CloseProf'

const ReportCheck = () => {
    const lng = FrontLang('dashboard')
    const dataReport = [
        {
            id: 'customers',
            title: lng('customers'),
            count: 0,
            icon: <Note width="16" height="16" fill="#4F51E1" />,
        },
        {
            id: 'reserves',
            title: lng('reserves'),
            count: 0,
            icon: <Note width="16" height="16" fill="#4F51E1" />,
        },

        {
            id: 'canceles',
            title: lng('canceles'),
            count: 0,
            icon: <CloseProf width="16" height="16" fill="#5D5FEF" />,
        },
        {
            id: 'newCustomers',
            title: lng('newCustomers'),
            count: 0,
            icon: <CustomersSVG width="16" height="16" fill="#4F51E1" />,
        },
    ]
    return (
        <ul className="w-full grid mt-3 grid-cols-1 lg:grid-cols-2 gap-2 mb-20">
            {dataReport.map((item, index) => (
                <li
                    className="text-[10px] border-[1px] w-full border-darkGrayLess rounded-[10px] p-2"
                    key={index}
                >
                    <div className="bg-primaryLess w-[26px] h-[26px] rounded-full flex items-center justify-center mb-2">
                        {item.icon}
                    </div>
                    <div className="flex justify-between text-[14px] items-center text-[#292929]">
                        <span>{item.title}</span>
                        <span className="">
                            {item.count} {lng('person')}
                        </span>
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                        <GrowthSVG width="16" height="16" fill="#4F51E1" />
                        <span className="text-[#01A939] text-[12px]">
                            0% {lng('increase')}
                        </span>
                    </div>
                    <div>
                        <span className="text-[#575757]">
                            {' '}
                            {lng('comparedToPreviousPeriod')}
                        </span>
                    </div>
                </li>
            ))}
        </ul>
    )
}

export default ReportCheck
