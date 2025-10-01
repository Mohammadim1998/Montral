'use client'
import FrontLang from '../../FrontHelpers/Funcs/Langs/FrontLang'
//Components
import Layout from '../../FrontHelpers/components/Client-Components/Layout/Layout'
import Salons from '../../FrontHelpers/components/Client-Components/Home/Salons/Salons'
import Reserve from '../../FrontHelpers/components/Client-Components/Home/Reserve/Reserve'
import Articles from '../../FrontHelpers/components/Client-Components/Home/Articles/Articles'
import Comments from '../../FrontHelpers/components/Client-Components/Home/Comments/Comments'
import SalonReg from '../../FrontHelpers/components/Client-Components/Home/SalonReg/SalonReg'

export default function Home() {
    const lng = FrontLang('client')


    console.log("mori deploy test................... dev.............")


    return (
        <Layout detailsPage>
            <Salons title={lng('ourSuggest')} name="ourSuggest" />
            <Salons title={lng('latest')} name="latest" />
            <Reserve />
            <Comments  />
            <SalonReg />
            <Articles />
        </Layout>
    )
}
