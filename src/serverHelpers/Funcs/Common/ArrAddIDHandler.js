import mongoose from 'mongoose'

export const ArrAddIDHandler = async (array) => {
    let FinalArray = []

    array.forEach((item) => {
        let MM = item
        MM._id = new mongoose.Types.ObjectId()
        FinalArray.push(MM)
    })

    return FinalArray
}

export const ArrAddIdIfDontExist = async (array) => {
    let FinalArray = []

    array.forEach((item) => {
        let copyItem = item
        if (!copyItem._id) {
            copyItem._id = new mongoose.Types.ObjectId()
        }
        FinalArray.push(copyItem)
    })

    return FinalArray
}
