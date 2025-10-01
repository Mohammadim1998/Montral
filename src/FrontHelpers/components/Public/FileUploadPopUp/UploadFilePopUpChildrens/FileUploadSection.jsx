import { useContext, useRef, useState } from 'react'
import StepTwoChildren from './StepTwoChildren'
import StepThreeChildren from './StepThreeChildren'
import StepFourChildren from './StepFourChildren'
import Papa from 'papaparse'
import { FileUploader } from 'react-drag-drop-files'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import UploadDocumentSVG from '../../../../images/dashboardImages/UploadDocumentSVG'

const StepsFileUploadParent = ({
    handleSelectedCustomerItem,
    step,
    csvData,
    setStep,
    componentName,
    setCsvData,
}) => {
    const { isMobile } = useContext(BusinessDashboard)

    const lng = FrontLang('dashboard')
    const [fileData, setFileData] = useState(null)
    const [errorCustomer, setErrorCustomer] = useState([])
    const fileRef = useRef()

    console.log(errorCustomer)

    const csvReader = async (e) => {
        setFileData(e)
        setStep(2)
        Papa.parse(e, {
            header: true,
            skipEmptyLines: true,
            download: false,
            delimiter: ',',
            worker: true,
            complete: (result) => {
                console.log(result)

                const fullNameRegex = /^[a-zA-Z\s]+$/

                const filteredResult = result?.data.filter(
                    (item) =>
                        item.FullName &&
                        fullNameRegex.test(item.FullName.trim())
                )

                const filteredErrors = result?.data.filter(
                    (item) =>
                        !item.FullName ||
                        !fullNameRegex.test(item.FullName.trim())
                )

                setCsvData({
                    mainData: result.data,
                    filteredData: filteredResult,
                    ErrorList: filteredErrors,
                })

                if (result.data?.length) {
                    setStep(3)
                }
            },
            error: (error) => {
                console.error('Error parsing CSV:', error)
            },
        })
    }

    const fileTypes = ['csv']
    return (
        <div className="flex justify-center items-center w-full">
            {step === 1 && (
                <div
                    className={`flex lg:w-[340px] w-full items-center justify-center mt-4 rounded-[20px] h-[180px] 
                    ${componentName === 'addCustomersList' && 'lg:w-[381px] h-[200px]'}
                    ${componentName === 'uploadFilePopUp' && 'lg:w-[566px] h-[297px]'}
                    `}
                >
                    <div
                        onClick={() => fileRef?.current?.click()}
                        className="flex cursor-pointer h-full w-full my-4 rounded-[20px] bg-white flex-col justify-center items-center transition-all duration-300 ease-in-out"
                    >
                        <div className="flex flex-col justify-center items-center">
                            <UploadDocumentSVG />
                            <p className="text-[#222E44] text-[14px] mt-4">{lng("uploadCSV")}</p>
                        </div>
                        <input
                            ref={fileRef}
                            type="file"
                            accept=".csv"
                            className="hidden"
                            onChange={(e) => {
                                if (e.target.files.length) {
                                    csvReader(e.target.files[0])
                                }
                            }}
                        />
                    </div>
                </div>
            )}
            {step === 2 && (
                <StepTwoChildren step={step} componentName={componentName} />
            )}
            {step === 3 && (
                <StepThreeChildren
                    setFileData={setFileData}
                    setStep={setStep}
                    fileData={fileData}
                    componentName={componentName}
                />
            )}
            {step === 4 && (
                <StepFourChildren
                    errorCustomer={csvData.ErrorList}
                    csvData={csvData.mainData}
                    setStep={setStep}
                    componentName={componentName}
                />
            )}
        </div>
    )
}

export default StepsFileUploadParent
