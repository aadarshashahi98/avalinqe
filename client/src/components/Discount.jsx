import discountBackground from "../images/discount-background.jpg"
import { TextInput } from '@mantine/core';

function Discount() {
    return(
        <section className="bg-cover bg-center bg-no-repeat grayscale" style={{backgroundImage: `url(${discountBackground})`}}>
            <div className="bg-black/50 p-10 flex justify-center items-center gap-10 py-20">
                <div className="w-[40%] mt-10">
                    <h2 className="text-white text-4xl font-bold">Get 20% OFF on your first purchase</h2>
                    <p className="text-[#A1A1A1] text-lg py-10">Sign Up for our newsletter and never miss any offers</p>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <input className="bg-white px-4 outline-none py-2 h-[50px] w-[300px] rounded-lg" placeholder="Your email address"/><br/>
                    <button className="px-10 py-3 text-white bg-black rounded-xl w-[300px] my-5">Subscribe Now</button>
                </div>
            </div>
        </section>
    )
}
export default Discount