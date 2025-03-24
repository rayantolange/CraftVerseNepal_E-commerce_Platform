import { Link } from "react-router-dom"
import BackgroundImg from "../../assets/swayambhu.jpg"
const MainBackground = () => {
  return (
    <section className="relative">
        <img src={BackgroundImg} alt="Background" className="w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover"/>
        <div className="absolute inset-0 bg-black bg-opacity-5 flex items-center justify-center">
            <div className="text-center text-white p-6 ">
                <h1 className="text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4 text-fuchsia-900">
Bring Art <br/> To Life
                </h1>
                <p className="text-sm tracking-tighter md:text-lg mb-6 text-fuchsia-950 font-semibold">
                Explore breathtaking paintings, unique artworks, and stunning photography—delivered throughout the valley.
                </p>
                <Link
                to="#"
                className="bg-white text-fuchsia-950 px-6 py-2 rounded-sm text-lg"
                >
                Shop Now
                </Link>
            </div>
        </div>
    </section>
  )
}

export default MainBackground;