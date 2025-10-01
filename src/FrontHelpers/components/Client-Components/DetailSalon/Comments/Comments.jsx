
//COMPONENTS
import SidebarComments from '../Comments/SidebarComments'
import MainCommemts from '../Comments/MainCommemts'

//SVGS
import Messages from '../../../../images/clientImages/SVGImages/Messages'

const Comments = () => {
    return (
        <div className='w-full my-8'>
            <div className='flex items-center gap-2 pb-4'>
            <div className="w-[10px] h-[10px] bg-primary rounded-full"></div>
                <h1 className='text-[22px] text-[#292929] leading-[20px] font-medium'>نظرات</h1>
            </div>
            <div className="w-full md:w-full xl:w-[90%] flex-col md:flex md:flex-row md:gap-4 lg:gap-4 xl:gap-8">
                <MainCommemts />
                <SidebarComments />
            </div>
        </div>
    )
}

export default Comments
