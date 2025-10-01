import { useContext, useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
// images & svg
import AddCircleSVG from '@src/FrontHelpers/images/dashboardImages/AddCalendar'
import AddSpecialistSVG from '@src/FrontHelpers/images/dashboardImages/AddSpecialistSVG'
import TrashSVG from '@src/FrontHelpers/images/dashboardImages/TrashSVG'
import EditFrameSVG from '@src/FrontHelpers/images/dashboardImages/EditFrameSVG'
import TimeSVG from '@src/FrontHelpers/images/dashboardImages/TimeSVG'
import Edit3dotSVG from '@src/FrontHelpers/images/dashboardImages/Edit3dotSVG'
import ImageProfile from '../../HeaderDashboard-Components/ImageProfile/ImageProfile'
// components
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'
// context
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import { useMockData } from '@src/context/MockDataProvider'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'

const PricingForPerPerson = ({
    isSalon,
    isProfilePage,
    title,
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
    handleClosePopUp,
    editedService,
}) => {
    const {
        isMobile,
        finalData,
        setSelectedItemSide,
        setSelectedItemSideForRes,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const { timeOptions } = useMockData()

    const [personnel, setPersonnel] = useState({})
    const [deletePopUp, setDeletePopUp] = useState(false)
    const [flag, setFlag] = useState(true)
    const [popUpFlag, setpopUpFlag] = useState(false)
    const [imageError, setImageError] = useState({})

    const [selectedSpecialist, setSelectedSpecialist] = useState(
        specialListTeamMembersMain || editedService?.ServiceEmployers || []
    )
    const [selectedSpecialists, setSelectedSpecialists] = useState(
        specialListTeamMembersMain || editedService?.ServiceEmployers || []
    )

    const [editingSpecialistID, setEditingSpecialistID] = useState(null)
    const [editFields, setEditFields] = useState({
        time: '',
        type: '',
        value: '',
    })
    const actionPopupRef = useRef(null)
    const actionButtonRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                actionPopupRef.current &&
                !actionPopupRef.current.contains(e.target) &&
                actionButtonRef.current &&
                !actionButtonRef.current.contains(e.target)
            ) {
                actionPopupRef.current.classList.replace('flex', 'hidden')
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const handleOpenFullPopUp = () => {
        setpopUpFlag(true)
    }

    const handleCloseFullPopUp = () => {
        setpopUpFlag(false)
    }

    const filterSelectedSpecialist = (e, Specialist) => {
        if (e.nodeName === 'INPUT') {
            const specialistId = Specialist._id
            if (
                selectedSpecialist.some(
                    (item) => (item.specialistID || item._id) === specialistId
                )
            ) {
                setSelectedSpecialist((prev) =>
                    prev.filter(
                        (el) => (el.specialistID || el._id) !== specialistId
                    )
                )
            } else {
                setSelectedSpecialist((prev) => [
                    ...prev,
                    {
                        specialistID: specialistId,
                        specialistName:
                            Specialist.FullName || Specialist.specialistName,
                        time: { value: '20', unit: 'min' },
                        type: 'constantPrice',
                        value: 3500000,
                    },
                ])
            }
        }
    }

    const changePriceDataHandler = (items, edit) => {
        if (edit) {
            setSpecialListTeamMembersMain((prev) => [
                ...prev,
                {
                    specialistID: items.specialistID || items._id,
                    specialistName: items.FullName || items.specialistName,
                    time: items.time || { value: '20', unit: 'min' },
                    type: items.type || 'constantPrice',
                    value: items.value || 3500000,
                },
            ])
        } else {
            const newItems = items.map((item) => ({
                specialistID: item.specialistID || item._id,
                specialistName: item.FullName || item.specialistName,
                time: item.time || { value: '20', unit: 'min' },
                type: item.type || 'constantPrice',
                value: item.value || 3500000,
            }))
            setSpecialListTeamMembersMain(newItems)
        }
    }

    const arrayAreEqual = (arr1, arr2) => {
        if (arr1.length !== arr2.length) return false
        const arr1IDs = arr1.map((i) =>
            isProfilePage ? i.specialistID : i._id
        )
        const arr2IDs = arr2.map((i) =>
            isProfilePage ? i.specialistID : i._id
        )
        return (
            arr1IDs.every((id) => arr2IDs.includes(id)) &&
            arr2IDs.every((id) => arr1IDs.includes(id))
        )
    }

    const addSelectedSpecialist = () => {
        const isInitialEmpty = finalData[0]?.Specialists?.length === 0
        const noSelection = selectedSpecialist.length === 0
        const hasChanges = !arrayAreEqual(
            selectedSpecialist,
            selectedSpecialists
        )

        if ((isInitialEmpty || noSelection) && !hasChanges) {
            handleClosePopUp()
            setSelectedItemSide('members')
            setSelectedItemSideForRes('members')
            return
        }

        if (!hasChanges) {
            setpopUpFlag(false)
            return
        }

        const newItems = selectedSpecialist.filter(
            (item) =>
                !selectedSpecialists.some(
                    (existing) =>
                        (existing.specialistID || existing._id) ===
                        (item.specialistID || item._id)
                )
        )

        const removedItems = selectedSpecialists.filter(
            (existing) =>
                !selectedSpecialist.some(
                    (item) =>
                        (item.specialistID || item._id) ===
                        (existing.specialistID || existing._id)
                )
        )

        if (removedItems.length > 0) {
            removedItems.forEach((item) => {
                toast.error(
                    `${item.specialistName || item.FullName} ${lng('deletedFromPersonnelList')}`
                )
            })
            const updatedSelectedSpecialists = selectedSpecialists.filter(
                (existing) =>
                    !removedItems.some(
                        (item) =>
                            (item.specialistID || item._id) ===
                            (existing.specialistID || existing._id)
                    )
            )
            changePriceDataHandler(updatedSelectedSpecialists)
            setSelectedSpecialists(updatedSelectedSpecialists)
        }

        if (newItems.length > 0) {
            newItems.forEach((item) => {
                toast.success(
                    `${item.specialistName || item.FullName} ${lng('addedToPricing')}`
                )
                changePriceDataHandler(
                    {
                        specialistID: item.specialistID || item._id,
                        specialistName: item.specialistName || item.FullName,
                        time: item.time || { value: '20', unit: 'min' },
                        type: item.type || 'constantPrice',
                        value: item.value || 3500000,
                    },
                    true
                )
            })
        }

        setSelectedSpecialists(selectedSpecialist)
        setpopUpFlag(false)
        setFlag(false)
    }

    const openDeletePopUpCloseAction = (e, member) => {
        e.currentTarget.parentNode.classList.replace('flex', 'hidden')
        openDeletePopUp(member)
    }
    const openDeletePopUp = (member) => {
        setPersonnel(member)
        setDeletePopUp(true)
    }

    const handleActionPopUp = (e) => {
        const currentPopup = e.currentTarget.nextElementSibling

        document.querySelectorAll('.action-popup').forEach((popup) => {
            if (popup !== currentPopup && popup.classList.contains('flex')) {
                popup.classList.replace('flex', 'hidden')
            }
        })

        if (currentPopup.classList.contains('hidden')) {
            currentPopup.classList.replace('hidden', 'flex')
        } else {
            currentPopup.classList.replace('flex', 'hidden')
        }
    }

    const deletePerson = (Specialist) => {
        const specialistId = Specialist.specialistID || Specialist._id
        const filteredSpecialists = selectedSpecialists.filter(
            (el) => (el.specialistID || el._id) !== specialistId
        )
        const filteredSpecialist = selectedSpecialist.filter(
            (el) => (el.specialistID || el._id) !== specialistId
        )

        setSelectedSpecialists(filteredSpecialists)
        setSelectedSpecialist(filteredSpecialist)
        changePriceDataHandler(filteredSpecialists)

        toast.error(
            `${Specialist.specialistName || Specialist.FullName} ${lng('deletedFromPersonnelList')}`
        )
        setDeletePopUp(false)
    }

    useEffect(() => {
        if (Array.isArray(selectedSpecialists)) {
            if (selectedSpecialists.length == 0) setFlag(true)
            else if (selectedSpecialists.length !== 0) setFlag(false)
        } else {
            setSelectedSpecialist([])
            setSelectedSpecialists([])
            setSpecialListTeamMembersMain([])
        }
    }, [selectedSpecialists])

    useEffect(() => {
        if (editedService) {
            setSelectedSpecialists(
                editedService?.ServiceEmployers || specialListTeamMembersMain
            )
            setSelectedSpecialist(
                editedService?.ServiceEmployers || specialListTeamMembersMain
            )
        } else {
            setSelectedSpecialists(specialListTeamMembersMain)
            setSelectedSpecialist(specialListTeamMembersMain)
        }
    }, [editedService])

    return (
        <>
            <div
                onClick={() => (popUpFlag ? handleCloseFullPopUp() : null)}
                className={`${popUpFlag ? 'OverlayMori' : ''}`}
            ></div>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id={isSalon ? 'ListOfPersonnel' : 'advancedSettings'}
            >
                <div>
                    {isProfilePage
                        ? lng('ListOfPersonnel')
                        : lng('advancedSettings')}
                </div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={` ${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-28 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <div
                    className={`flex justify-between items-center ${isSalon ? (isMobile ? 'flex-col gap-4 text-center' : '') : ''}`}
                >
                    <h3
                        className={
                            isSalon
                                ? 'text-[#575757] !text-[12px] md:!text-[16px]'
                                : 'text-[18px] md:text-[20px]'
                        }
                    >
                        {title}
                    </h3>
                    <div
                        className="py-2 px-4 rounded-full flex items-center justify-between text-[#004097] bg-[#F3F8FF] text-[14px] cursor-pointer"
                        onClick={handleOpenFullPopUp}
                    >
                        <AddCircleSVG width="25" stroke="#004097" />
                        {lng('addTeamMember')}
                    </div>
                </div>

                {flag && (
                    <div className="flex flex-col justify-center gap-5 items-center mt-5">
                        <AddSpecialistSVG />
                        <h2>{lng('StillYouDontAddTeamMember')}</h2>
                    </div>
                )}
                {Array.isArray(selectedSpecialists)
                    ? selectedSpecialists?.length !== 0 && (
                          <>
                              <div className="hidden md:flex justify-between items-center gap-5 w-full [&>h3]:w-1/4 text-[#292D32] mt-10 mr-12">
                                  <h3 className="mb-2 text-[12px] md:text-[16px]  mr-[70px]">
                                      {lng('Personnel')}
                                  </h3>
                                  <h3 className="mb-2 text-[12px] md:text-[16px]">
                                      {lng('periodOfTime')}
                                  </h3>
                                  <h3 className="mb-2 text-[12px] md:text-[16px]">
                                      {lng('ServiceType')}
                                  </h3>
                                  <h3 className="mb-2 text-[12px] md:text-[16px]">
                                      {lng('price')}
                                  </h3>
                              </div>
                              {selectedSpecialists?.map((item, index) => (
                                  <div
                                      className={`flex items-center justify-between my-5 pl-2 flex-col md:flex-row relative ${isMobile ? 'border border-[#E5E5E5] rounded-lg min-h-[120px] mt-8' : ''}`}
                                      key={index}
                                  >
                                      <div
                                          className={`flex items-center gap-2 ${isMobile ? 'absolute right-4 top-4' : 'w-[30%]'}`}
                                      >
                                          <span
                                              className="bg-[#FFD9D9] md:min-w-[30px] h-[30px] xl:w-[50px] xl:h-[50px] rounded-md hidden md:flex items-center justify-center cursor-pointer"
                                              onClick={() =>
                                                  openDeletePopUp(item)
                                              }
                                          >
                                              <TrashSVG className="[&>path]:stroke-[#E12E2E] md:scale-75 xl:scale-100" />
                                          </span>
                                          <span
                                              className="bg-[#E7F1FF] md:min-w-[30px] h-[30px] xl:w-[50px] xl:h-[50px] rounded-md hidden md:flex items-center justify-center cursor-pointer"
                                              onClick={() => {
                                                  setEditingSpecialistID(
                                                      item.specialistID ||
                                                          item._id
                                                  )
                                                  setEditFields({
                                                      time:
                                                          item?.time?.value ||
                                                          '20',
                                                      type:
                                                          item?.type ||
                                                          'constantPrice',
                                                      value:
                                                          item?.value ||
                                                          3500000,
                                                  })
                                              }}
                                          >
                                              <EditFrameSVG
                                                  className="[&>path]:stroke-[#004097] md:scale-75 xl:scale-100"
                                                  width="25"
                                                  height="25"
                                              />
                                          </span>
                                          <div className="flex items-center gap-3 whitespace-nowrap min-w-[170px]">
                                              <div
                                                  className={`w-8 md:w-7 h-8 md:h-7 rounded-full`}
                                              >
                                                  {item.ProfilePicUrl &&
                                                  !imageError[
                                                      item.specialistID ||
                                                          item._id
                                                  ] ? (
                                                      <img
                                                          className="w-full h-full rounded-full object-cover"
                                                          src={
                                                              item.ProfilePicUrl
                                                          }
                                                          onError={() =>
                                                              setImageError(
                                                                  (prev) => ({
                                                                      ...prev,
                                                                      [item.specialistID ||
                                                                      item._id]:
                                                                          true,
                                                                  })
                                                              )
                                                          }
                                                      />
                                                  ) : (
                                                      <div className="[&>div]:w-10 [&>div]:!mt-0 relative bottom-1">
                                                          <ImageProfile />
                                                      </div>
                                                  )}
                                              </div>
                                              <span>
                                                  {item.FullName ||
                                                      item.specialistName}
                                              </span>
                                          </div>
                                      </div>
                                      <div
                                          className={`text-[#575757] ${isMobile ? 'flex items-center gap-2 absolute right-4 bottom-4' : 'w-1/4 mr-24 whitespace-nowrap'}`}
                                      >
                                          <TimeSVG className="md:hidden" />
                                          {editingSpecialistID ===
                                          (item.specialistID || item._id) ? (
                                              <select
                                                  className="border rounded md:rounded-[10px] px-2 py-1 xl:py-2.5 max-xl:text-[13px] bg-transparent"
                                                  value={editFields.time}
                                                  onChange={(e) =>
                                                      setEditFields({
                                                          ...editFields,
                                                          time: e.target.value,
                                                      })
                                                  }
                                              >
                                                  {timeOptions.map((opt) => (
                                                      <option
                                                          key={opt.value}
                                                          value={opt.value}
                                                      >
                                                          {opt.label}
                                                      </option>
                                                  ))}
                                              </select>
                                          ) : (
                                              <span>
                                                  {item?.time?.value
                                                      ? timeOptions.find(
                                                            (opt) =>
                                                                opt.value ===
                                                                Math.floor(
                                                                    item.time
                                                                        .value
                                                                )
                                                        )?.label
                                                      : lng('20minutes')}
                                              </span>
                                          )}
                                      </div>

                                      <div
                                          className={`${isMobile ? 'bg-[#EEF5FF] px-4 py-2 rounded-full text-center text-[12px] text-primary absolute left-14 top-4' : 'pr-10 md:w-1/6 xl:w-1/4'}`}
                                      >
                                          {editingSpecialistID ===
                                          (item.specialistID || item._id) ? (
                                              <select
                                                  className="border rounded md:rounded-[10px] px-2 py-1 xl:py-2.5 max-xl:text-[13px] bg-transparent"
                                                  value={editFields.type}
                                                  onChange={(e) =>
                                                      setEditFields({
                                                          ...editFields,
                                                          type: e.target.value,
                                                      })
                                                  }
                                              >
                                                  <option value="constantPrice">
                                                      {lng('constantPrice')}
                                                  </option>
                                                  <option value="variable">
                                                      {lng('variable')}
                                                  </option>
                                              </select>
                                          ) : (
                                              <>
                                                  <span>
                                                      {lng(
                                                          item?.type ===
                                                              'constantPrice'
                                                              ? 'constantPrice'
                                                              : 'variable'
                                                      )}
                                                  </span>
                                              </>
                                          )}
                                      </div>
                                      <div
                                          className={`${isMobile ? 'bg-[#F8F8F8] py-2 px-3 rounded-full scale-125 absolute left-4 top-[19px] cursor-pointer' : 'hidden'}`}
                                          onClick={(e) => handleActionPopUp(e)}
                                          ref={actionButtonRef}
                                      >
                                          <Edit3dotSVG />
                                      </div>
                                      <div
                                          className="action-popup w-[176px] h-[96px] bg-white rounded-lg p-1 absolute left-12 top-6 flex-col gap-1 border z-50 hidden md:hidden"
                                          ref={actionPopupRef}
                                      >
                                          <div
                                              className="flex items-center gap-2 p-2 cursor-pointer rounded-xl hover:bg-[#F9F9F9]"
                                              onClick={(e) => {
                                                  const actionMenu =
                                                      e.currentTarget.closest(
                                                          '.action-popup'
                                                      )
                                                  if (actionMenu) {
                                                      actionMenu.classList.replace(
                                                          'flex',
                                                          'hidden'
                                                      )
                                                  }
                                                  setEditingSpecialistID(
                                                      item.specialistID ||
                                                          item._id
                                                  )
                                                  setEditFields({
                                                      time:
                                                          item?.time?.value ||
                                                          '20',
                                                      type:
                                                          item?.type ||
                                                          'constantPrice',
                                                      value:
                                                          item?.value ||
                                                          3500000,
                                                  })
                                              }}
                                          >
                                              <EditFrameSVG
                                                  className="[&>path]:stroke-[#575757]"
                                                  width="20"
                                                  height="20"
                                              />
                                              <h4 className="text-[#575757]">
                                                  {lng('edit')}
                                              </h4>
                                          </div>
                                          <div
                                              className="flex items-center gap-2 p-2 cursor-pointer rounded-xl hover:bg-[#F9F9F9]"
                                              onClick={(e) => {
                                                  const actionMenu =
                                                      e.currentTarget.closest(
                                                          '.action-popup'
                                                      )
                                                  if (actionMenu) {
                                                      actionMenu.classList.replace(
                                                          'flex',
                                                          'hidden'
                                                      )
                                                  }
                                                  openDeletePopUpCloseAction(
                                                      e,
                                                      item
                                                  )
                                              }}
                                          >
                                              <TrashSVG className="[&>path]:stroke-[#E12E2E]" />
                                              <h4 className="text-[#E12E2E]">
                                                  {lng('delete')}
                                              </h4>
                                          </div>
                                      </div>

                                      <div
                                          className={`flex items-center justify-between ${isMobile ? 'absolute left-4 bottom-4 flex-row-reverse gap-2' : 'pr-14 w-1/4 gap-2'}`}
                                      >
                                          <span className="text-[#004096]">
                                              {lng('Toman')}
                                          </span>
                                          {editingSpecialistID ===
                                          (item.specialistID || item._id) ? (
                                              <input
                                                  type="number"
                                                  className="border rounded md:rounded-[10px] px-2 py-1 xl:py-2.5 w-[100px] max-lg:text-[13px]"
                                                  value={editFields.value}
                                                  onChange={(e) =>
                                                      setEditFields({
                                                          ...editFields,
                                                          value: e.target.value,
                                                      })
                                                  }
                                              />
                                          ) : (
                                              <span className="text-[#575757]">
                                                  {new Intl.NumberFormat(
                                                      'fa-IR'
                                                  ).format(
                                                      item?.value || 3500000
                                                  )}
                                              </span>
                                          )}
                                      </div>
                                      {editingSpecialistID ===
                                          (item.specialistID || item._id) && (
                                          <div className="flex gap-3 items-center justify-center h-11 xl:h-16 absolute -bottom-14 xl:-bottom-[70px] z-[30] max-md:bottom-2 bg-white w-full">
                                              <button
                                                  className="bg-primary text-white px-4 py-1 rounded-[6px]"
                                                  onClick={() => {
                                                      const updatedSpecialists =
                                                          selectedSpecialists.map(
                                                              (specialist) =>
                                                                  (specialist.specialistID ||
                                                                      specialist._id) ===
                                                                  (item.specialistID ||
                                                                      item._id)
                                                                      ? {
                                                                            ...specialist,
                                                                            time: {
                                                                                value: editFields.time,
                                                                                unit: 'min',
                                                                            },
                                                                            type: editFields.type,
                                                                            value: Number(
                                                                                editFields.value
                                                                            ),
                                                                        }
                                                                      : specialist
                                                          )
                                                      setSelectedSpecialists(
                                                          updatedSpecialists
                                                      )
                                                      setSpecialListTeamMembersMain(
                                                          updatedSpecialists
                                                      )
                                                      toast.success(
                                                          lng(
                                                              'specialistServiceUpdatedSuccessfully'
                                                          )
                                                      )
                                                      setEditingSpecialistID(
                                                          null
                                                      )
                                                  }}
                                              >
                                                  {lng('save')}
                                              </button>
                                              <button
                                                  className="border px-4 py-1 rounded-[6px] bg-white"
                                                  onClick={() =>
                                                      setEditingSpecialistID(
                                                          null
                                                      )
                                                  }
                                              >
                                                  {lng('cancellation')}
                                              </button>
                                          </div>
                                      )}
                                  </div>
                              ))}
                              {editingSpecialistID && (
                                  <div className="h-5"></div>
                              )}
                          </>
                      )
                    : null}
            </div>

            {popUpFlag && (
                <div className="fixed z-[70] bg-mainWhite max-h-[500px] w-[90%] md:w-[30%] top-[20%] md:left-[35%] rounded-[20px] p-5">
                    <h3 className="text-[20px] text-center text-[#292D32] mb-5">
                        {lng('selectYourPersonnel')}
                    </h3>
                    {finalData[0]?.Specialists.length == 0 && (
                        <div className="flex flex-col justify-center gap-5 items-center">
                            <AddSpecialistSVG />
                            <h2>{lng('StillYouDontAddTeamMember')}</h2>
                        </div>
                    )}
                    <div className="overflow-y-auto max-h-[300px]">
                        {finalData[0]?.Specialists?.map((item, index) => (
                            <label
                                className="flex items-center justify-between p-2 hover:bg-[#F6F6F6] rounded-lg my-2"
                                key={index}
                                htmlFor={index}
                                onClick={(e) =>
                                    filterSelectedSpecialist(e.target, item)
                                }
                            >
                                <span>{item.FullName}</span>
                                <input
                                    type="checkbox"
                                    id={index}
                                    className="scale-125"
                                    defaultChecked={selectedSpecialists.some(
                                        isProfilePage
                                            ? (el) =>
                                                  el.specialistID === item._id
                                            : (el) =>
                                                  (el.specialistID ||
                                                      el._id) === item._id
                                    )}
                                />
                            </label>
                        ))}
                    </div>
                    <div className="flex justify-between items-center mt-5 gap-5">
                        <div
                            className="py-2 w-1/2 text-center bg-[#004096] text-white rounded-xl cursor-pointer"
                            onClick={addSelectedSpecialist}
                        >
                            {lng('add')}
                        </div>
                        <div
                            className="py-2 w-1/2 text-center border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                            onClick={handleCloseFullPopUp}
                        >
                            {lng('determent')}
                        </div>
                    </div>
                </div>
            )}

            {deletePopUp && (
                <FullScreenPopUp className="!bg-[#00000070]">
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="w-[500px] h-[300px] bg-white border-2 border-[#E2E2E2] rounded-lg flex flex-col justify-around items-center pt-2">
                            <TrashSVG className="[&>path]:stroke-[#E12E2E] scale-[300%]" />
                            <h2 className="text-[22px] text-center">
                                {lng('isDelete')}{' '}
                                {personnel.FullName || personnel.specialistName}{' '}
                                {lng('areYouSure')}
                            </h2>
                            <div className="flex w-[85%] md:w-[70%] justify-between items-center gap-5">
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] bg-[#004096] text-white rounded-lg cursor-pointer"
                                    onClick={() => deletePerson(personnel)}
                                >
                                    {lng('yes')}
                                </div>
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] border border-[#004096] text-[#004096] rounded-lg cursor-pointer"
                                    onClick={() => setDeletePopUp(false)}
                                >
                                    {lng('no')}
                                </div>
                            </div>
                        </div>
                    </div>
                </FullScreenPopUp>
            )}
        </>
    )
}

export default PricingForPerPerson
