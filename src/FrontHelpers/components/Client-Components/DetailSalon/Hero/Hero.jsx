import FrontLang from '../../../../Funcs/Langs/FrontLang'
import Image from 'next/image'

//PNGS
import Location1 from '../../../../images/clientImages/PNGImages/Location1.png'
import Location2 from '../../../../images/clientImages/PNGImages/location-2.png'
import Location3 from '../../../../images/clientImages/PNGImages/location-3.png'
import SubHeader from '../../Navbar/SubHeader'

const Hero = () => {
    const lng = FrontLang('client')
    return (
        <div className="flex flex-col justify-center items-center h-[400px] relative top-20 w-full max-w-[1920px]">
            <h1 className="text-primary text-[24px] lg:text-[40px] font-bold text-center relative z-50 max-lg:bottom-24 max-md:bottom-16">
                {lng('easyAndFastBookingOfBeautyServices')}
            </h1>
            <SubHeader />
            <Image
                src={Location1}
                alt="Location1"
                className="absolute lg:top-[10%] top-[-50px] lg:left-[30%] left-[40%]"
                width={63}
                height={63}
            />

            <Image
                src={Location2}
                alt="Location2"
                className="absolute top-[10%] right-[10%]"
                width={63}
                height={63}
            />

            <Image
                src={Location3}
                alt="Location3"
                className="absolute lg:top-[75%] top-[10%] left-[8%]"
                width={63}
                height={63}
            />
        </div>
    )
}

export default Hero
