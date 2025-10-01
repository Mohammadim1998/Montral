import CategoryServicesEdit from '../CategoryServicesEdit/CategoryServicesEdit'
import EditService from '../CategoryServicesEdit/EditService'

const EditSection = ({ setIsEditActive, service }) => {
    return (
        <div className="w-full">
            <div className="flex items-center gap-x-10 my-[27px]">
                <div
                    className="w-6 h-6 cursor-pointer"
                    onClick={() => setIsEditActive(false)}
                >
                    <img
                        src="/icon/Line arrow-right.svg"
                        alt="back button"
                        className="w-full h-full"
                    />
                </div>
                <span className="text-[#222E44] font-bold text-2xl">
                    ویرایش خدمات
                </span>
            </div>
            <div className="w-full flex flex-col gap-y-8">
                <CategoryServicesEdit service={service} />
                <EditService
                    service={service}
                    setIsEditActive={setIsEditActive}
                />
            </div>
        </div>
    )
}

export default EditSection
