import Papa from 'papaparse'
import { useDispatch } from 'react-redux'
// import { ADD_CSV_CUSTOMERS } from '../../../../redux/UserPanel/Crm/CrmTypes'
// components
import TrashSVG from '../../../../images/dashboardImages/TrashSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

function StepThreeChildren({
    componentName,
    fileData,
    setFileData,
    setStep,
    isMobile,
}) {
    const dispatch = useDispatch()
    const lng = FrontLang('dashboard')

    // const handleParseAndDispatch = () => {
    //     Papa.parse(fileData, {
    //         header: true,
    //         skipEmptyLines: true,
    //         complete: function (results) {
    //             console.log('Parsed CSV:', results.data)
    //             dispatch({
    //                 type: ADD_CSV_CUSTOMERS,
    //                 payload: results.data,
    //             })
    //             setStep(4)
    //         },
    //         error: function (err) {
    //             console.error('CSV parse error:', err)
    //         },
    //     })
    // }

    // console.log(fileData)

    const deleteHandler = () => {
        setStep(1)
        setFileData('')
    }

    return (
        <div className="flex flex-col items-center gap-[50px] w-full">
            <div
                className={`min-h-[192px] flex flex-col py-7 gap-6 ${
                    isMobile
                        ? 'w-full'
                        : "first-letter:border-[1px] px-6 border-[#222E4466] rounded-[20px] bg-white w-full"
                }`}
            >
                <div
                    className="w-full flex items-center px-6 h-[60px] text-white bg-[#03A65A] rounded-[10px]"
                >
                    <p className="md:text-[20px] max-sm:text-[13px] font-semibold">
                        {lng('fileIsReadyForCheck')}
                    </p>
                </div>
                <div
                    className="w-full justify-between px-4 flex items-center h-[60px] border-[1px] border-[#222E4466] bg-[#fffff] rounded-[10px]"
                >
                    <div className="flex flex-col items-start">
                        <p className='max-md:text-[13px]'>{fileData.name}</p>
                        <p className="md:text-[14px] text-[11px] text-[#222E4466]">
                            {fileData?.size} & {fileData?.type}
                        </p>
                    </div>
                    <div onClick={deleteHandler} className="cursor-pointer">
                        <TrashSVG />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StepThreeChildren
