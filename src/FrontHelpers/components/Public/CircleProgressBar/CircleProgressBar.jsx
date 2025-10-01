import { useContext } from 'react'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
import './CircleProgressBar.css'

const CircleProgressBar = ({
    circleWidth,
    radius,
    strokeWidth,
    fontSize,
    register,
    remainingDays
}) => {
    const { FeatureDataCompleteRegister, finalData } =
        useContext(BusinessDashboard)

    const dashArray = radius * Math.PI * 2


    const completedCount = FeatureDataCompleteRegister.filter(
        (item) => item.status === true
    ).length
    const rawPercentage = completedCount * 33
    const shownPercentage = rawPercentage >= 99 ? 100 : rawPercentage
    const featureDashOffset =
        dashArray - (dashArray * shownPercentage) / 100

    const totalDays = 15

    // const calculateRemainingDays = () => {
    //     if (!finalData || !finalData[0]) return totalDays

    //     const user = finalData[0]
    //     let startDate = null

    //     if (user.role === 'owner' && user.createdAt) {
    //         startDate = new Date(user.createdAt)
    //     } else if (user.role === 'specialist' && user.verifiedAt) {
    //         startDate = new Date(user.verifiedAt)
    //     }

    //     if (!startDate) return totalDays

    //     const currentDate = new Date()
    //     const timeDifference = currentDate - startDate
    //     const daysPassed = Math.floor(
    //         timeDifference / (1000 * 60 * 60 * 24)
    //     )

    //     const remaining = totalDays - daysPassed
    //     return remaining > 0 ? remaining : 0
    // }

    // const remainingDays = calculateRemainingDays()
   const daysProgress = Math.min((remainingDays / totalDays) * 100, 100)
    const daysDashOffset = dashArray - (dashArray * daysProgress) / 100

    return register ? (
        <svg
            width={circleWidth}
            height={circleWidth}
            viewBox={`0 0 ${circleWidth} ${circleWidth}`}
        >
            <circle
                cx={circleWidth / 2}
                cy={circleWidth / 2}
                strokeWidth={strokeWidth}
                r={radius}
                className="fill-none stroke-lightSlate"
            />
            <circle
                cx={circleWidth / 2}
                cy={circleWidth / 2}
                strokeWidth={strokeWidth}
                r={radius}
                 stroke="#6AE9D3" 
               
                className="fill-none circleProgress"
                style={{
                    strokeDasharray: dashArray,
                    strokeDashoffset: featureDashOffset,
                }}
                transform={`rotate(-90 ${circleWidth / 2} ${circleWidth / 2})`}
            />
            <text
                x="50%"
                y="50%"
                dy="0.3em"
                fontSize={fontSize}
                className="textProgressBar fill-mainWhite"
                textAnchor="middle"
            >
                {shownPercentage}%
            </text>
        </svg>
    ) : (
        <svg
            width={circleWidth}
            height={circleWidth}
            viewBox={`0 0 ${circleWidth} ${circleWidth}`}
        >
            <circle
                cx={circleWidth / 2}
                cy={circleWidth / 2}
                strokeWidth={strokeWidth}
                r={radius}
                className="fill-none stroke-lightSlate"
            />
            <circle
                cx={circleWidth / 2}
                cy={circleWidth / 2}
                strokeWidth={strokeWidth}
                r={radius}
                  stroke="#BD55FD" 
                className="fill-none circleProgress"
                style={{
                    strokeDasharray: dashArray,
                    strokeDashoffset: daysDashOffset,
                }}
                transform={`rotate(-90 ${circleWidth / 2} ${circleWidth / 2})`}
            />
            <text
                x="50%"
                y="50%"
                dy="0.3em"
                fontSize={fontSize}
                className="textProgressBar fill-mainWhite"
                textAnchor="middle"
            >
                {remainingDays}
            </text>
        </svg>
    )
}

export default CircleProgressBar



// import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
// import './CircleProgressBar.css'

