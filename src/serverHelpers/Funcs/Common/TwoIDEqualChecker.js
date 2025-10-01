const { default: mongoose } = require('mongoose')

export const TwoIDEqualChecker = (ID1, ID2) => {
  try {
    return new mongoose.Types.ObjectId(ID1).equals(
      new mongoose.Types.ObjectId(ID2)
    )
  } catch (e) {
    return false
  }
}



// const { default: mongoose } = require('mongoose')

// export const TwoIDEqualChecker = (ID1, ID2) => {
//   const Condition = mongoose.Types.ObjectId(ID1).equals(
//     mongoose.Types.ObjectId(ID2)
//   )

//   return Condition
// }
