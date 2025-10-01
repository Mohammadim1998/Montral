import FrontLang from '../../../../Funcs/Langs/FrontLang'
import UnDone from '../../../../images/dashboardImages/UnDone.png'
import NavHeader from '../../HeaderDashboard-Components/NavHeader/NavHeader'

const DonePopUp = ({ handleUnDonePage }) => {
    const lng = FrontLang('dashboard')

    return (
        <>
            <NavHeader />
            <div className="flex flex-col gap-4 items-center pt-10 md:pt-32 w-full md:w-[60%] mx-auto">
                <img src={UnDone.src} alt="" className="w-[28%]" />
                <h2 className="md:text-[22px] xl:text-[40px] font-semibold">
                    {lng(
                        'UnfortunatelyYourProfileRegistrationWasNotSuccessful'
                    )}
                </h2>
                <h2 className="md:text-[22px] xl:text-[40px] font-semibold">
                    {lng('pleaseTryLater')}
                </h2>

                <div
                    className="max-w-[310px] flex items-center justify-center cursor-pointer h-10 md:h-20 text-[14px] md:text-[17px] xl:text-[20px] border border-primary text-primary rounded-[10px] px-5"
                    onClick={handleUnDonePage}
                >
                    {lng('backToPreviousStep')}
                </div>
            </div>
        </>
    )
}

export default DonePopUp
