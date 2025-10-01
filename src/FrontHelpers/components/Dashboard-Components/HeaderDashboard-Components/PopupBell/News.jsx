import Image from 'next/image'

const News = () => {
    const DataNews = [
        {
            title: 'یک تجربه تقویم بهبود یافته درنسخه موبایل',
            icon: (
                <Image
                    src="/icon/page/calendar--Streamline-Emoji.png"
                    alt="calendar"
                    width={25}
                    height={25}
                />
            ),
            time: '2 ماه پیش',
            button: 'بیشتر بدانید',
            text: 'این هفته چند ترفند را برای سهولت استفاده تقویم در نسخه موبایل معرفی میکنم. ',
            url: 'https://blog.biitifo.com' 
        },
        {
            title: 'دو هفته از  گزارش های قدیمی باقی مانده',
            icon: (
                <Image
                    src="/icon/page/Group.png"
                    alt="calendar"
                    width={25}
                    height={25}
                />
            ),
            time: 'هفته پیش',
            button: 'به گزارش ها بروید',
            text: 'گزارش های قدیمی ما پس از 31 شهریور قابل دسترسی نخواهند بود.اکنون با گرفتن گزارش های سریع تر و راحتتر آماده شوید.',
            url: 'https://blog.biitifo.com' 
        },
    ]

    const handleClick = (url) => {
        window.open(url, '_blank') 
    }

    return (
        <ul>
            {DataNews.map((item) => (
                <li key={item.title} className="border-[2px] border-primary rounded-[20px] p-3 mt-4 w-full h-fit">
                    <div className="flex gap-x-1 items-center mt-1">
                        <div>{item.icon}</div>
                        <div>
                            <p className="text-[#001D43] text-[12px]">
                                {item.title}
                            </p>
                            <p className="text-[#001D4385] text-[10px]">
                                {item.time}
                            </p>
                        </div>
                    </div>
                    <div className="mt-1">
                        <p className="text-[#001D43] text-[12px]">
                            {item.text}
                        </p>
                    </div>
                    <button
                        onClick={() => handleClick(item.url)}
                        className="bg-primary rounded-[8px] text-mainWhite text-[10px] flex px-2 mt-3 py-0.5 "
                    >
                        {item.button}
                    </button>
                </li>
            ))}
        </ul>
    )
}

export default News
