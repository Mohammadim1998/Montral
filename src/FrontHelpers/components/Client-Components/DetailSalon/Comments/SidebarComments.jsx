import React from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

//COMPONENTS
import Rating from '../Rating/Rating'
import Button from '../Shared/Button/Button'

const SidebarComments = () => {
    const lng = FrontLang('client')
    const dataRating = [
        { id: 5, percent: 67 },
        { id: 4, percent: 0 },
        { id: 3, percent: 0 },
        { id: 2, percent: 0 },
        { id: 1, percent: 33 },
    ]
    return (
        <div className='w-full h-fit md:w-[40%] xl:w-[40%] border-[1px] border-[#E8E8E8] rounded-[12px] md:p-6 p-8'>
            <div className="bg-[#FEFEFE] rounded-[12px] w-full ">
                <div className="text-[#4E4E4E]">
                    <div className="flex items-center justify-between text-[#4E4E4E]">
                        <Rating score={4} />
                        <div className="md:text-[12px] lg:text-[16px]">۴ از ۵</div>
                    </div>
                    <div className="my-5 md:text-[12px] lg:text-[16px]">رتبه ۶</div>
                    <ul>
                        {dataRating.map((item) => (
                            <li
                                className="flex items-center justify-between my-5 md:text-[12px] lg:text-[16px]"
                                key={item.id}
                            >
                                <div className="flex gap-1 w-[20%]">
                                    <span>{item.id}</span>
                                    <span>ستاره</span>
                                </div>

                                <div className="progressBar w-[60%] border border-[#F1F1F1] bg-[#FAFAFA] rounded-[7px] h-[27px] relative overflow-hidden">
                                    <div
                                        className="bg-[#00409666] absolute top-0 left-0 h-full transition-all duration-300 rounded-[7px]"
                                        style={{ width: `${item.percent}%` }}
                                    ></div>
                                </div>

                                <div className="flex gap-1 w-[10%]">
                                    <span>{item.percent}</span>
                                    <span>%</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <Button
                text={lng('SubmitComment')}
                className="bg-transparent text-primary border-[1px] border-primary w-full mt-4"
            />
        </div>
    )
}

export default SidebarComments
