import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import CircleArrowLeftSVG from '@src/FrontHelpers/images/clientImages/SVGImages/CircleArrowLeftSVG'

const Labels = () => {
    const lng = FrontLang('client')
    // موقت اینطوریه
    const labels = [
        'هر تگ برای رفتم به صفحه',
        'هر تگ برای رفتم به صفحه',
        'هر تگ برای رفتم به صفحه',
        'هر تگ برای رفتم به صفحه',
        'هر تگ برای رفتم به صفحه',
        'هر تگ برای رفتم به صفحه',
        'هر تگ برای رفتم به صفحه',
        'هر تگ برای رفتم به صفحه',
        'هر تگ برای رفتم به صفحه',
    ]

    return (
        <div className="w-full py-10 bg-[#F3F4F6] mb-20">
            <h2 className="text-[#292D32] text-[24px] mx-auto font-semibold mb-5 w-max">
                {lng('labelsPart')}
            </h2>
            <div className="w-[90%] mx-auto grid md:grid-cols-3">
                {labels.map((item, index) => (
                    <div
                        className="col-span-1 flex items-center justify-between m-2 p-3 cursor-pointer bg-[#FEFEFE] hover:bg-primary rounded-[10px] text-[#575757] hover:text-[#FEFEFE] [&:hover>svg>*]:fill-[#FEFEFE]"
                        key={index}
                    >
                        {item}
                        <CircleArrowLeftSVG className="[&>*]:fill-[#575757]" />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Labels
