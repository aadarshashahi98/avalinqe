import Client from "../components/Client"
import CustomizeBrand from "../components/CustomizeBrand"
import Discount from "../components/Discount"
import FeatureCollection from "../components/FeatureCollection"
import TrustedPartners from "../components/TrustedPartners"
import ViewProducts from "../components/ViewProducts"

function Home() {
    return(
        <main>
            <ViewProducts/>
            <FeatureCollection/>
            <TrustedPartners/>
            <CustomizeBrand/>
            <Client/>
            <Discount/>
        </main>
    )
}
export default Home