import jersey from "../images/front-products/jersey.jpg"
import tshirt from "../images/front-products/tshirt.jpg"
import bag from "../images/front-products/bag.jpg"
import { MdArrowOutward } from "react-icons/md";

function FeatureCollection() {
    return(
        <section className="bg-black p-10 py-20 text-white">
            <div className="grid-container">
                <div className="grid1 w-[30vw] h-[40vh] flex flex-col items-center px-5 pt-10">
                   <h2 className="text-6xl font-bold">Featured Collections</h2>
                   <p className="text-[#9CA3AF] my-10">Discover our curated selection of premium corporate wear and accessories</p>
                </div>
                <div className="grid2 w-[30vw] h-[70vh]">
                    <img src={jersey} className="h-full w-full object-cover rounded-3xl"/>
                </div>
                <div className="grid3 w-[30vw] h-[124vh]">
                    <img src={tshirt} className="w-full h-full object-cover rounded-3xl"/>
                </div>
                <div className="grid4 w-[30vw] h-[80vh] bg-cover bg-center bg-no-repeat" style={{backgroundImage: `url(${bag})`}}>
                    <div className="flex items-end bg-black/70 h-full">
                        <div className="p-5">
                            <h3 className="font-bold text-2xl my-5">Bag</h3>
                            <p className="text-[#F3F4F6] text-sm">Stylish and functional bags designed for the modern professional—crafted to complement your daily hustle with ease, durability, and timeless design.</p>
                            <button className="text-sm my-5 flex gap-2 items-center">
                                <p>View Collection</p>
                                <i><MdArrowOutward/></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="bg-[#A5A5A5] text-[#121212] rounded-3xl grid5 w-[30vw] h-[50vh] flex flex-col text-center items-center justify-center px-10">
                    <h3 className="font-bold text-4xl my-5">50% sale in Shoes</h3>
                    <p>Designed for movement and style, these shoes deliver all-day comfort and a sleek look for any occasion.</p>
                    <button className="border border-[#121212] px-3 py-2 my-5 text-sm">View All Products</button>
                </div>
            </div>
        </section>
    )
}
export default FeatureCollection