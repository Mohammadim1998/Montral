const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export default function BasicSalonDataValidator (data) {
  const schema = joi.object({
    SalonName: joi.string(),
    description: joi.string(),
    Features: joi.array(),

    mainLicenseNumber: joi.string(),
    SalonPic: joi.string(),
    Country: joi.string(),
    State: joi.string(),
    City: joi.string(),
    District: joi.string(),
    Street: joi.string(),
    Alley: joi.string(),
    Plate: joi.string(),
    Unit: joi.string(),
    PostalCode: joi.string(),
    PostAddress: joi.string(),
    LocationMetrix: joi.string(),
    Categories: joi.array(),
    TeamLength: joi.number()
  })
  return schema.validate(data)
}
