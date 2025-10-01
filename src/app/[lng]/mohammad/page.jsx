'use client'
import { salonEditCustomerAction } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

// const TestPage = () => {
//     const stateMy = useSelector(state => state.SalonUserPanelReducer)
//     console.log("stateMy", stateMy)
//     const dispatch = useDispatch()
//     const userSalons = useSelector((state) => state.SalonUserPanelReducer)
//     const salonID = "66c0859305a86ace49298039";
//     useEffect(() => {
//         const ReqBody = {
//             salonID,
//         }
//         if (salonID) {
//             dispatch(getUserSalon(ReqBody))
//             console.log('get Salons fired')
//         }
//     }, [salonID])
//     const Salons = useSelector((state) => state.SalonUserPanelReducer?.Salons)
//     console.log("Salons in mmd", Salons)
//     const sendEditFormData = () => {
//         const Data = {
//             body: {
//                 FullName: "mohammad yyy",
//                 Email: "mohammad@gmail.com",
//                 PhoneNumber: "0990909090",
//                 ProfilePicUrl: "uploades/dwedew/dew",
//                 CalendarColor: "#Fe000FF",
//                 JobTitle: "Hair Specialist",
//                 PersonnelID: "mohammad xo",
//                 Address: "mohammad xo",
//                 Note: "mohammad xo",
//                 StartTime: 18788552245254,
//                 EndTime: 18788552245254,
//                 Settings: "mohammad xo",
//                 WorkExamplePhoto: "mohammad xo",
//                 Services: [
//                     {
//                         serviceID: "66251f43d04890f3db6f73f3",
//                         homeService: true,
//                         allTypes: true
//                     },
//                     {
//                         serviceID: "66290885002ba61d4b343804",
//                         allTypes: true,
//                         homeService: true
//                     }
//                 ],
//             },
//             salonID,
//             specialistID: "67882f9d1247d12c0cd5265d",
//         }
//         dispatch(editSpecialListMember(Data))
//     }
//     return (
//         <div>
//             <button onClick={sendEditFormData} className='p-5 bg-black text-blue-400'>Click Me</button>
//         </div>
//     );
// };

const TestPage = () => {
    const dispatch = useDispatch()
    const fetcher = async () => {
        const Data = {
            salonID: '6873b03b320b503de4dd023e',
            body: {
                FullName: 'sara ahmadi',
                ProfilePicUrl: 'uoloads/dsdssd/dssdsd/dssdsd.png',
                Email: 'LidaBahrami@gmail,com',
                PhoneNumber: '09115596820',
                CalendarColor: '#Fe000FF',
                JobTitle: 'Hair Specialist',
                StartTime: 18788552245254,
                EndTime: 18788552245254,
                Note: 'here will write note!',

                Settings: {
                    accessLevel: 'Low',
                },
            },
        }
        try {
            const res = await dispatch(salonEditCustomerAction(Data))
            console.log({ res })
        } catch (error) {
            console.log({ error })
        }
    }

    useEffect(() => {
        fetcher()
    }, [])

    return <div className="min-h-svh w-full bg-darkGray"></div>
}
export default TestPage
