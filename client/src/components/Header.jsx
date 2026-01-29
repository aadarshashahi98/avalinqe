import { TextInput } from "@mantine/core"
import { Link, NavLink } from "react-router-dom"
import { IoSearch } from "react-icons/io5";
import { CiShoppingCart } from "react-icons/ci";
import { FiUser } from "react-icons/fi";
import header from "../images/header-cover.jpg"
import { useLocation } from "react-router-dom"

import hoodies from "../images/category-images/hoodies.png"
import tshirts from "../images/category-images/tshirts.png"
import bags from "../images/category-images/bags.png"
import jerseys from "../images/category-images/jerseys.png"
import shoes from "../images/category-images/shoes.png"
import bumperJackets from "../images/category-images/bumper-jackets.png"
import socks from "../images/category-images/socks.png"
import jackets from "../images/category-images/jackets.png"

function Header() {

    const location = useLocation()

    const imageWithCategory = [{
        img: hoodies,
        name: "Hoodies"
    },{
        img: tshirts,
        name: "T-shirts"
    },{ 
        img: bags,
        name: "Bags"
    },{
        img: jerseys,
        name: "Jerseys"
    },{
        img: shoes,
        name: "Shoes"
    },{
        img: bumperJackets,
        name: "Bumper Jackets"
    },{
        img: socks,
        name: "Socks"
    },{
        img: jackets,
        name: "Jackets"
    }]

    return(
        <header className="bg-black font-semibold text-white py-5 relative">
            <div className="flex justify-self-end gap-4 px-10 mb-5">
                <Link to="/contact-us">Contact Us</Link>
                <Link to="/faq">FAQ</Link>
                <Link to="/support">Support</Link>
            </div>
            <div className="flex justify-between px-10 items-center">
                <div className="flex gap-10 font-light">
                    <span className="font-cursive">logo</span>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/products">Products</NavLink>
                    <NavLink to="/customize">Customize</NavLink>
                    <NavLink to="/about">About</NavLink>
                </div>
                <div className="flex justify-between gap-5 items-center">
                    <TextInput
                        placeholder="Search products..."
                        leftSection={<IoSearch size={16} />}
                        styles={{
                            backgroundColor: 'black',
                            color: 'white',
                            borderColor: 'white',
                            '::placeholder': {color: 'black'}
                        }}
                        classNames={{
                            input : "bg-black",
                            wrapper: "text-red-400"
                        }}
                    />
                    <i className="text-3xl font-semibold"><CiShoppingCart/></i>
                    <i className="text-3xl"><FiUser/></i>
                </div>
            </div>
            <div className={`bg-cover bg-center bg-no-repeat h-[70vh] mt-5 ${(location.pathname === "/"? null : "hidden")}`} style={{backgroundImage: `url(${header})`}}>
                <div className="bg-black/50 h-full p-10 flex flex-col justify-center items-start">
                    <div className="w-[45vw]">
                        <h1 className="text-4xl my-5">Premium Corporate Collection</h1>
                        <p className="text-md text-[#E5E7EB] font-normal">Create custom apparel that speaks your language. From concept to creation, we bring your vision to life with premium quality and attention to detail.</p>
                        <div className="flex gap-5 my-5">
                            <button className="bg-white text-black px-5 py-2 rounded-lg">Customize Yours</button>
                            <button className="px-5 py-2 rounded-lg border border-white text-white">Explore Collection</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`flex justify-center transform -translate-y-20 ${(location.pathname === "/"? null : "hidden")}`}>
                <ul className="w-[60vw] h-[20vh] rounded-lg p-5 bg-white flex justify-between gap-10 px-10">
                    {
                        imageWithCategory.map((item, index) =>
                            <li key={index}>
                                <div>
                                    <div className="bg-cover bg-center bg-no-repeat h-14 w-16" style={{backgroundImage: `url(${item.img})`}}></div>
                                </div>
                                <p className="text-black font-medium text-center">{item.name}</p>
                            </li>
                        )
                    }
                </ul>
            </div>
        </header>
    )
}
export default Header