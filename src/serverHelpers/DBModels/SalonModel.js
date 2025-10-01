import { required } from 'joi'

const mongoose = require('mongoose')
const { Schema } = mongoose

const LocationDataObj = {
    Country: {
        name: { type: String },
        isoCode: { type: String },
    },
    State: {
        name: { type: String },
        isoCode: { type: String },
    },
    City: {
        name: { type: String },
        isoCode: { type: String },
        isPublic: { type: Boolean, default: false },
    },
    District: { type: String },
    Street: { type: String },
    isStreetPublic: { type: Boolean, default: false },

    Alley: { type: String },
    Plate: { type: String },
    isPlatePublic: { type: Boolean, default: false },

    Unit: { type: String },
    PostalCode: { type: String },
    LocationMetrix: {
        latitude: { type: String },
        longitude: { type: String },
        isPublic: { type: Boolean, default: false },
    },
    PostAddress: { type: String },
}

const SalonLeavesSchema = new Schema({
    _id: Schema.Types.ObjectId,
    leaveTime: { type: Number },
    startTime: { type: String },
    endTime: { type: String },
    inLoop: { type: Boolean, default: false },
    description: { type: String },
})
const SalonMainLeavesSchema = new Schema({
    _id: Schema.Types.ObjectId,
    startTime: { type: Number, required: true },
    endTime: { type: Number, required: true },
    inLoop: { type: Boolean, default: false },
    description: { type: String },
    branches: [
        {
            _id: Schema.Types.ObjectId,
            branchID: { type: Schema.Types.ObjectId, required: true },
        },
    ],
})

const employersSpecificPrice = new Schema({
    _id: Schema.Types.ObjectId,
    specialistID: { type: Schema.Types.ObjectId, required: true },
    specialistName: { type: String },
    type: { type: String },
    time: {
        value: { type: String },
        unit: { type: String, default: 'min' },
    },
    value: { type: Number },
    Currency: { type: String, default: 'IR-Toman' },
})

const ServicePriceObj = new Schema({
    _id: Schema.Types.ObjectId,
    name: { type: String },
    type: { type: String },
    time: {
        value: { type: String },
        unit: { type: String, default: 'min' },
    },
    value: { type: Number },
    Currency: { type: String, default: 'IR-Toman' },
})

const SalonBranchesSchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: { type: String, required: true },
    LocationData: LocationDataObj,
    note: { type: String },
})

const SalonCategorySchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: {
        type: String,
        required: true,
    },
    color: { type: String },
    description: { type: String },
})

const SalonServiceSchema = new Schema({
    _id: Schema.Types.ObjectId,
    defLang: { type: String, default: 'fa' },
    name: {
        type: String,
        required: true,
    },
    category: {
        name: { type: String },
        ID: { type: Schema.Types.ObjectId },
    },
    serviceType: {
        name: { type: String },
        ID: { type: String },
    },
    WorkExamplePhoto: [
        {
            workImg: { type: String },
        },
    ],
    isPublic: { type: Boolean, default: false },
    description: { type: String },
    Price: [ServicePriceObj],
    HomePrice: ServicePriceObj,
    discount: { type: Number, default: 0 },
    ServiceCalendar: [],
    ServiceEmployers: [employersSpecificPrice],
    // ServiceEmployers: [
    //     {
    //         _id: Schema.Types.ObjectId,
    //         specialistID: { type: Schema.Types.ObjectId, required: true },
    //     },
    // ],
    ServicePortfolios: [
        {
            _id: Schema.Types.ObjectId,
            name: {
                type: String,
                required: true,
            },
            Files: [{ type: String }],
        },
    ],
    Types: [
        {
            _id: Schema.Types.ObjectId,
            name: {
                type: String,
                required: true,
            },
            Home: { type: Boolean, default: false },
            Price: {
                value: { type: Number },
                Currency: { type: String, default: 'IR-Toman' },
            },
            HomePrice: {
                value: { type: Number },
                Currency: { type: String },
            },
        },
    ],
})

const SalonSpecialistSchema = new Schema(
    {
        _id: Schema.Types.ObjectId,
        defLang: { type: String, default: 'fa' },
        FullName: {
            type: String,
            required: true,
        },
        verificationToken: { type: String },
        verificationExpiresAt: { type: Date },
        status: {
            type: String,
            enum: ['pending', 'verified', 'rejected'],
            required: false,
        },
        verifiedAt: { type: Date },
        Email: { type: String },
        birthDate: { type: Number },
        PhoneNumber: { type: String },
        CalendarColor: { type: String },
        JobTitle: { type: String },
        isPublic: { type: Boolean, default: false },
        StartTime: { type: String },
        EndTime: { type: String },
        Note: { type: String },
        WorkExamplePhoto: [
            {
                workImg: { type: String },
                workImgCategory: { type: String },
            },
        ],
        Settings: {
            accessLevel: { type: String },
            commission: { type: Number },
            workingDays: [
                {
                    weekdayName: { type: String },
                    startTime: { type: String },
                    endTime: { type: String },
                },
            ],
        },
        Leaves: [SalonLeavesSchema],
        ProfilePicUrl: { type: String },
        Address: { type: String },
        PersonnelID: { type: String },
        Services: [
            {
                serviceID: Schema.Types.ObjectId,
                name: {
                    type: String,
                    required: true,
                },
                Price: {
                    _id: Schema.Types.ObjectId,
                    value: { type: Number },
                    time: { value: { type: String }, unit: { type: String } },
                    type: { type: String },
                },
            },
        ],
        workStatus: {
            type: [String],
            enum: ['archive', 'active', 'onlineReserve'],
            default: ['active'],
        },
    },
    { timestamps: true }
)