// const CircleProgressBar = ({
//     circleWidth,
//     radius,
//     strokeWidth,
//     fontSize,
//     stroke = '#6AE9D3',
//     register,
// }) => {
//     const { FeatureDataCompleteRegister, finalData } =
//         useContext(BusinessDashboard)
//     const dashArray = radius * Math.PI * 2
//     const dashOffset =
//         dashArray -
//         (dashArray *
//             FeatureDataCompleteRegister.filter((item) => item.status === true)
//                 .length *
//             33) /
//             100

//     const completedCount = FeatureDataCompleteRegister.filter(
//         (item) => item.status === true
//     ).length
//     const rawPercentage = completedCount * 33
//     const shownPercentage = rawPercentage >= 99 ? 100 : rawPercentage

//    const totalDays = 15

// const calculateRemainingDays = () => {
//     if (!finalData || !finalData[0]) return totalDays

//     const user = finalData[0]
//     let startDate = null

//     if (user.role === "owner" && user.createdAt) {
//         startDate = new Date(user.createdAt)
//     } else if (user.role === "specialist" && user.verifiedAt) {
//         startDate = new Date(user.verifiedAt)
//     }

//     if (!startDate) return totalDays

//     const currentDate = new Date()
//     const timeDifference = currentDate - startDate
//     const daysPassed = Math.floor(timeDifference / (1000 * 60 * 60 * 24))

//     const remaining = totalDays - daysPassed
//     return remaining > 0 ? remaining : 0
// }

// const remainingDays = calculateRemainingDays()

// // درصد پیشرفت (از 0% تا 100%)
// const daysProgress = Math.min(((totalDays - remainingDays) / totalDays) * 100, 100)

// // برای progress circle
// const daysDashOffset = dashArray - (dashArray * daysProgress) / 100


//     return register ? (
//         <svg
//             width={circleWidth}
//             height={circleWidth}
//             viewBox={`0 0 ${circleWidth} ${circleWidth}`}
//         >
//             <circle
//                 cx={circleWidth / 2}
//                 cy={circleWidth / 2}
//                 strokeWidth={strokeWidth}
//                 r={radius}
//                 className="fill-none stroke-lightSlate"
//             />
//             <circle
//                 cx={circleWidth / 2}
//                 cy={circleWidth / 2}
//                 strokeWidth={strokeWidth}
//                 r={radius}
//                 stroke={stroke}
//                 className={`${stroke} fill-none circleProgress`}
//                 style={{
//                     strokeDasharray: dashArray,
//                     strokeDashoffset: dashOffset,
//                 }}
//                 transform={`rotate(-90 ${circleWidth / 2} ${circleWidth / 2})`}
//             />
//             <text
//                 x="50%"
//                 y="50%"
//                 dy="0.3em"
//                 fontSize={fontSize}
//                 className="textProgressBar fill-mainWhite"
//                 textAnchor="middle"
//             >
//                 {shownPercentage}%
//             </text>
//         </svg>
//     ) : (
//         <svg
//             width={circleWidth}
//             height={circleWidth}
//             viewBox={`0 0 ${circleWidth} ${circleWidth}`}
//         >
//             <circle
//                 cx={circleWidth / 2}
//                 cy={circleWidth / 2}
//                 strokeWidth={strokeWidth}
//                 r={radius}
//                 className="fill-none stroke-lightSlate"
//             />
//             <circle
//                 cx={circleWidth / 2}
//                 cy={circleWidth / 2}
//                 strokeWidth={strokeWidth}
//                 r={radius}
//                 stroke={stroke}
//                 className={`${stroke} fill-none circleProgress`}
//                 style={{
//                     strokeDasharray: dashArray,
//                     strokeDashoffset: daysDashOffset,
//                 }}
//                 transform={`rotate(-90 ${circleWidth / 2} ${circleWidth / 2})`}
//             />
//             <text
//                 x="50%"
//                 y="50%"
//                 dy="0.3em"
//                 fontSize={fontSize}
//                 className="textProgressBar fill-mainWhite"
//                 textAnchor="middle"
//             >
//                 {remainingDays}
//             </text>
//         </svg>
//     )
// }

// export default CircleProgressBar
