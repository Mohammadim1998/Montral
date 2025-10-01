import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ReactPaginate from 'react-paginate'
import { getSalonsByServiceID } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import 'rc-slider/assets/index.css'
import Slider from 'rc-slider'

import Reserve2 from '../../../../images/clientImages/PNGImages/Reserve2.png'
import QRCode2 from '../../../../images/clientImages/PNGImages/QRCode2.png'
import Salon2 from '../../../../images/clientImages/PNGImages/Salon2.png'
import StarSVG from '../../../../images/clientImages/SVGImages/StarSVG'
import SalonLocationSVG from '../../../../images/clientImages/SVGImages/SalonLocationSVG'
import CommentsSVG from '@src/FrontHelpers/images/clientImages/SVGImages/CommentsSVG'
import CircleArrowLeftSVG from '@src/FrontHelpers/images/clientImages/SVGImages/CircleArrowLeftSVG'
import AndroidSVG from '@src/FrontHelpers/images/clientImages/SVGImages/AndroidSVG'
import AppleSVG from '@src/FrontHelpers/images/clientImages/SVGImages/AppleSVG'
import ImageProfile from '@src/FrontHelpers/components/Dashboard-Components/HeaderDashboard-Components/ImageProfile/ImageProfile'
import FilterSVG from '@src/FrontHelpers/images/clientImages/SVGImages/FilterSVG'

