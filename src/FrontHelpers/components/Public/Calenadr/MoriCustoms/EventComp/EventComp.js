import React from 'react'

const EventComp = ({ event }) => {
    const Title = event.title
    const costomer = event.userName
    const startDate = new Date(event.start)
    const endDate = new Date(event.end)
    const diffMinutes = (endDate - startDate) / (1000 * 60)
    const isShort = diffMinutes < 30
    const isBlocking = event.resource?.type === 'blocking'

    const startTime = startDate.toLocaleTimeString('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
    })
    const endTime = endDate.toLocaleTimeString('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
    })

    const textColorClass = isBlocking
        ? 'text-[#717171]'
        : event.status === 'pending'
          ? 'text-white'
          : 'text-primary'

    if (isBlocking && isShort) {
        return (
            <div
                className={`flex items-center justify-center w-full h-full text-[12px] ${textColorClass}`}
            >
                تایم مسدودکننده
            </div>
        )
    }
    return (
        <div
            className={`text-right p-2 ${isShort ? 'text-[12px] flex gap-4' : 'text-[14px]'}`}
        >
            <div className={textColorClass}>
                {startTime} - {endTime}
            </div>
            {!isBlocking && (
                <div className={`${textColorClass} my-2`}>{costomer}</div>
            )}
            <div className={textColorClass}>{Title}</div>
        </div>
    )
}

export default EventComp
