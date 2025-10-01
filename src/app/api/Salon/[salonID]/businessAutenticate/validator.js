const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)
const { joiPasswordExtendCore } = require('joi-password')
const joiPassword = joi.extend(joiPasswordExtendCore)

export default function businessAutenticateValidator (data) {
  const schema = joi.object({
    mainLicense: joi.string().required(),
    AddressInLicense: joi.string().required(),
    MobileNumberInLicense: joi.string().required(),
    MeliCode: joi.number().required(),
    MeliPic: joi.string().required(),
    LicensesFiles: joi.array(),
    PaymentDatas: joi.array()
  })
  return schema.validate(data)
}
