
const ServicesBox = ({
    OrdersData,
    selectedCustomer,
    lng,
    checkBoxHandler,
    selectedService
}) => {

    return (
        <div>
            {
                OrdersData.CustomerOrders.length && selectedCustomer.userID ? (

                    <p className='text-[18px] font-medium'>{lng('services')}</p>
                ) : null
            }
            {
                OrdersData.CustomerOrders.length && selectedCustomer.userID ? (
                    <div className='flex flex-col mt-1 border-[1px] border-[#7a7878] w-full p-4 rounded-xl'>
                        {

                            OrdersData?.CustomerOrders?.map((order) => (
                                <div
                                    key={order._id}
                                    className='border-b-[1px] last:border-b-0  border-[#5325b69b]'
                                // className="p-2 h-[50px] flex justify-between cursor-pointer items-center even:bg-mainWhite odd:bg-secondary"
                                >
                                    {order.orderedServices.map((item, index) => (
                                        <div
                                            key={item._id}
                                            className='py-4 flex justify-between items-center'
                                        >
                                            <div className='flex items-center gap-4 h-[65px] justify-between'>
                                                <div>
                                                    <input
                                                        checked={order._id === selectedService._id}
                                                        onChange={(e) => checkBoxHandler(e, order)}
                                                        className='h-[15px] w-[15px]'
                                                        type="checkbox"
                                                        name="" id=""
                                                    />
                                                </div>
                                                <div className='flex flex-col h-full justify-between'>
                                                    <p className="text-[16px] font-medium">
                                                        {item?.name}
                                                    </p>

                                                    <p className="text-[14px] text-[#757474e6]">
                                                        {item.specialistName}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col h-[65px] justify-between">
                                                <p className='font-medium text-[16px]'>
                                                    1403/03/03
                                                </p>
                                                <p className='text-[#757474e6] text-[14px]'>
                                                    {item?.Price?.value} {lng('thousandTomans')}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))

                        }

                    </div>
                ) : null
            }
        </div>
    );
};

export default ServicesBox;