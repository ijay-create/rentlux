import Hero from "../components/Hero";
import CarSlider from "../components/CarSlider";
import FeaturedCar from "../components/FeaturedCar";
import Trusted from "../components/Trusted";
import MoreThanCars from "../components/MoreThanCars";
import CTA from "../components/CTA";


const Home = () => {
  return (
    <>
      <Hero />
      <CarSlider />
      <FeaturedCar />
      <Trusted />
      <MoreThanCars />
      <CTA />
    </>
  );
};

export default Home;