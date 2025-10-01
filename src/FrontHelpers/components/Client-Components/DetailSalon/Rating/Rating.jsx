import React from 'react'
import StarFillSVG from '../../../../images/clientImages/SVGImages/StarFillSVG'
const Rating = ({ score}) => {
    const totalStars = 5

    return (
        <div className="rating-container flex gap-1">
            {[...Array(totalStars)].map((_, index) => (
                <span key={index} className="star">
                    {index < score ? (
                        <StarFillSVG width="14" height="12" fill="#FDA700" />
                    ) : (
                        <StarFillSVG width="14" height="12" fill="#E1E1E1" />
                    )}
                </span>
            ))}
        </div>
    )
}

export default Rating
