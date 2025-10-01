import blog from '../../../../images/clientImages/PNGImages/blog.png'
import ClockSVG from '../../../../images/clientImages/SVGImages/ClockSVG'
import CommentSVG from '../../../../images/clientImages/SVGImages/CommentSVG'
import ArrowLeftSVG from '../../../../images/clientImages/SVGImages/ArrowLeftSVG'
import SalonImage from '../../../../images/clientImages/PNGImages/SalonImage.png'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const Articles = () => {
    const lng = FrontLang('client')

    const blogs = [
        {
            title: 'چگونه سالن دلخواه خود را رزرو کنیم؟',
            time: 3,
            comment: 2,
            context:
                'قصد برگزاری یک مراسم باشکوه و مجلل در تهران را دارید؟ سالن همایش مطهری  را در نظر داشته باشید. سالنی که مجهز به مدرن‌ترین امکانات است و ابعادی برابر 24 در 38 متر مربع دارد. این سالن 48 میز گرد را می‌تواند در خود جای دهد و در چیدمان کنفرانسی 220 نفر، آموزشی 400 نفر، U شکل 150 نفر و سینمایی 800 نفر ظرفیت دارد. ',
        },
        {
            title: 'چگونه سالن دلخواه خود را رزرو کنیم؟',
            time: 3,
            comment: 2,
            context:
                'قصد برگزاری یک مراسم باشکوه و مجلل در تهران را دارید؟ سالن همایش مطهری  را در نظر داشته باشید. سالنی که مجهز به مدرن‌ترین امکانات است و ابعادی برابر 24 در 38 متر مربع دارد. این سالن 48 میز گرد را می‌تواند در خود جای دهد و در چیدمان کنفرانسی 220 نفر، آموزشی 400 نفر، U شکل 150 نفر و سینمایی 800 نفر ظرفیت دارد. ',
        },
        {
            title: 'چگونه سالن دلخواه خود را رزرو کنیم؟',
            time: 3,
            comment: 2,
            context:
                'قصد برگزاری یک مراسم باشکوه و مجلل در تهران را دارید؟ سالن همایش مطهری  را در نظر داشته باشید. سالنی که مجهز به مدرن‌ترین امکانات است و ابعادی برابر 24 در 38 متر مربع دارد. این سالن 48 میز گرد را می‌تواند در خود جای دهد و در چیدمان کنفرانسی 220 نفر، آموزشی 400 نفر، U شکل 150 نفر و سینمایی 800 نفر ظرفیت دارد. ',
        },
    ]

    return (
        <div className="w-full flex flex-col justify-end my-10 gap-5">
            <div className="flex items-center gap-4">
                <div className="flex flex-col w-1.5 h-10 [&>div]:h-1/2 rounded-full overflow-hidden">
                    <div className="bg-primary"></div>
                    <div className="bg-[#867AFD]"></div>
                </div>
                <h2 className="text-[20px] hidden lg:block">
                    {lng('recentBlogs')}
                </h2>
                <h2 className="text-[20px] hidden max-lg:block">
                    {lng('latestBlogs')}
                </h2>
            </div>
            <div className="flex justify-between gap-4">
                <div className="w-[60%] max-xl:w-[55%] max-lg:hidden bg-white border border-[#E8E8E8] rounded-[32px] p-6 flex flex-col gap-5 justify-between">
                    <img src={blog.src} alt="" />
                    <h2 className="text-[20px] text-[#242424]">
                        چگونه سالن دلخواه خود را رزرو کنیم؟
                    </h2>
                    <h6 className="text-[#7B808C] text-[17px] leading-10">
                        قصد برگزاری یک مراسم باشکوه و مجلل در تهران را دارید؟
                        سالن همایش مطهری  را در نظر داشته باشید. سالنی که مجهز
                        به مدرن‌ترین امکانات است و ابعادی برابر 24 در 38 متر
                        مربع دارد. این سالن 48 میز گرد را می‌تواند در خود جای
                        دهد و در چیدمان کنفرانسی 220 نفر، آموزشی 400 نفر، U شکل
                        150 نفر و سینمایی 800 نفر ظرفیت دارد. 
                    </h6>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="text-[#606060] flex items-center gap-1 [&>svg]:mb-1">
                                <ClockSVG />
                                <span>3</span> <span>{lng('minute')}</span>
                            </div>
                            <span className="h-4 w-[1px] bg-[#DFDFDF]"></span>
                            <div className="text-[#606060] flex items-center gap-1 [&>svg]:mb-1">
                                <CommentSVG />
                                <span>2</span> <span>{lng('comment')}</span>
                            </div>
                        </div>
                        <a
                            href="https://blog.biitifo.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-2 rounded-xl bg-primary text-center text-white block"
                        >
                            {lng('readArticle')}
                        </a>
                        {/* <div className="px-8 py-2 rounded-xl bg-primary text-center text-white">
                            {lng('readArticle')}
                        </div> */}
                    </div>
                </div>
                <div className="flex flex-col justify-between gap-2 w-[40%] max-xl:w-[45%] max-lg:w-full">
                    {blogs.map((item, index) => (
                        <div
                            className="flex items-center gap-4 h-1/3 min-h-[120px] bg-white border border-[#E8E8E8] rounded-[32px] p-2 md:p-4 max-md:cursor-pointer"
                            key={index}
                        >
                            <img
                                src={SalonImage.src}
                                alt=""
                                className="w-[40%] object-cover h-full rounded-[20px] lg:rounded-[20px]"
                            />
                            <div className="w-[60%] h-full pt-2 lg:pt-[5%] flex flex-col justify-between overflow-hidden">
                                <h2 className="text-[#242424] max-md:text-[14px] w-full truncate">
                                    {item.title}
                                </h2>
                                <h4 className="w-full truncate text-[14px] text-[#7B808C]">
                                    {item.context}
                                </h4>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[12px] lg:text-[14px]">
                                        <div className="text-[#606060] flex items-center gap-1 [&>svg]:mb-1">
                                            <ClockSVG />
                                            <span>3</span>{' '}
                                            <span>{lng('minute')}</span>
                                        </div>
                                        <span className="h-4 w-[1px] bg-[#DFDFDF]"></span>
                                        <div className="text-[#606060] flex items-center gap-1 [&>svg]:mb-1">
                                            <CommentSVG />
                                            <span>2</span>{' '}
                                            <span>{lng('comment')}</span>
                                        </div>
                                    </div>
                                    <div className="p-2 rounded-xl bg-primary text-center text-white cursor-pointer max-md:hidden">
                                        <ArrowLeftSVG />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="w-[60%] text-[14px] py-3 mt-5 self-center text-center cursor-pointer text-white bg-primary rounded-xl lg:hidden">
                        {lng('showMoreBlog')}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Articles
