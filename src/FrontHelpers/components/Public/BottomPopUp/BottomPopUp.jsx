import React, { useState } from 'react'

const BottomPopUp = ({ children, handleOpenBottomPopUp , height }) => {
    return (
        <div className="flex justify-center items-center">
            <div
                onClick={handleOpenBottomPopUp}
                className="OverlayMori !z-[70]"
            ></div>
            <div
                className={`fixed bottom-0 left-0 h-[${height ? height : "42%"}] w-full rounded-[15px] z-[70] bg-mainWhite`}
            >
                {children}
            </div>
        </div>
    )
}

export default BottomPopUp
