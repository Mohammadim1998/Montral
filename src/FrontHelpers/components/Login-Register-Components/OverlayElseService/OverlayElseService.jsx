import { useState } from 'react'
import FrontLang from '../../../Funcs/Langs/FrontLang'

const OverlayElseService = ({ onElseService, Services, setServices , FeaturesServicesData , setFeaturesServicesData }) => {
    const lng = FrontLang('login-register')
    const [name, setName] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const newName = {
            id: Services.length + 1,
            ID: `elseServices${Services.length + 1}`,
            imageSrc: "hairServices",
            title: name,
            color : "#FEC5BB",
            description : ""
        }
        setServices([...Services, newName])
        setFeaturesServicesData([...FeaturesServicesData, newName])
        onElseService()
        console.log(Services);
    }

    return (
        <div>
            <div
                onClick={onElseService}
                className="fixed top-0 left-0 w-full h-full bg-gray-500 bg-opacity-50 flex items-center justify-center z-20"
            ></div>
            <div className="absolute md:left-[180px] left-[80px] bg-white rounded-[20px] w-[330px] md:[550px] h-[345px] z-50">
                <header className="flex justify-between s:p-3 sm:p-3 md:p-4 p-4">
                    <p className="s:text-[12px] sm:text-[14px] md:text-[15px] text-[20px] font-bold leading-[36px] text-[#2F2E41]">
                        {lng('elseServices')}
                    </p>
                    <button onClick={onElseService}>
                        <img
                            className="s:w-[14px] s:h-[14px] sm:w-[16px] sm:h-[16px] md:w-[18px] md:h-[18px] w-[20px] h-[20px]"
                            src="/icon/page/close-circle.png"
                        />
                    </button>
                </header>
                <hr />
                <main className="s:px-4 s:py-1 max-h-[100px] mt-12 px-8 py-5 flex items-center justify-center">
                    <form onSubmit={handleSubmit}>
                        <div className="my-2">
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                type="text"
                                placeholder={lng('nameService')}
                                className="px-3 border border-1 border-[#8C8C8C] rounded-[8px] w-[240px] h-[40px]"
                            />
                        </div>
                    </form>
                </main>

                <footer className="flex justify-center items-center s:p-4 sm:p-3 md:p-4 p-4 mt-6">
                    <div className="flex justify-between w-[250px] s:text-xs text-base">
                        <button
                            onClick={handleSubmit}
                            className="bg-primary w-[100px] h-[30px] s:rounded-[6px] rounded-[8px] text-white"
                        >
                            {lng('register')}
                        </button>
                        <button
                            onClick={onElseService} /*close overlay*/
                            className="border-2 border-primary w-[100px] h-[30px] s:rounded-[6px] rounded-[8px] text-primary"
                        >
                            {lng('canceled')}
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    )
}

export default OverlayElseService
