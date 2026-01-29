import logoPlacement from "../images/logo-placement.jpg"
import colorCustomization from "../images/color-customization.jpg"
import customPackaging from "../images/custom-packaging.jpg"
import { Switch } from "@mantine/core"
import { FaArrowRightLong } from "react-icons/fa6";

function CustomizeBrand() {

    const colorPalette = () => {
        const hexColor = ["#2563EB", "#DC2626", "#16A34A", "#EAB308", "#9333EA", "#1F2937"]
        return(
            <div className="flex gap-2 pt-2">
                {
                    hexColor.map((item, index) =>
                        <div key={index} className="h-7 w-7 rounded-full" style={{backgroundColor: `${item}`}}></div>
                    )
                }
                <div className="h-7 w-7 rounded-full border border-[#D1D5DB]"></div>
            </div>
        )
    }

    const tagList = () => {
        const tags = ["Front", "Back", "Sleeve", "Custom"]
        return(
            <ul className="flex justify-between">
                {
                    tags.map((item, index) =>
                        <li key={index} className="bg-[#F3F4F6] text-[#4B5563] text-sm font-semibold p-2 px-3 rounded-lg">{item}</li>
                    )
                }
            </ul>
        )
    }

    const turnOn = () => {
        return(
            <div className="pt-6">
                <Switch
                    defaultChecked
                    label="Include custom packaging"
                    className="text-[#374151]"
                />
            </div>
        )
    }

    const customize = [{
        image: colorCustomization,
        title: "Color Customization",
        description: "Choose from our extensive color palette or provide your exact Pantone codes for perfect brand matching.",
        component: colorPalette(),
    },{
        image: logoPlacement,
        title: "Logo Placement",
        description: "Select from multiple placement options including chest, sleeve, back, or custom locations.",
        component: tagList()
    },{
        image: customPackaging,
        title: "Custom Packaging",
        description: "Elevate your brand with custom packaging options including boxes, tags, and inserts.",
        component: turnOn()
    }]
    return(
        <section className="p-10 bg-gradient">
            <div className="text-center">
                <h2 className="text-[#F3F4F6] text-4xl font-semibold py-5">Customize Your Brand Experience</h2>
                <p className="text-sm text-[#D9D9D9]">Tailor colors, packaging, and themes to perfectly match your corporate identity</p>
            </div>
            <div className="flex justify-center gap-5 my-10">
                {
                    customize.map((item, index) => 
                        <div key={index} className="bg-white w-[25%] rounded-3xl">
                            <div>
                                <img src={item.image} className="rounded-t-3xl"/>
                            </div>
                            <div className="px-5 pt-5">
                                <h3 className="text-xl font-semibold text-[#111827]">{item.title}</h3>
                                <p className="text-sm text-[#4B5563] py-3">{item.description}</p>
                            </div>
                            <div className="px-5 py-3">{item.component}</div>
                            <div className="mb-3">
                                <button className="px-5 py-3 flex gap-2 items-center">
                                    <p>Explore Content</p>
                                    <i><FaArrowRightLong /></i>
                                </button>
                            </div>
                        </div>
                    )
                }
            </div>
            <div className="flex justify-center">
                <button className="border border-[F3F4F6] text-white py-2 px-6 rounded-lg text-lg font-semibold">Request Custom Theme</button>
            </div>
        </section>
    )
}
export default CustomizeBrand