const CRMCustomersSchema = new Schema({
    _id: Schema.Types.ObjectId,
    defLang: { type: String, default: 'fa' },
    userID: Schema.Types.ObjectId,
    manuallyDefined: { type: Boolean, default: false },
    JoinTime: { type: Number },
    FullName: {
        type: String,
    },
    birthDate: { type: Number },
    profilePic: { type: String },
    PhoneNumber: { type: String },
    EmergencyPhoneNumber: { type: String },
    Address: { type: String },
    email: { type: String },
    Comments: [{ _id: Schema.Types.ObjectId, text: { type: String } }],
})

const CRMOrdersSchema = new Schema({
    _id: Schema.Types.ObjectId,
    userID: Schema.Types.ObjectId,
    orderID: Schema.Types.ObjectId,
    name: { type: String },
})

const SalonCRMschema = new Schema({
    _id: Schema.Types.ObjectId,
    salonID: { type: Schema.Types.ObjectId, ref: 'SolonCenter' },
    Customers: [CRMCustomersSchema],
    Orders: [CRMOrdersSchema],
})

const SolonCenter = new Schema({
    _id: Schema.Types.ObjectId,
    defLang: { type: String, default: 'fa' },
    SubscriptionCode: { type: Number },
    url: { type: String },
    PublicOwnerName: { type: String },
    name: {
        type: String,
        required: true,
    },
    OwnerID: { type: String },
    description: {
        type: String,
    },
    isBranch: { type: Boolean, default: false },
    ParentID: {
        type: Schema.Types.ObjectId,
    },
    Branches: [
        {
            _id: Schema.Types.ObjectId,
            branchID: { type: Schema.Types.ObjectId, required: true },
        },
    ],
    Categories: [SalonCategorySchema],
    Services: [SalonServiceSchema],
    Specialists: [SalonSpecialistSchema],
    Leaves: [SalonMainLeavesSchema],
    CRM: [{ type: Schema.Types.ObjectId, ref: 'SalonCRMschema' }],
    Features: [
        {
            _id: Schema.Types.ObjectId,
            name: {
                type: String,
                required: true,
            },
        },
    ],
    AuthenticateData: {
        LicensesFiles: [
            {
                _id: Schema.Types.ObjectId,
                name: {
                    type: String,
                    required: true,
                },
                Files: [{ type: String }],
            },
        ],
        mainLicense: { type: String },
        mainLicenseNumber: { type: String },
        AddressInLicense: { type: String },
        MobileNumberInLicense: { type: String },
    },
    OwnerData: {
        MeliCode: { type: Number },
        MeliPic: { type: String },
        PaymentDatas: [
            {
                _id: Schema.Types.ObjectId,
                type: { type: String },
                Address: { type: String },
            },
        ],
    },
    SalonWorkingDays: [
        {
            weekdayName: { type: String },
            startTime: { type: String },
            endTime: { type: String },
            isPublic: { type: Boolean, default: false },
        },
    ],

    noLocation: { type: Boolean },
    LocationData: LocationDataObj,
    TeamLength: { type: Number },
    isPublic: { type: Boolean, default: false },
    ProfilePic: { type: String },
    isProfilePicPublic: { type: Boolean, default: false },
    description: { type: String },
    isDescriptionPublic: { type: Boolean, default: false },
    SalonPictures: { type: [String] },
    isSalonPicturesPublic: { type: Boolean, default: false },
    SalonFeatures: { type: [String] },
    isSalonFeaturesPublic: { type: Boolean, default: false },
    SalonBenefits: { type: [String] },
    isSalonBenefitsPublic: { type: Boolean, default: false },
    createdAt: { type: Date, default: new Date().getTime() },
})

export const SalonModel =
    mongoose.models.SolonCenter || mongoose.model('SolonCenter', SolonCenter)

export const SalonCRMModel =
    mongoose.models.SalonCRMschema ||
    mongoose.model('SalonCRMschema', SalonCRMschema)

// ! Old Services in specialist body schema
// Services: [
//     {
//         _id: Schema.Types.ObjectId,
//         serviceID: Schema.Types.ObjectId,

//         // allTypes: { type: Boolean, required: true, default: true },
//         // homeService: { type: Boolean, required: true, default: true },
//         // workingTypes: [
//         //     {
//         //         _id: Schema.Types.ObjectId,
//         //         typeID: Schema.Types.ObjectId,
//         //     },
//         // ],
//     },
// ]
