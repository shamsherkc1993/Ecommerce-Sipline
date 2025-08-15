import SliderBanner from "./SliderBanner";
import MainContent from "./MainContent";
import FeatureProducts from "./FeatureProducts";
import Btn from "../../components/button/Btn";

const Home = () => {
  const container = { padding: "0 150px" };

  return (
    <div>
      <SliderBanner />
      <div style={container}>
        <MainContent />
        <FeatureProducts />
      </div>
    </div>
  );
};

export default Home;
