import { useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import MenuSVG from '../../../../images/dashboardImages/MenuSVG'

const MainNote = ({
    note,
    setNote,
    addNoteHandler,
    notes,
    IsEditNote,
    setIsEditNote,
}) => {
    const lng = FrontLang('dashboard')
    return (
        <div className="p-8 ">
            <div className="flex flex-col gap-4 ">
                {notes.length && IsEditNote ? (
                    notes.map((item, index) => (
                        <div
                            key={index}
                            className="relative w-full cursor-pointer items-center h-[40px] px-2 flex justify-between rounded-[5px] border-[#a7a1a1a1] text-[#a7a1a1] border-[1px] "
                        >
                            <p>{item.note}</p>
                        </div>
                    ))
                ) : (
                    <div>
                        <p className="text-[16px] mb-2 font-medium">
                            یادداشت رزرو
                        </p>
                        <div className="flex flex-col">
                            <textarea
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                className="border-[1px] text-[14px] bg-transparent p-4 border-[#222e4438] rounded-[10px] outline-none w-full min-h-[152px]"
                                placeholder="افزودن یادداشت رزرو"
                                name=""
                                id=""
                            />
                            <p className="text-[13px] text-[#222e4465]">
                                فقط برای اعضای تیم نمایش داده شود.
                            </p>
                        </div>
                    </div>
                )}
                <div>
                    <div className="h-[1px] bg-[#222e4438] w-full my-3"></div>
                    <div className="flex flex-col">
                        <div className="flex justify-between w-full items-center">
                            <p className="text-[16px] text-[#222e4465]">جمع</p>
                            <p className="text-[16px] text-[#222e4465]">
                                رایگان (0 دقیقه)
                            </p>
                        </div>
                        <div className="flex justify-center">
                            {!IsEditNote ? (
                                <div className="flex justify-between w-full items-center">
                                    <button
                                        onClick={addNoteHandler}
                                        className="bg-[#5D38DE] rounded-[20px] w-[153px] h-[38px] text-mainWhite"
                                    >
                                        {lng('record')}
                                    </button>

                                    <button className="bg-slateLight rounded-[20px] w-[153px] h-[38px]">
                                        {lng('edit')}
                                    </button>
                                </div>
                            ) : (
                                <div className="flex justify-between w-full">
                                    <button
                                        onClick={addNoteHandler}
                                        className=" w-[15%] h-[38px] text-mainWhite"
                                    >
                                        <MenuSVG
                                            width={15}
                                            height={15}
                                            stroke="black"
                                        />
                                    </button>

                                    <button
                                        onClick={() =>
                                            setIsEditNote((prev) => !prev)
                                        }
                                        className="bg-[#5D38DE] text-mainWhite rounded-[20px] w-[75%] h-[38px]"
                                    >
                                        {lng('check')}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainNote
