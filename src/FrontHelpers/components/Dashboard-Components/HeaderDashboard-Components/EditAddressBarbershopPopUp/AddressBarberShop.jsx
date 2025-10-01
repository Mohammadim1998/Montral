import ShopSVG from '../../../../images/dashboardImages/ShopSVG'

const AddressBarberShop = ({ number , data , index }) => {
    return (
        <div className="flex flex-col md:flex-row md:gap-8" key={index ? index : ""}>
            <div className="flex">
                <div className="w-12 h-12 scale-75 md:scale-100 flex-shrink-0 rounded-lg flex justify-center items-center bg-[#B1C9E9]">
                    <ShopSVG width="25" height="25" stroke="#5D38DE" />
                </div>
                <p className="text-tertiary md:text-lg md:hidden self-end mb-1">
                    شعبه شماره {number}
                </p>
            </div>
            <div className="flex flex-col justify-between w-full">
                <p className="text-tertiary md:text-lg hidden md:block">
                    شعبه شماره {number}
                </p>
                <p className="text-[#2F2E4180] text-[13px] md:text-[16px]">
                    {data?.LocationData?.City?.name},{' '}
                    {data?.LocationData?.State?.name},{' '}
                    {data?.LocationData?.Alley}, پلاک{' '}
                    {data?.LocationData?.Plate}
                </p>
            </div>
        </div>
    )
}

export default AddressBarberShop
