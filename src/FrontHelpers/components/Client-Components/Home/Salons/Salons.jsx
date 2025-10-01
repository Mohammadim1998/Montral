import FrontLang from '../../../../Funcs/Langs/FrontLang'
import Slider from './Slider'
const Salons = ({ title , name }) => {
    const lng = FrontLang('client')

    return (
        <div className='w-full flex flex-col justify-end my-10 gap-5'>
            <div className="flex items-center gap-4">
                <div className="flex flex-col w-1.5 h-10 [&>div]:h-1/2 rounded-full overflow-hidden">
                    <div className="bg-primary"></div>
                    <div className="bg-[#867AFD]"></div>
                </div>
                <h2 className='text-[20px]'>{title}</h2>
            </div>
            <Slider name={name} />
        </div>
    )
}

export default Salons
