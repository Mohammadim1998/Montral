import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import React, { createContext, useContext, useState } from 'react'

const MockDataContext = createContext()

function MockDataProvider({ children }) {
    const lng = FrontLang('dashboard')

    const [options, setOptions] = useState([
        { value: lng('hairServices'), disabled: true },
        { value: lng('shortnessOfHair'), disabled: false },
        { value: lng('haircut'), disabled: false },
        { value: lng('hairTexture'), disabled: false },
        { value: lng('declare'), disabled: false },
        { value: lng('ombreHair'), disabled: false },
        { value: lng('hairSombrero'), disabled: false },
        { value: lng('hairBalayage'), disabled: false },
        { value: lng('painter'), disabled: false },
        { value: lng('rootColor'), disabled: false },
        { value: lng('hairExtension'), disabled: false },
        { value: lng('brushing'), disabled: false },
        { value: lng('chignon'), disabled: false },
        { value: lng('curly'), disabled: false },
        { value: lng('hairKeratin'), disabled: false },
        { value: lng('hairBotox'), disabled: false },
        { value: lng('hairTherapy'), disabled: false },
        { value: lng('nailServices'), disabled: true },
        { value: lng('gelishNailExtensions'), disabled: false },
        { value: lng('naturalNailGelPolish'), disabled: false },
        { value: lng('paraffinTherapy'), disabled: false },
        { value: lng('wetPedicure'), disabled: false },
        { value: lng('wetManicure'), disabled: false },
        { value: lng('dryManicure'), disabled: false },
        { value: lng('nailLaminateCover'), disabled: false },
        { value: lng('designNail'), disabled: false },
        { value: lng('repairNail'), disabled: false },
        { value: lng('plantNail'), disabled: false },
        { value: lng('removeNail'), disabled: false },
        { value: lng('eyebrowServices'), disabled: true },
        { value: lng('microblading'), disabled: false },
        { value: lng('eyebrowLift'), disabled: false },
        { value: lng('fibrosis'), disabled: false },
        { value: lng('microbladingAndFibrosisRepair'), disabled: false },
        { value: lng('eyebrowColor'), disabled: false },
        { value: lng('eyebrowShapingAndShaping'), disabled: false },
        { value: lng('makeupServices'), disabled: true },
        { value: lng('bridalMakeup'), disabled: false },
        { value: lng('lightMakeup'), disabled: false },
        { value: lng('arabicAndGulfMakeup'), disabled: false },
        { value: lng('dollMakeup'), disabled: false },
        { value: lng('smokyMakeup'), disabled: false },
        { value: lng('classicMakeup'), disabled: false },
        { value: lng('simpleMakeup'), disabled: false },
        { value: lng('eyelashServices'), disabled: true },
        { value: lng('eyelashExtensions'), disabled: false },
        { value: lng('eyelashLiftAndLamination'), disabled: false },
        { value: lng('temporaryEyelashImplants'), disabled: false },
        { value: lng('eyelashColor'), disabled: false },
        { value: lng('skinServices'), disabled: true },
        { value: lng('waxing'), disabled: false },
        { value: lng('facialWax'), disabled: false },
        { value: lng('faceMask'), disabled: false },
        { value: lng('cleansingAndHydratingSkin'), disabled: false },
        { value: lng('permanentServices'), disabled: true },
        { value: lng('eyelashEnhancement'), disabled: false },
        { value: lng('eyeliner'), disabled: false },
        { value: lng('micropigmentation'), disabled: false },
        { value: lng('lipShading'), disabled: false },
        { value: lng('eyelashEnhancementRepair'), disabled: false },
        { value: lng('eyelinerRepair'), disabled: false },
    ])
    const timeOptions = [
        { value: 5, label: lng('5minutes') },
        { value: 10, label: lng('10minutes') },
        { value: 15, label: lng('15minutes') },
        { value: 20, label: lng('20minutes') },
        { value: 25, label: lng('25minutes') },
        { value: 30, label: lng('30minutes') },
        { value: 35, label: lng('35minutes') },
        { value: 40, label: lng('40minutes') },
        { value: 45, label: lng('45minutes') },
        { value: 50, label: lng('50minutes') },
        { value: 55, label: lng('55minutes') },
        { value: 60, label: lng('1hours') },
        { value: 65, label: `${lng('1hours')} ${lng('5minutes')}` },
        { value: 70, label: `${lng('1hours')} ${lng('10minutes')}` },
        { value: 75, label: `${lng('1hours')} ${lng('15minutes')}` },
        { value: 80, label: `${lng('1hours')} ${lng('20minutes')}` },
        { value: 85, label: `${lng('1hours')} ${lng('25minutes')}` },
        { value: 90, label: `${lng('1hours')} ${lng('30minutes')}` },
        { value: 95, label: `${lng('1hours')} ${lng('35minutes')}` },
        { value: 100, label: `${lng('1hours')} ${lng('40minutes')}` },
        { value: 105, label: `${lng('1hours')} ${lng('45minutes')}` },
        { value: 110, label: `${lng('1hours')} ${lng('50minutes')}` },
        { value: 115, label: `${lng('1hours')} ${lng('55minutes')}` },
        { value: 120, label: lng('2hours') },
        { value: 135, label: `${lng('2hours')} ${lng('15minutes')}` },
        { value: 150, label: `${lng('2hours')} ${lng('30minutes')}` },
        { value: 165, label: `${lng('2hours')} ${lng('45minutes')}` },
        { value: 180, label: lng('3hours') },
        { value: 195, label: `${lng('3hours')} ${lng('15minutes')}` },
        { value: 210, label: `${lng('3hours')} ${lng('30minutes')}` },
        { value: 225, label: `${lng('3hours')} ${lng('45minutes')}` },
        { value: 240, label: lng('4hours') },
        { value: 270, label: `${lng('4hours')} ${lng('30minutes')}` },
        { value: 300, label: lng('5hours') },
        { value: 330, label: `${lng('5hours')} ${lng('30minutes')}` },
        { value: 360, label: lng('6hours') },
        { value: 390, label: `${lng('6hours')} ${lng('30minutes')}` },
        { value: 420, label: lng('7hours') },
        { value: 450, label: `${lng('7hours')} ${lng('30minutes')}` },
        { value: 480, label: lng('8hours') },
        { value: 540, label: lng('9hours') },
        { value: 600, label: lng('10hours') },
        { value: 660, label: lng('11hours') },
        { value: 720, label: lng('12hours') },
    ]

    return (
        <MockDataContext.Provider
            value={{
                options,
                timeOptions,
                setOptions,
            }}
        >
            {children}
        </MockDataContext.Provider>
    )
}

// Custom hook for consuming the context
export function useMockData() {
    return useContext(MockDataContext)
}

export default MockDataProvider
