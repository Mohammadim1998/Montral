import React from 'react';
import FrontLang from '../../../../Funcs/Langs/FrontLang';
import CalendarSVG from '../../../../images/dashboardImages/CalendarSVG';

const CustomerReservation = ({ selectedItemToShow }) => {
    const lng = FrontLang('dashboard')
    return (
        <div className='w-full min-h-[115svh] px-2 py-4'>

            <h1 className='text-[20px] mt-2'>{selectedItemToShow}</h1>
            <div className='mt-8 py-4 border-b-[1px] border-[#B1C9E9]'>
                <p className='text-[16px] text-[#222E44]'>{lng('ReservationList')}</p>
            </div>

            <div className='w-full flex flex-col gap-4'>
                <div className='flex flex-col gap-2 mt-8'>
                    <div className='w-[10%] flex justify-center items-center'>
                        <h3 className='text-[#272167]'>آینده</h3>
                    </div>
                    <div className='flex flex-row-reverse gap-2'>
                        <div className='w-[90%] border-[1px] text-[14px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex min-h-[134px] justify-between p-4 '>
                            <div className='flex flex-col justify-between w-full h-full'>
                                <div>
                                    <p className='text-[15px] text-[#001633]'>رزرو</p>
                                    <span className='text-[12px] text-[#001D4375]'>دوشنبه 25 تیر ، 13:15</span>
                                </div>
                            </div>
                            <div className='flex w-full justify-end'>
                                <p className='text-[12px] text-[#001D4375]'>800،000 تومان</p>
                            </div>
                            <div className=''>
                                <div>
                                    <h2 className='text-[15px] text-[#001633]'>کوتاهی مو</h2>
                                    <span className='text-[12px] text-[#001D4375]'>13:15  . 2 ساعت و 30 دقیقه  .  نرگس امینی</span>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col gap-2 w-[10%] justify-end items-center'>
                            <div className='w-[30px] flex justify-center items-center h-[30px] rounded-full bg-[#6F63EF]'>
                                <CalendarSVG width="24" stroke="white" />
                            </div>
                            <div className='h-[70%] w-[1px] bg-[#887DFD]'></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full h-full flex flex-col gap-4'>
                <div className='flex flex-col gap-2 mt-8'>
                    <div className='w-[10%] flex justify-center items-center'>
                        <h3 className='text-[#272167]'>خرداد</h3>
                    </div>
                    <div className='flex flex-row-reverse gap-2'>
                        <div className='w-[90%] border-[1px] text-[14px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex min-h-[134px] justify-between p-4 '>
                            <div className='flex flex-col justify-between w-full h-full'>
                                <div>
                                    <p className='text-[15px] text-[#001633]'>رزرو</p>
                                    <span className='text-[12px] text-[#001D4375]'>دوشنبه 25 تیر ، 13:15</span>
                                </div>
                            </div>
                            <div className='flex w-full justify-end'>
                                <p className='text-[12px] text-[#001D4375]'>800،000 تومان</p>
                            </div>
                            <div className=''>
                                <div>
                                    <h2 className='text-[15px] text-[#001633]'>کوتاهی مو</h2>
                                    <span className='text-[12px] text-[#001D4375]'>13:15  . 2 ساعت و 30 دقیقه  .  نرگس امینی</span>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col gap-2 w-[10%] justify-end items-center'>
                            <div className='w-[30px] flex justify-center items-center h-[30px] rounded-full bg-[#222222]'>
                                <CalendarSVG width="24" stroke="white" />
                            </div>
                            <div className='h-[70%] w-[1px] bg-[#887DFD]'></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full h-full flex flex-col gap-4'>
                <div className='flex flex-col gap-2 mt-8'>
                    <div className='w-[10%] flex justify-center items-center'>
                        <h3 className='text-[#272167]'>اسفند</h3>
                    </div>
                    <div className='flex flex-row-reverse gap-2'>
                        <div className='w-[90%] border-[1px] text-[14px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex min-h-[134px] justify-between p-4 '>
                            <div className='flex flex-col justify-between w-full h-full'>
                                <div>
                                    <p className='text-[15px] text-[#001633]'>رزرو</p>
                                    <span className='text-[12px] text-[#001D4375]'>دوشنبه 25 تیر ، 13:15</span>
                                </div>
                            </div>
                            <div className='flex w-full justify-end'>
                                <p className='text-[12px] text-[#001D4375]'>800،000 تومان</p>
                            </div>
                            <div className=''>
                                <div>
                                    <h2 className='text-[15px] text-[#001633]'>کوتاهی مو</h2>
                                    <span className='text-[12px] text-[#001D4375]'>13:15  . 2 ساعت و 30 دقیقه  .  نرگس امینی</span>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col gap-2 w-[10%] justify-end items-center'>
                            <div className='w-[30px] flex justify-center items-center h-[30px] rounded-full bg-[#222222]'>
                                <CalendarSVG width="24" stroke="white" />
                            </div>
                            <div className='h-[70%] w-[1px] bg-[#887DFD]'></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerReservation;