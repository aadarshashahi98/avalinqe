import { Carousel } from "@mantine/carousel";
import { IoIosArrowForward } from "react-icons/io";
import tshirt from "../images/front-products/tshirt.jpg"
import jersey from "../images/front-products/jersey.jpg"
import bag from "../images/front-products/bag.jpg"
import { TextInput, Radio, Group } from '@mantine/core';
import { TfiUpload } from "react-icons/tfi";
import { MdOutlineColorLens } from "react-icons/md";
import { LuUserRound } from "react-icons/lu";

function ProductFlex() {

    const tableData = [
        ["25-100", "6.00", "18.00"],
        ["101-499", "4.80", "12.00"],
        ["500-999", "2.10", "8.40"],
        ["1000-2000", "1.80", "7.20"],
        ["2001-9000", "1.50", "6.00"]
    ]

    const businessCard = [
        { name: "Size", value: "S, M, L XL, XXL" },
        { name: "Favric", value: "100% Cotton" },
        { name: "GSM (Favric Weignt)", value: "180 Gsm"},
        { name: "Fit", value: "Regular Fit"}]

    const images = [tshirt, bag, jersey]

    const button = [
        { icon: <TfiUpload/>, name: "Upload Design"},
        { icon: <MdOutlineColorLens/>, name: "Design Online"},
        { icon: <LuUserRound/>, name: "Hire Designer"}
    ]

    return(
        <section className="bg-white p-10">
            <div className="flex items-center gap-2 my-5">
                <p>Your MOQ, Your Way</p><i><IoIosArrowForward /></i><p>Add to Cart</p>
            </div>
            <div className="flex justify-center gap-[10%]">
                <div className="w-[40vw] border  shadow-2xl shadow-black/30 h-full rounded-2xl p-5">
                    <Carousel 
                        withIndicators 
                        height={400}
                    >
                        {
                            images.map((item, index) => 
                                <Carousel.Slide key={index} className="h-full w-full">
                                    <img src={item} className="h-full w-full object-cover"/>
                                </Carousel.Slide>
                            )
                        }
                    </Carousel>
                    <div className="my-5 text-sm flex flex-col gap-5">
                        <p>High-quality T-shirts that let you wear your style. Shop online for comfortable, well-fitted tees designed to match your everyday look.</p>
                        <p className="text-[#4B5563]">Paper: 300gsm</p>
                        <p>Finishing: Single-side plastic coating for a smooth, durable finish.</p>
                        <ul className="list-disc">Design Tips:
                            <li className="ml-5">Resolution: 300 Dpi</li>
                            <li className="ml-5">Color Mode: CMYK</li>
                            <li className="ml-5">Supported File Format: PDF/JPG/TIFF/PSD</li>
                            <li className="ml-5">Supported File Format: PDF/JPG/TIFF/PSD</li>
                            <li className="ml-5">(One design card is accepted in one order)</li>
                        </ul>
                    </div>
                </div>
                <div className="flex flex-col justify-center gap-10">
                    <div className="border shadow-2xl shadow-black/30 rounded-xl bg-[#F9FAFB]">
                        <div className="bg-[#333333] rounded-t-xl text-white text-xl font-medium p-5">
                            <h3>PRICE LIST</h3>
                        </div>
                        <table className="rounded-b-xl">
                            <thead>
                                <tr className="bg-[#E5E7EB] text-[#1F2937]">
                                    <th className="p-5 font-medium">Quantify Range</th>
                                    <th className="p-5 font-medium">Normal Price(/unit)</th>
                                    <th className="p-5 font-medium">Urgent Price(/unit)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    tableData.map((item, index) => 
                                        <tr key={index} className={`${index % 2  === 0 ? "bg-white" : "bg-[#F9FAFB]"} text-[#1F2937]`}>
                                            {
                                                item.map((itm, i) =>
                                                    <td key={i} className="p-5 text-center">{itm}</td>
                                                )
                                            }
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                    <div className="border shadow-2xl shadow-black/30 rounded-xl bg-[#F9FAFB] p-5">
                        <ul className="list-disc font-light flex flex-col gap-2">Premium Options
                            <li className="ml-10 font-normal">Spot UV Coating (+Rs. 2.00/unit)</li>
                            <li className="ml-10 font-normal">Embossing (+Rs. 3.50/unit)</li>
                            <li className="ml-10 font-normal">Metallic Ink (+Rs. 2.50/unit)</li>
                        </ul>
                    </div>

                </div>
            </div>
            <div className="border shadow-2xl shadow-black/30 rounded-xl p-5 my-10">
                <h3 className="font-medium mb-5 text-[#1F2937]">BUSINESS CARD - BOTH SIDE</h3>
                <div className="flex flex-col gap-5 text-[#121212]">
                    {
                        businessCard.map((item, index) => 
                            <span key={index} className="flex justify-between border-b-2 border-gray-100">
                                <p>{item.name}</p>
                                <p>{item.value}</p>
                            </span>
                        )
                    }
                </div>
                <div className="text-[#121212] flex flex-col gap-5">
                    <TextInput
                    label="Required Quantity*"
                    placeholder="Required Quantity"
                    className="rounded-lg"
                    />
                    <Radio.Group
                    label="Select Price Mode*"
                    >
                        <Group mt="xs">
                            <Radio value="normal-price" label="Normal Price" />
                            <Radio value="urgent-price" label="Urgent Price" />
                        </Group>
                    </Radio.Group>
                    <div className="flex gap-2">
                        {
                            button.map((item, index) => 
                                <button key={index} className="flex flex-col items-center p-5 border border-[#121212] bg-[#F3F4F6] text-[#121212] rounded-lg">
                                    <i>{item.icon}</i>
                                    <p>{item.name}</p>
                                </button>
                            )
                        }
                    </div>
                    <button className="text-left text-[#121212]">Add Specific Requirement</button>
                    <button className="w-full bg-[#333333] py-2 text-white font-light">ADD TO CART</button>
                </div>
            </div>
        </section>
    )
}
export default ProductFlex