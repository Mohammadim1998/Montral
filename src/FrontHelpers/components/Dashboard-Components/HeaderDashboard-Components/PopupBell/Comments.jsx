const Comments = () => {
    const DataComments = [
        { title: 'هستی', rate: 5, text: 'نظرات هستی' },
        { title: 'رها', rate: 3, text: 'نظرات رها' },
        { title: 'ریحانه', rate: 2, text: 'نظرات ریحانه' },
    ]

    return (
        <ul>
            {DataComments.map((item, index) => (
                <li key={index} className="mt-4">
                    <div className="flex gap-x-2 items-center text-[#272167] text-[12px] mb-2">
                        <div className="border-[1px] border-primary rounded-full w-10 h-10"></div>
                        <div>
                            <p>{item.title}</p>
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill={
                                            i < item.rate
                                                ? '#FAE107'
                                                : '#DFDED9'
                                        }
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        // stroke="#fff"
                                        className="w-4 h-4"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                                        />
                                    </svg>
                                ))}
                            </div>
                        </div>
                    </div>
                    <p className="w-full h-[80px] border-[#ACA5FF] border-[1px] p-2 rounded-[10px] bg-transparent text-[#001D4375] text-[12px]">
                        {item.text}
                    </p>
                </li>
            ))}
        </ul>
    )
}

export default Comments
