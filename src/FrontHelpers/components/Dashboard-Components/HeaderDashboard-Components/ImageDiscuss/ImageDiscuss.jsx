import React from 'react'
import Image from 'next/image'
import discussImage from '../../../../images/dashboardImages/discussing.png'

const ImageDiscuss = () => {
    return (
        <div className="absolute top-[50px] md:top-[70px] lg:-top-3 lg:-left-5 xl:-top-10  xl:-left-5 left-0">
            <Image
                className="h-[450px] w-[170px] lg:h-[718px] lg:w-[300px]"
                src={discussImage}
                alt="discussImage"
            />
        </div>
    )
}

export default ImageDiscuss
