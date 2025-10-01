import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CommentCardSVG from '../../../../images/clientImages/SVGImages/CommentCardSVG'
import SemiColSVG from '../../../../images/clientImages/SVGImages/SemiColSVG'
import Icon from '../../../../images/clientImages/PNGImages/Icon.png'

const Comments = () => {
    const lng = FrontLang('client')

    const comments = [
        {
            name: 'امیر محمدی',
            salonName: 'سالن مطهری',
            comment:
                'رزرو سالن با این اپلیکیشن بهترین تصمیم بود؛ سریع، راحت و بدون دردسر!',
        },
        {
            name: 'امیر محمدی',
            salonName: 'سالن مطهری',
            comment:
                'رزرو سالن با این اپلیکیشن بهترین تصمیم بود؛ سریع، راحت و بدون دردسر!',
        },
        {
            name: 'امیر محمدی',
            salonName: 'سالن مطهری',
            comment:
                'رزرو سالن با این اپلیکیشن بهترین تصمیم بود؛ سریع، راحت و بدون دردسر!',
        },
        {
            name: 'امیر محمدی',
            salonName: 'سالن مطهری',
            comment:
                'رزرو سالن با این اپلیکیشن بهترین تصمیم بود؛ سریع، راحت و بدون دردسر!',
        },
    ]

    return (
        <div className="w-full flex flex-col justify-end my-10 gap-5">
            <div className="flex items-center gap-4 my-10">
                <div className="flex flex-col w-1.5 h-10 [&>div]:h-1/2 rounded-full overflow-hidden">
                    <div className="bg-primary"></div>
                    <div className="bg-[#867AFD]"></div>
                </div>
                <h2 className="text-[20px]">{lng('clientsComments')}</h2>
            </div>
            <div className='w-full overflow-hidden relative overflow-x-scroll'>

                <div className="2xl:!w-full flex items-center justify-start 2xl:justify-around gap-5" style={{width : `${comments.length * 325}px`}}>
                    {comments.map((item, index) => (
                        <div
                            className="flex items-center justify-center relative w-[310px] h-[150px]"
                            key={index}
                        >
                            <CommentCardSVG className="absolute left-0 top-0" />
                            <SemiColSVG className="absolute left-3 top-3" />
                            <div className='absolute right-4 top-4 w-[237px] text-[#7B808C] text-[14px]'>{item.comment}</div>
                            <div className='flex items-center gap-2 absolute right-0 bottom-0'>
                                <img src={Icon.src} alt=""/>
                                <div className='flex flex-col'>
                                    <h3 className='text-[#242424] text-[13px]'>{item.name}</h3>
                                    <h3 className='text-[#7B808C] text-[10px]'>{item.salonName}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Comments
