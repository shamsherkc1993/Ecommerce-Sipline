import React from "react";
import "./SliderBanner.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Btn from "../../components/button/Btn";

const SliderBanner = () => {
  const slides = [
    {
      id: 1,
      src: "https://img.freepik.com/free-photo/shop-clothing-clothes-shop-hanger-modern-shop-boutique_1150-8886.jpg?semt=ais_hybrid&w=740&q=80",
      alt: "Clothing store interior",
    },
    {
      id: 2,
      src: "https://img.freepik.com/free-photo/apparel-hanging-rack-shopping-mall-clothing-section_482257-84170.jpg?semt=ais_hybrid&w=740&q=80",
      alt: "Apparel rack in shopping mall",
    },
    {
      id: 3,
      src: "https://thumbs.dreamstime.com/b/businessman-rack-clean-clothes-dry-cleaner-s-closeup-188314209.jpg",
      alt: "Dry cleaner’s clothes rack",
    },
  ];
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="carousel-wrapper">
      <Slider {...settings}>
        {slides.map((slide) => (
          <div className="slide-item" key={slide.id}>
            <img src={slide.src} alt={slide.alt} />
            <div className="slide-btn">
              <Btn />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default SliderBanner;
