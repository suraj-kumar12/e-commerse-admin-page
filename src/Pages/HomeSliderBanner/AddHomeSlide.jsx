import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import UploadBox from "../../Component/UploadBox";
import { IoMdClose } from "react-icons/io";
import { Button } from "@mui/material";
import { FaCloudUploadAlt } from "react-icons/fa";
const AddHomeSlide = () => {
  return (
    <section className="p-5 bg-gray-50">
      <form className="form p-8 py-3">
        <div className="scroll max-h-[72vh] overflow-y-scroll pr-4 pt-4">
          <div className="grid grid-cols-7 gap-4">
            <div className="uploadBoxWrapper relative">
              <span className="absolute w-[20x] min-w-[20px] cursor-pointer h-[20px] rounded-full overflow-hidden bg-red-700 -top-[5px] -right-[5px] flex items-center justify-center z-50">
                <IoMdClose className="text-white text-[17px]" />
              </span>
              <div className="uploadBox p-0 rounded-md overflow-hidden border border-dashed border-[rgba(0,0,0,0.2)] h-[170px] w-[100%] bg-gray-100 cursor-pointer hover:bg-gray-200 flex items-center justify-center flex-col relative">
                <LazyLoadImage
                  alt="image"
                  className="!w-full !h-full !object-cover"
                  wrapperClassName="w-full h-full"
                  effect="blur"
                  wrapperProps={{
                    style: { transitionDelay: "1s" },
                  }}
                  src="https://wallpapercave.com/wp/wp6373492.jpg"
                />
              </div>
            </div>

            <div className="uploadBoxWrapper relative">
              <span className="absolute w-[20x] min-w-[20px] cursor-pointer h-[20px] rounded-full overflow-hidden bg-red-700 -top-[5px] -right-[5px] flex items-center justify-center z-50">
                <IoMdClose className="text-white text-[17px]" />
              </span>
              <div className="uploadBox p-0 rounded-md overflow-hidden border border-dashed border-[rgba(0,0,0,0.2)] h-[170px] w-[100%] bg-gray-100 cursor-pointer hover:bg-gray-200 flex items-center justify-center flex-col relative">
                <LazyLoadImage
                  alt="image"
                  className="!w-full !h-full !object-cover"
                  wrapperClassName="w-full h-full"
                  effect="blur"
                  wrapperProps={{
                    style: { transitionDelay: "1s" },
                  }}
                  src="https://wallpapercave.com/wp/wp6373492.jpg"
                />
              </div>
            </div>

            <div className="uploadBoxWrapper relative">
              <span className="absolute w-[20x] min-w-[20px] cursor-pointer h-[20px] rounded-full overflow-hidden bg-red-700 -top-[5px] -right-[5px] flex items-center justify-center z-50">
                <IoMdClose className="text-white text-[17px]" />
              </span>
              <div className="uploadBox p-0 rounded-md overflow-hidden border border-dashed border-[rgba(0,0,0,0.2)] h-[170px] w-[100%] bg-gray-100 cursor-pointer hover:bg-gray-200 flex items-center justify-center flex-col relative">
                <LazyLoadImage
                  alt="image"
                  className="!w-full !h-full !object-cover"
                  wrapperClassName="w-full h-full"
                  effect="blur"
                  wrapperProps={{
                    style: { transitionDelay: "1s" },
                  }}
                  src="https://wallpapercave.com/wp/wp6373492.jpg"
                />
              </div>
            </div>

            <div className="uploadBoxWrapper relative">
              <span className="absolute w-[20x] min-w-[20px] cursor-pointer h-[20px] rounded-full overflow-hidden bg-red-700 -top-[5px] -right-[5px] flex items-center justify-center z-50">
                <IoMdClose className="text-white text-[17px]" />
              </span>
              <div className="uploadBox p-0 rounded-md overflow-hidden border border-dashed border-[rgba(0,0,0,0.2)] h-[170px] w-[100%] bg-gray-100 cursor-pointer hover:bg-gray-200 flex items-center justify-center flex-col relative">
                <LazyLoadImage
                  alt="image"
                  className="!w-full !h-full !object-cover"
                  wrapperClassName="w-full h-full"
                  effect="blur"
                  wrapperProps={{
                    style: { transitionDelay: "1s" },
                  }}
                  src="https://wallpapercave.com/wp/wp6373492.jpg"
                />
              </div>
            </div>

            <div className="uploadBoxWrapper relative">
              <span className="absolute w-[20x] min-w-[20px] cursor-pointer h-[20px] rounded-full overflow-hidden bg-red-700 -top-[5px] -right-[5px] flex items-center justify-center z-50">
                <IoMdClose className="text-white text-[17px]" />
              </span>
              <div className="uploadBox p-0 rounded-md overflow-hidden border border-dashed border-[rgba(0,0,0,0.2)] h-[170px] w-[100%] bg-gray-100 cursor-pointer hover:bg-gray-200 flex items-center justify-center flex-col relative">
                <LazyLoadImage
                  alt="image"
                  className="!w-full !h-full !object-cover"
                  wrapperClassName="w-full h-full"
                  effect="blur"
                  wrapperProps={{
                    style: { transitionDelay: "1s" },
                  }}
                  src="https://wallpapercave.com/wp/wp6373492.jpg"
                />
              </div>
            </div>
            <UploadBox multiple={true} />
          </div>
        </div>

        <br />
        <br />

        <div className="w-[250px]">
          <Button
            type="button"
            className="btn-blue  btn-lg flex items-center w-full gap-2"
          >
            <FaCloudUploadAlt className="text-[25px] text-white" /> Publish and
            View
          </Button>
        </div>
      </form>
    </section>
  );
};

export default AddHomeSlide;
