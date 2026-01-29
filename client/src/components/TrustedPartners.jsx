import { FaMicrosoft, FaAmazon, FaGoogle, FaApple, FaTwitter, FaSpotify } from "react-icons/fa";
import { FaMeta } from "react-icons/fa6";
import { RiNetflixFill } from "react-icons/ri";


function TrustedPartners() {

    const partners = [{
        logo: <FaMicrosoft/>,
        name: "Microsoft"
    },{
        logo: <FaAmazon/>,
        name: "Amazon"
    },{
        logo: <FaGoogle/>,
        name: "Google"
    },{
        logo: <RiNetflixFill/>,
        name: "Netflix"
    },{
        logo: <FaApple/>,
        name: "Apple"
    },{
        logo: <FaMeta/>,
        name: "Meta"
    },{
        logo: <FaTwitter/>,
        name: "Twitter"
    },{
        logo: <FaSpotify/>,
        name: "Spotify"
    }]
    return(
        <section className="p-10 bg-gradient">
            <div className="flex flex-col items-center">
                <h2 className="text-[#F3F4F6] text-4xl font-semibold">Our Trusted Partners</h2>
                <p className="text-[#D9D9D9] py-5">Join hundreds of leading organizations who trust us with their corporate procurement needs</p>
            </div>
            <div className="grid grid-cols-4 gap-5 px-[18%] py-10">
                {
                    partners.map((item, index) =>
                        <div key={index} className="text-[#374151] bg-[#F9FAFB] flex justify-center items-center gap-5 p-5 rounded-lg">
                            <i>{item.logo}</i>
                            <p>{item.name}</p>
                        </div>
                    )
                }
            </div>
        </section>
    )
}
export default TrustedPartners