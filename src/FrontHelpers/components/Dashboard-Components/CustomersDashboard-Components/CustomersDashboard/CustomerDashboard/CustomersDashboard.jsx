// Funcs
import { useContext, useEffect, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
// styles
import './CustomersDashboard.css'
// Components
import ListOfAllCustomersPage from '../../AllCustomersList/ListOfAllCustomersPage'
import CanceledCustomersPage from '../../CanceledCustomers/CanceledCustomersPage'
import CustomerFeedbackPage from '../../CustomerFeedbacks/CustomerFeedbackPage'
import AddNewCustomerListPage from '../../AddNewCustomerList/AddNewCustomerListPage'
import LeftSidePopUp from '../../../../Public/LeftSidePopUp/LeftSidePopUp'
import LeftSidePopUpNewCustomer from '../../../CalendarDashboard-Components/LeftSidePopUpNewCustomer/LeftSidePopUpNewCustomer'
import BottomPopUp from '../../../../Public/BottomPopUp/BottomPopUp'
import BottomPopUpCustomerChild from '../../../CustomersDashboard-Components/BottomPopUpCustomerChild/BottomPopUpCustomerChild'
import CustomerMobilePanel from '../../CustomerPanel/CustomerMobilePanel'
import StepsFileUploadParent from '../../../../Public/FileUploadPopUp/UploadFilePopUpChildrens/FileUploadSection'
import CustomerPanel from '../../CustomerPanel/CustomerPanel'
import AddNewCrmListMobile from '../../AddNewCrmListMobile/AddNewCrmListMobile'
// Redux
import { useDispatch, useSelector } from 'react-redux'
import { getSalonCRM } from '../../../../../redux/UserPanel/Salon/SalonUserPanelAction'
// context
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
// images
import ArrowDashRight from '../../../../../images/dashboardImages/ArrowDashRight'
import MoreSVG from '../../../../../images/dashboardImages/MoreSVG'
import EditServiceSVG from '../../../../../images/dashboardImages/EditServiceSVG'
import NewServiceSVG from '../../../../../images/dashboardImages/NewServiceSVG'
import RemoveCategorySVG from '../../../../../images/dashboardImages/RemoveCategorySVG'

const CustomersDashboard = () => {
    const { salonID, isMobile, setFilterStatus, setSelectedCustomFilter,setIsOpenFullPopUp } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const mainState = useSelector(
        (state) => state.SalonUserPanelReducer?.Salons[0]?.CRM?.Customers
    )
    const dispatch = useDispatch()

    const [flag, setFlag] = useState(false)
    const [timeFlag, setTimeFlag] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCustomer, setSelectedCustomer] = useState('')
    const [customerID, setCustomerID] = useState('')
    const [csvData, setCsvData] = useState({
        mainData: [],
        filteredData: [],
        ErrorList: [],
    })
    // popups&toggles
    const [customerPanelToggle, setCustomerPanelToggle] = useState(false)
    const [toggle, setToggle] = useState(false)
    const [bottomPopUpToggle, setBottomPopUpToggle] = useState(false)
    const [bottomPopUpSelectedItem, setBottomPopUpSelectedItem] = useState('')
    const [NewCustomerToggle, setNewCustomerToggle] = useState(false)
    const [step, setStep] = useState(1)

    useEffect(() => {
        setSelectedCustomer(lng('ListOfCustomers'))
        const ReqData = {
            salonID,
        }
        if (!mainState) dispatch(getSalonCRM(ReqData))
    }, [mainState])

    const handleSelectedCustomerItem = (title) => {
        setSelectedCustomer(title)
    }
    const handleOpenPopUp = () => {
        setNewCustomerToggle((prev) => !prev)
    }

    const CustomerNameHandler = () => {
        if (!flag) {
            setFilterStatus('alphabet')
            setSelectedCustomFilter(lng('alphabet'))
            setSearchQuery('')
            setFlag(!flag)
        } else {
            setFilterStatus('alphabetDesc')
            setSelectedCustomFilter(lng('alphabet'))
            setSearchQuery('')
            setFlag(!flag)
        }
    }
    const CustomerJoinTimeHandler = () => {
        if (!timeFlag) {
            setFilterStatus('latestCustomers')
            setSelectedCustomFilter(lng('latestCustomers'))
            setSearchQuery('')
            setTimeFlag(!timeFlag)
        } else {
            setFilterStatus('oldestCustomers')
            setSelectedCustomFilter(lng('oldestCustomers'))
            setSearchQuery('')
            setTimeFlag(!timeFlag)
        }
    }

    const menuListDataSmallMenu = [
        {
            ID: 'selectCustomer',
            title: lng('selectCustomers'),
            imageSrc: (
                <NewServiceSVG
                    width="39"
                    height="38"
                    fill="#5D38DE"
                    stroke="#5D38DE"
                />
            ),
        },
        {
            ID: 'output',
            title: lng('output'),
            imageSrc: (
                <EditServiceSVG
                    width="39"
                    height="38"
                    fill="#5D38DE"
                    stroke="#5D38DE"
                />
            ),
        },
        {
            ID: 'addListOfCustomers',
            title: lng('addListOfCustomers'),
            imageSrc: (
                <RemoveCategorySVG
                    width="39"
                    height="38"
                    fill="#5D38DE"
                    stroke="#5D38DE"
                />
            ),
        },
    ]

    const handleSelectAction = (title) => {
        if (title == 'selectCustomers') {
        } else if (title === 'addListOfCustomers') {
            setBottomPopUpSelectedItem('addListOfCustomers')
            setBottomPopUpToggle(false)
        }
    }

    const customerPanelHandler = (id) => {
        setCustomerPanelToggle(!customerPanelToggle)
        setCustomerID(id)
    }

    return (
        <div
            className={`absolute pb-10 ${isMobile ? 'w-full top-[20%] p-3' : 'w-[82%] right-[15.6%] top-[11.5%]'} `}
        >
            <div
                className={`relative  w-full ${isMobile ? 'h-full' : 'flex min-h-screen'}`}
            >
                <div
                    className={`flex justify-between ${isMobile ? 'w-full' : ''}`}
                >
                    {isMobile &&
                    selectedCustomer !== lng('AddingNewCustomersList') &&
                    !customerPanelToggle ? (
                        <div
                            onClick={handleSelectedCustomerItem}
                            className="cursor-pointer pr-2"
                        >
                            <ArrowDashRight
                                width="25"
                                height="25"
                                stroke="#222e44 "
                            />
                        </div>
                    ) : null}
                    {isMobile &&
                    selectedCustomer !== lng('AddingNewCustomersList') &&
                    !customerPanelToggle ? (
                        <div
                            onClick={() =>
                                setBottomPopUpToggle(!bottomPopUpToggle)
                            }
                            className="cursor-pointer"
                        >
                            <MoreSVG
                                width="25"
                                height="25"
                                // strokeColor="#004096"
                            />
                        </div>
                    ) : (
                        ''
                    )}
                </div>
                {/* {isMobile && <div className="h-10 w-full bg-green"></div>} */}
                {selectedCustomer === lng('ListOfCustomers') ? (
                    <ListOfAllCustomersPage
                        title={selectedCustomer}
                        setNewCustomerToggle={setNewCustomerToggle}
                        NewCustomerToggle={NewCustomerToggle}
                        handleOpenPopUp={handleOpenPopUp}
                        csvData={csvData}
                        setCsvData={setCsvData}
                        setSelectedCustomer={setSelectedCustomer}
                        customerPanelHandler={customerPanelHandler}
                        customerPanelToggle={customerPanelToggle}
                        setCustomerPanelToggle={setCustomerPanelToggle}
                        customerID={customerID}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        CustomerNameHandler={CustomerNameHandler}
                        CustomerJoinTimeHandler={CustomerJoinTimeHandler}
                        flag={flag}
                        setIsOpenFullPopUp={setIsOpenFullPopUp}
                    />
                ) : null}
                {selectedCustomer === lng('CanceledCustomers') &&
                    !customerPanelToggle && (
                        <CanceledCustomersPage
                            NewCustomerToggle={NewCustomerToggle}
                            handleOpenPopUp={handleOpenPopUp}
                            title={selectedCustomer}
                            customerPanelHandler={customerPanelHandler}
                            customerPanelToggle={customerPanelToggle}
                            setCustomerPanelToggle={setCustomerPanelToggle}
                            customerID={customerID}
                            searchQuery={searchQuery}
                            setSearchQuery={setSearchQuery}
                            CustomerNameHandler={CustomerNameHandler}
                            CustomerJoinTimeHandler={CustomerJoinTimeHandler}
                        />
                    )}
                {selectedCustomer === lng('CustomersFeedbacks') &&
                    !customerPanelToggle && (
                        <CustomerFeedbackPage
                            NewCustomerToggle={NewCustomerToggle}
                            handleOpenPopUp={handleOpenPopUp}
                            title={selectedCustomer}
                            customerPanelHandler={customerPanelHandler}
                            customerPanelToggle={customerPanelToggle}
                            setCustomerPanelToggle={setCustomerPanelToggle}
                            customerID={customerID}
                            searchQuery={searchQuery}
                            setSearchQuery={setSearchQuery}
                            CustomerNameHandler={CustomerNameHandler}
                            CustomerJoinTimeHandler={CustomerJoinTimeHandler}
                        />
                    )}
                {selectedCustomer === lng('AddingNewCustomersList') &&
                    !isMobile && (
                        <AddNewCustomerListPage
                            csvData={csvData}
                            setCsvData={setCsvData}
                            handleSelectedCustomerItem={
                                handleSelectedCustomerItem
                            }
                            title={selectedCustomer}
                        />
                    )}
                {selectedCustomer === lng('AddingNewCustomersList') &&
                isMobile ? (
                    <AddNewCrmListMobile
                        csvData={csvData}
                        setCsvData={setCsvData}
                        handleSelectedCustomerItem={handleSelectedCustomerItem}
                        title={selectedCustomer}
                    />
                ) : null}
                {NewCustomerToggle && (
                    <LeftSidePopUp handleOpenPopUp={handleOpenPopUp}>
                        <LeftSidePopUpNewCustomer
                            handleNewCustomer={handleOpenPopUp}
                            setToggle={setToggle}
                        />
                    </LeftSidePopUp>
                )}
                {bottomPopUpToggle ? (
                    <BottomPopUp
                        handleOpenBottomPopUp={() =>
                            setBottomPopUpToggle(!bottomPopUpToggle)
                        }
                    >
                        <BottomPopUpCustomerChild
                            setBottomPopUpToggle={setBottomPopUpToggle}
                            handleSelectAction={handleSelectAction}
                            menuListDataSmallMenu={menuListDataSmallMenu}
                        />
                    </BottomPopUp>
                ) : null}
                {bottomPopUpSelectedItem === 'addListOfCustomers' ? (
                    <StepsFileUploadParent
                        setStep={setStep}
                        step={step}
                        csvData={csvData}
                        setCsvData={setCsvData}
                        // componentName={'uploadFilePopUp'}
                    />
                ) : null}
            </div>
            {customerPanelToggle && isMobile ? (
                <CustomerMobilePanel
                    setCustomerPanelToggle={setCustomerPanelToggle}
                    customerID={customerID}
                />
            ) : null}
            {customerPanelToggle && !isMobile ? (
                <CustomerPanel
                    setCustomerPanelToggle={setCustomerPanelToggle}
                    customerID={customerID}
                />
            ) : null}
        </div>
    )
}

export default CustomersDashboard
