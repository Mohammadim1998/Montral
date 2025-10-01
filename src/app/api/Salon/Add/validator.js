const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export default function AddSalonValidator (data) {
  const schema = joi.object({
    SalonName: joi.string().required()
  })
  return schema.validate(data)
}
