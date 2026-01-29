import profile1 from "../images/profile1.jpg"
import profile2 from "../images/profile2.jpg"
import profile3 from "../images/profile3.jpg"
import { Rating } from '@mantine/core';
import { Carousel } from '@mantine/carousel';

function Client() {

    const clientInfo = [{
        rating: <Rating defaultValue={5} color="#111827"/>,
        comment: `"The dashboard makes reordering incredibly simple. We've cut our procurement time in half and the quality of products consistently exceeds our expectations."`,
        name: "Sarah Johnson",
        position: "Procurement Director, Techwave Inc.",
        profileImg: profile1
    },{
        rating: <Rating defaultValue={5} color="#111827"/>,
        comment: `"The customization options perfectly matched our brand guidelines. Our team loves the quality and our clients notice the attention to detail in our branded merchandise."`,
        name: "Michael Chen",
        position: "Brand Manager, Global Solutions",
        profileImg: profile2
    },{
        rating: <Rating defaultValue={2} color="#111827"/>,
        comment: `"The flexible MOQ options allowed our startup to order exactly what we needed without overcommitting. As we've grown, they've scaled with us every step of the way."`,
        name: "Rebecca Torres",
        position: "Operations Lead, Novus Startups",
        profileImg: profile3
    }]
    return(
        <section className="p-10 bg-gradient">
            <div className="flex flex-col items-center">
                <h2 className="text-[#F3F4F6] text-4xl font-semibold">What Our Clients Say</h2>
                <p className="text-[#D9D9D9] py-5">Hear from corporate buyers who have streamlined their procurement process with us</p>
            </div>
            <div className="px-32 py-10">
                <Carousel
                withIndicators
                height={400}
                slideSize={{ base: '100%', sm: '50%', md: '33.333333%' }}
                slideGap={{ base: 0, sm: 'md' }}
                emblaOptions={{ loop: true, align: 'start' }}
                >
                    {
                        clientInfo.map((item, index) => 
                            <Carousel.Slide>
                                <div className="bg-[#F3F4F6] p-10 rounded-2xl">
                                    <div className="mb-5">{item.rating}</div>
                                    <div className="text-[#374151]"><p>{item.comment}</p></div>
                                    <div className="flex gap-5 items-center mt-10">
                                        <div className="h-20 w-[40%] rounded-full">
                                            <img src={item.profileImg} className="h-full w-full object-cover rounded-full"/>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-[#111827]">{item.name}</p>
                                            <p className="text-[#4B5563]">{item.position}</p>
                                        </div>
                                    </div>
                                </div>
                            </Carousel.Slide>
                        )
                    }
                </Carousel>
            </div>
        </section>
    )
}
export default Client