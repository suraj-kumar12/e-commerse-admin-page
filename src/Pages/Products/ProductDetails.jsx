import React, { useEffect, useRef, useState } from "react";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";
import { MdBrandingWatermark } from "react-icons/md";
import { BiSolidCategory } from "react-icons/bi";
import { MdFilterVintage } from "react-icons/md";
import { MdRateReview } from "react-icons/md";
import { BsPatchCheck } from "react-icons/bs";
import { Swiper, SwiperSlide } from "swiper/react";
import Rating from "@mui/material/Rating";
import CircularProgress from "@mui/material/CircularProgress";
import "swiper/css";
import "swiper/css/pagination";

import { Navigation } from "swiper/modules";
import { useParams } from "react-router-dom";
import { fetchDataFromApi } from "../../utils/api";

const ProductDetails = () => {
  const [product, setProduct] = useState();
  const [slideIndex, setSlideIndex] = useState(0);
  const zoomSliderBig = useRef();
  const zoomSliderSml = useRef();

  const { id } = useParams();

  const goto = (index) => {
    setSlideIndex(index);
    zoomSliderSml.current.swiper.slideTo(index);
    zoomSliderBig.current.swiper.slideTo(index);
  };

  useEffect(() => {
    fetchDataFromApi(`/api/product/${id}`).then((res) => {
      if (res?.error === false) {
        setTimeout(() => {
          setProduct(res?.product);
        }, 1500);
      }
    });
  }, []);
  return (
    <>
      <div className="flex items-center justify-between px-2 py-0 mt-3">
        <h2 className="text-[18px] font-[600]">Product Details</h2>
      </div>
      <br />

      {product?._id !== "" &&
      product?._id !== undefined &&
      product?._id !== null ? (
        <div className="productDetails flex gap-8">
          <div className="w-[40%]">
            {product?.images?.length !== 0 && (
              <div className="flex gap-3">
                {/* vertical slider w-[15%]....................  */}
                <div className="slider w-[15%]">
                  <Swiper
                    ref={zoomSliderSml}
                    direction={"vertical"}
                    slidesPerView={4}
                    spaceBetween={0}
                    modules={[Navigation]}
                    className="zoomProductSliderThumbs h-[400px] overflow-hidden"
                    navigation={true}
                  >
                    {product?.images?.map((item, index) => {
                      return (
                        <SwiperSlide key={index}>
                          <div
                            className={`item rounded-md overflow-hidden cursor-pointer group ${
                              slideIndex === index
                                ? "opacity-100"
                                : "opacity-30"
                            }`}
                            onClick={() => goto(index)}
                          >
                            <img
                              src={item}
                              alt=""
                              className="w-full transition-all group-hover:scale-105"
                            />
                          </div>
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </div>

                {/* Main Slider ...... w-[85%]..........  */}

                <div className="zoomContainer w-[85%] h-[400px] overflow-hidden">
                  <Swiper
                    // direction={"vertical"}
                    ref={zoomSliderBig}
                    slidesPerView={1}
                    spaceBetween={0}
                    navigation={false}
                  >
                    {product?.images?.map((item, index) => {
                      return (
                        <SwiperSlide key={index}>
                          <InnerImageZoom
                            zoomType="hover"
                            zoomScale={1}
                            src={item}
                          />
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </div>
              </div>
            )}
          </div>

          <div className="w-[60%]">
            <h1 className="text-[25px] font-[500]">{product?.name}</h1>
            <div className="flex items-center py-2">
              <span className="w-[20%] font-[500] flex items-center gap-2 text-[14px]">
                <MdBrandingWatermark className="opacity-60" />
                Brand :
              </span>
              <span className="text-[14px]">{product?.brand}</span>
            </div>
            <div className="flex items-center py-2">
              <span className="w-[20%] font-[500] flex items-center gap-2 text-[14px]">
                <BiSolidCategory className="opacity-60" />
                Category :
              </span>
              <span className="text-[14px]">{product?.catName}</span>
            </div>
            {product?.productRam?.length !== 0 && (
              <div className="flex items-center py-2">
                <span className="w-[20%] font-[500] flex items-center gap-2 text-[14px]">
                  <MdFilterVintage className="opacity-60" />
                  RAM :
                </span>

                <div className="flex items-center gap-2">
                  {product?.productRam?.map((ram, index) => {
                    return (
                      <span className="text-[14px] inline-block p-1 shadow-sm bg-[#fff] font-[500]">
                        {ram}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
            {product?.size?.length !== 0 && (
              <div className="flex items-center py-2">
                <span className="w-[20%] font-[500] flex items-center gap-2 text-[14px]">
                  <BiSolidCategory className="opacity-60" />
                  SIZE :
                </span>
                <div className="flex items-center gap-2">
                  {product?.size?.map((size, index) => {
                    return (
                      <span
                        className="text-[14px] inline-block p-1 shadow-sm bg-[#fff] font-[500]"
                        key={index}
                      >
                        {size}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
            {product?.productWeight?.length !== 0 && (
              <div className="flex items-center py-2">
                <span className="w-[20%] font-[500] flex items-center gap-2 text-[14px]">
                  <BiSolidCategory className="opacity-60" />
                  Weight :
                </span>
                <div className="flex items-center gap-2">
                  {product?.productWeight?.map((weight, index) => {
                    return (
                      <span
                        className="text-[14px] inline-block p-1 bg-[#fff] shadow-sm font-[500]"
                        key={index}
                      >
                        {weight}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
            {/* ........ Review .............  */}
            <div className="flex items-center py-1">
              <span className="w-[20%] flex items-center font-[500] text-[14px] gap-2">
                <MdRateReview className="opacity-60" /> Review :
              </span>
              <span className="text-[14px]">
                ({product?.review?.count > 0 ? product?.review?.length : 0})
                Review
              </span>
            </div>
            {/* ........published ...........  */}
            <div className="flex items-center py-1">
              <span className="w-[20%] flex items-center font-[500] text-[14px] gap-2">
                <BsPatchCheck className="opacity-60" /> Published :
              </span>
              <span className="text-[14px]">
                {new Date(product?.createdAt).toLocaleDateString()}
              </span>
            </div>

            <br />
            <br />
            <h2 className="text-[20px] font-[500]">Product Description</h2>
            {product?.description && (
              <p className="text-[14px] font-[400]">{product?.description}</p>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-96">
          <CircularProgress color="inherit" />
        </div>
      )}

      <br />
      <h2 className="text-[20px] font-[500]">Customer Review</h2>

      <div className="reviewsWrap mt-3">
        <div className="reviews w-full h-auto mb-2 p-4 bg-white shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="img w-[85px] h-[85px] rounded-full overflow-hidden border-2">
              <img
                src="https://images.news18.com/ibnlive/uploads/2025/02/Sky-Force-marks-Veer-Pahariyas-debut.-39-2025-02-8704b48e98155f9be3c5097e980d77a7-16x9.png?impolicy=website&width=400&height=225"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="info w-[80%]">
              <div className="flex justify-between items-center">
                <h4 className="text-[16px] font-[500]">David M</h4>
                <Rating name="read-only" value={5} readOnly />
              </div>
              <span className="text-[13px]">2025-01-08</span>
              <p className="text-[13px] mt-2">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eius
                sapiente hic ratione pariatur porro corrupti, iure quibusdam
                assumenda! Reprehenderit tempore consequatur nam officiis nemo
                esse expedita magnam! Quia, magnam impedit.
              </p>
            </div>
          </div>
        </div>

        <div className="reviews w-full h-auto mb-2 p-4 bg-white shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="img w-[85px] h-[85px] rounded-full overflow-hidden border-2">
              <img
                src="https://images.news18.com/ibnlive/uploads/2025/02/Sky-Force-marks-Veer-Pahariyas-debut.-39-2025-02-8704b48e98155f9be3c5097e980d77a7-16x9.png?impolicy=website&width=400&height=225"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="info w-[80%]">
              <div className="flex justify-between items-center">
                <h4 className="text-[16px] font-[500]">David M</h4>
                <Rating name="read-only" value={5} readOnly />
              </div>
              <span className="text-[13px]">2025-01-08</span>
              <p className="text-[13px] mt-2">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eius
                sapiente hic ratione pariatur porro corrupti, iure quibusdam
                assumenda! Reprehenderit tempore consequatur nam officiis nemo
                esse expedita magnam! Quia, magnam impedit.
              </p>
            </div>
          </div>
        </div>
      </div>

      <br />
      <br />
    </>
  );
};

export default ProductDetails;
