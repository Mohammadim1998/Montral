import { useContext, useEffect, useState } from 'react'
import TableLabelBar from '../../../Public/TableLabelBar/TableLabelBar'
import CustomersInputTable from '../../../Dashboard-Components/CustomersDashboard-Components/AllCustomersList/CustomersInputTable/CustomersInputTable'
import CustomerFileErrorPage from '../../../Dashboard-Components/CustomersDashboard-Components/AllCustomersList/CustomerFileErrorPage/CustomerErrorFileTable'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { salonAddCustomerAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
// import { addCustomersFromCSV } from '../../../../redux/UserPanel/Crm/CrmActions' // وارد کردن اکشن
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

function StepFourChildren({ componentName, setStep, csvData, errorCustomer }) {
    const { salonID, setRefreshCRM, setCsvFilteredContextData } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [SelectedCategory, setSelectedCategory] = useState('ورودی ها')

    const labelsInputData = [
        {
            FullName: lng('fullName'),
            PhoneNumber: lng('phoneNumber'),
            email: lng('email'),
            view: lng('view'),
            discount: lng('discount'),
            joinDate: lng('membershipDate'),
        },
    ]
    const labelsErrorData = [
        {
            errorType: lng('نوع خطا'),
            errorReason: lng('دلیل خطا'),
            name: lng('name'),
            lastName: lng('lastName'),
            phoneNumber: lng('phoneNumber'),
            email: lng('email'),
        },
    ]

    const csvFilteredData = csvData.map((item) => {
        return {
            FullName: item['FullName'],
            email: item['email'],
            PhoneNumber: item['PhoneNumber'],
            // view: item['بازدید'],
            // discount: item['تخفیف'],
            // joinDate: item['شروع عضویت'],
        }
    })

    useEffect(() => {
        setCsvFilteredContextData(csvFilteredData)
    }, [SelectedCategory])

    return (
        <div className="w-full py-8 px-5 flex flex-col items-center mb-8 gap-6 min-h-[512px] rounded-[10px] bg-white border border-[#222E4466]">
            <div className="w-full flex items-center gap-6 px-6 h-[80px] rounded-[10px] bg-[#B1C9E933]">
                <div
                    onClick={() => setSelectedCategory('ورودی ها')}
                    className={`text-[#222E4466] cursor-pointer ${SelectedCategory === 'ورودی ها' && 'text-[#222E44] text-[20px] border-b-[2px] border-primary'} flex items-center py-2`}
                >
                    <p>ورودی ها ({csvData?.length})</p>
                </div>
                <div
                    onClick={() => setSelectedCategory('خطاها')}
                    className={`text-[#222E4466] cursor-pointer ${SelectedCategory === 'خطاها' && 'text-[#222E44] text-[20px] border-b-[2px] border-primary'} flex items-center py-2`}
                >
                    <p>خطاها ({errorCustomer?.length})</p>
                </div>
            </div>
            {SelectedCategory === 'ورودی ها' && (
                <div className="w-full overflow-x-auto">
                    <TableLabelBar
                        labelsData={labelsInputData}
                        SelectedCategory={SelectedCategory}
                    />
                    <CustomersInputTable ContentInputData={csvFilteredData} />
                </div>
            )}
            {SelectedCategory === 'خطاها' && (
                <div className="w-full overflow-x-auto">
                    <TableLabelBar
                        labelsData={labelsErrorData}
                        SelectedCategory={SelectedCategory}
                    />
                    <CustomerFileErrorPage
                        ContentErrorFileData={errorCustomer}
                    />
                </div>
            )}
        </div>
    )
}

export default StepFourChildren
