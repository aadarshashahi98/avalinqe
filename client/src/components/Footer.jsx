import { FaInstagram, FaFacebookF, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdLocationPin } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { CiMail } from "react-icons/ci";
import { RiVisaFill, RiMastercardFill, RiPaypalFill, RiAppleFill } from "react-icons/ri";

function Footer() {

    const socialMedia = [<FaInstagram/>, <FaXTwitter/>, <FaFacebookF/>, <FaPinterest/>]
    const shop = ["T-Shirts", "Hoodies", "Caps & Hats", "Bags & accessories", "New Arrivals", "Best Sellers"]
    const help =["FAQ", "Shipping & Return", "Size Guide", "Track Order", "Contact Us", "Privacy Policy"]
    const paymentIcon = [<RiVisaFill/>, <RiMastercardFill/>, <RiPaypalFill/>, <RiAppleFill/>]
    const contact = [
    {   icon: <MdLocationPin/>,
        name: "123 Design Street, Creative City, 10001"
    },{ icon: <FiPhone/>,
        name: "+1 (555) 123-4567"
    },{ icon: <CiMail/>,
        name: "hello@custommerch.com"}]
    
    const mapIcon = (iconList, circle, textColor) => {
        return(
            <ul className="flex gap-2">
                {iconList.map((item, index) => 
                    <li key={index} className={`p-2 ${circle? "rounded-full border border-white" : null}`}>
                        <i className={`text-${textColor}`}>{item}</i>
                    </li>)}
            </ul>
        )
    }

    const mapList = (listItem) => {
        return(
            <ul className="text-[#9CA3AF] flex flex-col gap-5 text-lg">
                {listItem.map((item, index) => 
                    <li key={index}>
                        {typeof item === "object" & item !== null ? (
                            <span className="flex gap-2 items-center">
                                <i>{item.icon}</i>
                                <p>{item.name}</p>
                            </span>
                        ) : (item)}
                    </li>)}
            </ul>           
        )
    }

    const heading = (title) => {
        return(<h3 className="font-bold text-2xl my-5">{title}</h3>)
    }

    return(
        <footer className="p-10 bg-black text-white flex gap-10 justify-evenly">
            <div className="w-[20vw]">
                <div>
                    <p className="font-bold text-xl my-5">logo</p>
                    <p className="text-[#9CA3AF] text-lg">Premium custom merchandise for individuals, teams, and businesses. Express yourself through quality apparel.</p>
                </div>
                <ul className="flex">
                    <span className="mt-5">{mapIcon(socialMedia, true, "white")}</span>
                </ul>
            </div>
        
            <div>
                {heading("Shop")}
                {mapList(shop)}
            </div>

            <div>
                {heading("Help")}
                {mapList(help)}
            </div>

            <div>
                <div>
                    {heading("Contact")}
                    {mapList(contact)}
                </div>
                <div>
                    {heading("We Accept")}
                    <span className="text-2xl mt-5">{mapIcon(paymentIcon, false, "[#9CA3AF]")}</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer