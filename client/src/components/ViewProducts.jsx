import jersey from "../images/front-products/jersey.jpg"
import bag from "../images/front-products/bag.jpg"
import tshirt from "../images/front-products/tshirt.jpg"
import denim from "../images/front-products/denim.jpg"

function ViewProducts() {

    const frontProducts = [{
        name: "Jersey",
        moq: 100,
        price: 1800,
        image: jersey
    },{
        name: "Bag",
        moq: 50,
        price: 2100,
        image: bag
    },{
        name: "T-shirt",
        moq: 200,
        image: tshirt
    },{
        name: "Denim",
        moq: 25,
        image: denim
    }]
    return(
        <section className=" bg-black">

            <div className="grid grid-cols-4 gap-3 bg-black px-10">
                {
                    frontProducts.map((item, index) =>
                        <div key={index} className="rounded-lg" >
                            <div className="h-80 w-90% rounded-lg">
                                <img src={item.image} className="h-full w-full object-cover rounded-t-3xl"/>
                            </div>
                            <div className="rounded-b-3xl bg-[#F3F4F6] px-7 py-5 text-[#121212] flex flex-col gap-1">
                                <h3 className="font-medium text-xl">{item.name}</h3>
                                <p>MOQ: {item.moq}</p>
                                <p>Rs. {item.price}</p>
                            </div>
                        </div>
                    )
                }
            </div>
            <div className="flex justify-center py-10">
                <button className="bg-[#F3F4F6] p-2 px-3 rounded-lg">View All Products</button>
            </div>
        </section>
    )
}
export default ViewProducts