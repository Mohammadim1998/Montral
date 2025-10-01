const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)
const { joiPasswordExtendCore } = require('joi-password')
const joiPassword = joi.extend(joiPasswordExtendCore)

export default function LoginValidator (data) {
  const schema = joi.object({
    email: joi.string().email(),
    password: joi.string(),
    PhoneNumber: joi.string().required()
  })
  return schema.validate(data)
}
