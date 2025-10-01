'use client'
import React, { useState } from 'react'

import FrontLang from '../../../Funcs/Langs/FrontLang'
import RegisterWrapper from '../RegisterWrapper/RegisterWrapper'
import Numbers from '../Numbers/Numbers'
import ErrorDataRequired from '../ErrorDataRequired/ErrorDataRequired'

const NumberOfTeam = ({
    setRegisterStep,
    TeamLength,
    setTeamLength,
    CompleteInfoAndDefineSalonHandler,
}) => {
    const lng = FrontLang('login-register')
    const [error, setError] = useState(false)

    const NumbersTeam = [
        {
            value: '1',
            title: lng('onePerson'),
        },
        {
            value: '2',
            title: lng('TwoToFivePeople'),
        },
        {
            value: '3',
            title: lng('SixToTenPeople'),
        },
        {
            value: '4',
            title: lng('MoreThanElevenPeople'),
        },
    ]
    const submitHandler = () => {
        console.log('TeamLength:', TeamLength)
        if (TeamLength) {
            console.log('Calling CompleteInfoAndDefineSalonHandler')
            CompleteInfoAndDefineSalonHandler()
        } else {
            setError((error) => !error)
        }
    }
    // const submitHandler = () => {
    //   if (TeamLength) {
    //     // setRegisterStep(13);
    //     CompleteInfoAndDefineSalonHandler();
    //   } else {
    //     setError((error) => !error);
    //   }
    // };

    return (
        <RegisterWrapper>
            {error ? (
                <ErrorDataRequired>
                    {lng('ChooseTheNumberOfTeam')}
                </ErrorDataRequired>
            ) : null}
            <div className="flex flex-col justify-between pb-6 h-[90vh] md:h-[600px] pt-[60px]">
                <h3 className="text-tertiary text-center text-2xl md:text-4xl leading-9 font-bold">
                    {lng('ChooseTheNumberOfTeam')}
                </h3>
                <form className="flex flex-col justify-center">
                    <div className="border-[1px] flex flex-col justify-between border-[#8C8C8C] rounded-[20px] md:px-6 py-[16px] w-[298px] md:w-[435px] h-[216px] mx-auto ">
                        {NumbersTeam.map((item) => (
                            <Numbers
                                TeamLength={TeamLength}
                                setTeamLength={setTeamLength}
                                key={item.title}
                                title={item.title}
                                value={item.value}
                            />
                        ))}
                    </div>
                </form>
                <div className="flex justify-center">
                    <button
                        onClick={submitHandler}
                        className={`bg-primary  text-mainWhite w-[242px] h-[63px] rounded-lg text-2xl`}
                    >
                        {lng('continue')}
                    </button>
                </div>
            </div>
        </RegisterWrapper>
    )
}

export default NumberOfTeam