const Salons = () => {
    const lng = FrontLang('client')
    const [range, setRange] = useState([340000, 820000])
    const [checkedItems, setCheckedItems] = useState({
        item1: false,
        item2: false,
        item3: true,
        item4: false,
    })

    const handleCheckboxChange = (event) => {
        const { name, checked } = event.target
        setCheckedItems((prev) => ({
            ...prev,
            [name]: checked,
        }))
    }

    const SalonsState = useSelector(
        (state) => state.SalonUserPanelReducer.FilteredSalons
    )
    console.log('SalonsState', SalonsState)
    const dispatch = useDispatch()
    useEffect(() => {
        const ReqBody = {}
        dispatch(getSalonsByServiceID(ReqBody))
    }, [])

    const [itemOffset, setItemOffset] = useState(0)

    const endOffset = itemOffset + 4
    const currentItems = SalonsState.slice(itemOffset, endOffset)
    const pageCount = Math.ceil(SalonsState.length / 4)

    const handlePageClick = (event) => {
        const newOffset = (event.selected * 4) % SalonsState.length
        setItemOffset(newOffset)
    }

    return (
        <div className="w-full flex flex-col items-center gap-4">
            <div className="w-full flex max-lg:flex-col-reverse justify-between gap-4">
                <div className="lg:w-[40%] flex flex-col gap-8">
                    <div className="border border-[#E8E8E8] rounded-2xl p-5 hidden lg:flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div>
                                <div className="w-[32px] h-1 bg-primary mb-1"></div>
                                <div className="w-[25px] h-1 bg-[#00409620]"></div>
                            </div>
                            <h3 className="text-[18px]">{lng('price')}</h3>
                        </div>
                        <div className="slider-container">
                            <Slider
                                range
                                min={340000}
                                max={820000}
                                value={[range[0], range[1]]}
                                onChange={(newRange) =>
                                    setRange([newRange[0], newRange[1]])
                                }
                                trackStyle={[
                                    { backgroundColor: '#00409620', height: 6 },
                                ]}
                                handleStyle={[
                                    {
                                        backgroundColor: '#004096',
                                        borderColor: '#004096',
                                        opacity: 1,
                                    },
                                    {
                                        backgroundColor: '#004096',
                                        borderColor: '#004096',
                                        opacity: 1,
                                    },
                                ]}
                                railStyle={{
                                    backgroundColor: '#BFDBFE',
                                    height: 6,
                                }}
                            />
                        </div>
                        <h4>
                            {lng('from')} {range[0]} {lng('toman')} {lng('to')}{' '}
                            {range[1]} {lng('toman')}
                        </h4>
                        <div className="flex items-center gap-4">
                            <div>
                                <div className="w-[32px] h-1 bg-primary mb-1"></div>
                                <div className="w-[25px] h-1 bg-[#00409620]"></div>
                            </div>
                            <h3 className="text-[18px]">{lng('category')}</h3>
                        </div>
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="item1"
                                    checked={checkedItems.item1}
                                    onChange={handleCheckboxChange}
                                    className="h-[18px] w-[18px] bg-[#00409620] rounded-[4px] cursor-pointer appearance-none checked:bg-primary"
                                />
                                <span>{lng('hair')}</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="item2"
                                    checked={checkedItems.item2}
                                    onChange={handleCheckboxChange}
                                    className="h-[18px] w-[18px] bg-[#00409620] rounded-[4px] cursor-pointer appearance-none checked:bg-primary"
                                />
                                <span>{lng('skin')}</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="item3"
                                    checked={checkedItems.item3}
                                    onChange={handleCheckboxChange}
                                    className="h-[18px] w-[18px] bg-[#00409620] rounded-[4px] cursor-pointer appearance-none checked:bg-primary"
                                />
                                <span>{lng('nail')}</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="item4"
                                    checked={checkedItems.item4}
                                    onChange={handleCheckboxChange}
                                    className="h-[18px] w-[18px] bg-[#00409620] rounded-[4px] cursor-pointer appearance-none checked:bg-primary"
                                />
                                <span>{lng('massage')}</span>
                            </label>
                        </div>
                    </div>
                    <div className="border border-[#E8E8E8] rounded-2xl p-5 pb-0 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-[#242424] text-[24px]">
                                {lng('introduceApplication')}
                            </h2>
                            <div className="border border-[#E8E8E8] rounded-[5px] w-10 h-10 p-0.5">
                                <img src={QRCode2.src} alt="" />
                            </div>
                        </div>
                        <h4 className="text-[#24242468] leading-9 mt-3 text-[15px]">
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از
                            صنعت چاپ، و با استفاده از طراحان گرافیک است چاپگرها
                            و متون{' '}
                        </h4>
                        <div className="flex items-center gap-2 justify-center">
                            <div className="bg-[#867AFD20] text-[#867AFD] cursor-pointer whitespace-nowrap text-[14px] md:text-[16px] h-10 flex items-center justify-center gap-2 max-w-[190px] w-1/2 py-1 rounded-[4px]">
                                <div className="w-5 h-5">
                                    <AndroidSVG className="w-full h-full mt-1" />
                                </div>
                                {lng('downloadAndroid')}
                            </div>
                            <div className="bg-[#867AFD20] text-[#867AFD] cursor-pointer whitespace-nowrap text-[14px] md:text-[16px] h-10 flex items-center justify-center gap-2 max-w-[190px] w-1/2 py-1 rounded-[4px]">
                                <div className="w-5 h-5">
                                    <AppleSVG className="w-full h-full mt-0.5" />
                                </div>
                                {lng('downloadIOS')}
                            </div>
                        </div>
                        <img
                            src={Reserve2.src}
                            alt=""
                            className="w-[185px] mx-auto mt-5"
                        />
                    </div>
                </div>
                <div className="lg:w-[60%] flex flex-col gap-7">
                    <div className="lg:hidden rounded-[10px] w-max border border-[#575757] text-[#575757] cursor-pointer flex justify-center items-center gap-2 py-[5px] px-5 md:w-max mt-4 md:mt-0">
                        <FilterSVG />
                        {lng('applyFilter')}
                    </div>
                    {currentItems?.map((item, index) => (
                        <div
                            className={`flex max-lg:flex-col h-[350px] lg:h-[210px] bg-[#FEFEFE] rounded-[20px] w-full col-span-1 border border-[#E8E8E8] overflow-hidden`}
                            key={index}
                        >
                            <div className="lg:w-[30%] h-full max-lg:h-[144px]">
                                <img
                                    src={Salon2}
                                    alt=""
                                    className="w-full h-full object-cover max-lg:rounded-[20px]"
                                />
                            </div>
                            <div className="h-full flex flex-col justify-between text-[#4E4E4E] lg:w-[70%] p-5">
                                <div className="text-[14px] text-[#333] flex items-center justify-between">
                                    <h5 className="flex items-center gap-2">
                                        <ImageProfile className="w-6 h-6 border border-primary rounded-full" />
                                        {lng('beautySalon')} {item.name}
                                    </h5>
                                    <div className="flex items-center gap-1">
                                        <StarSVG with="12" height="12" />
                                        <StarSVG with="12" height="12" />
                                        <StarSVG with="12" height="12" />
                                        <StarSVG with="12" height="12" />
                                        <StarSVG
                                            with="12"
                                            height="12"
                                            className="[&>*]:fill-[#E1E1E1]"
                                        />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 bg-[#F3F4F6] w-max p-2 md:pl-8 rounded-[10px] text-[#888] text-[12px]">
                                        <div className="p-1 rounded-[7px] bg-[#00409620] [&>*>*]:!fill-primary">
                                            <SalonLocationSVG />
                                        </div>
                                        <div>
                                            {item?.LocationData?.City} ،{' '}
                                            {item?.LocationData?.Alley}
                                        </div>
                                    </div>
                                    <div className="flex lg:hidden items-center gap-3 text-[#4E4E4E]">
                                        <div className="text-[13px] md:text-[16px]">
                                            ({item?.Specialists.length}{' '}
                                            {lng('person')})
                                        </div>

                                        <div className="flex items-center gap-2 md:mr-3 text-[13px] [&>svg>*]:fill-primary">
                                            <CommentsSVG />
                                            345 {lng('comment')}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 w-[200%]">
                                    {item?.Services?.slice(0, 3).map(
                                        (item, index) => (
                                            <div
                                                className="flex items-center justify-between bg-[#F9F9F9] rounded-[10px] px-3 py-1.5 gap-2"
                                                key={index}
                                            >
                                                <div className="flex items-center gap-2 text-[#292929]">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                                    <div className="text-[12px]">
                                                        {item?.name}
                                                    </div>
                                                </div>
                                                <div className="text-[#4E4E4E] text-[12px]">
                                                    {item?.Price[0].value}{' '}
                                                    <span className="text-[#B4B4B4]">
                                                        {lng('toman')}
                                                    </span>
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                                <div className="flex items-center justify-between gap-3 md:gap-5">
                                    <div className="hidden lg:flex items-center gap-3 text-[#4E4E4E]">
                                        <div className="text-[14px] md:text-[16px]">
                                            ({item?.Specialists.length}{' '}
                                            {lng('person')})
                                        </div>

                                        <div className="flex items-center gap-2 md:mr-3 text-[14px] [&>svg>*]:fill-primary">
                                            <CommentsSVG />
                                            345 {lng('comment')}
                                        </div>
                                    </div>
                                    <div className="max-lg:w-full min-w-[142px] h-10 flex items-center justify-center text-white text-[12px] bg-primary rounded-[10px]">
                                        {lng('moreInfo')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    <ReactPaginate
                        breakLabel="..."
                        onPageChange={handlePageClick}
                        pageRangeDisplayed={3}
                        marginPagesDisplayed={1}
                        pageCount={pageCount}
                        previousLabel={
                            <CircleArrowLeftSVG className="w-full h-full [&>*]:fill-[#575757] scale-x-[-1]" />
                        }
                        nextLabel={
                            <CircleArrowLeftSVG className="w-full h-full [&>*]:fill-[#575757]" />
                        }
                        renderOnZeroPageCount={null}
                        className="flex items-center gap-2 text-[#3A3A3A] text-[12px] mb-10 w-full md:w-max justify-around self-center"
                        pageClassName="[&>a]:w-full [&>a]:h-full [&>a]:flex [&>a]:items-center [&>a]:justify-center w-7 h-7 flex items-center justify-center rounded-lg border border-grayDark hover:bg-gray-200"
                        activeClassName="bg-primary text-white border-none hover:bg-primary"
                        previousClassName="w-6 h-6 flex items-center justify-center"
                        nextClassName="w-6 h-6 flex items-center justify-center"
                        breakClassName="px-3 text-xl"
                        disabledClassName="opacity-50 cursor-not-allowed"
                    />
                </div>
            </div>
        </div>
    )
}

export default Salons
