const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)
const { joiPasswordExtendCore } = require('joi-password')
const joiPassword = joi.extend(joiPasswordExtendCore)

export default function RegisterBussValidator (data) {
  const schema = joi.object({
    FirstName: joi.string(),
    LastName: joi.string(),
    defLang: joi.string(),
    email: joi.string().email(),
    password: joiPassword
      .string()
      .minOfSpecialCharacters(1)
      .minOfLowercase(2)
      .minOfUppercase(1)
      .minOfNumeric(2)
      .noWhiteSpaces()
      .required(),
    PhoneNumber: joi.string().required(),
    Country: joi.string(),
    Speciality: joi.string(),
    OTPCode: joi.number().required(),
    AffiliateRef: joi.string(),
    isBusiness: joi.boolean(),

    SalonName: joi.string().required()
  })
  return schema.validate(data)
}
