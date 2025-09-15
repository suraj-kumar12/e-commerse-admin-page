import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import UploadBox from "../../Component/UploadBox";
import { IoMdClose } from "react-icons/io";
import { Button, MenuItem, Select } from "@mui/material";
import { FaCloudUploadAlt } from "react-icons/fa";

const AddSubCategory = () => {
  const [productCat, setProductCat] = React.useState("");
  const [productSubCat, setProductSubCat] = React.useState("");
  const handleChangeProductSubCat = (event) => {
    setProductSubCat(event.target.value);
  };
  const handleChangeProductCat = (event) => {
    setProductCat(event.target.value);
  };
  return (
    <section className="p-5 bg-gray-50">
      <form className="form p-8 py-3">
        <div className="scroll max-h-[72vh] overflow-y-scroll pr-4 pt-4">
          <div className="grid grid-cols-4 mb-5 gap-5">
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Category
              </h3>
              <Select
                labelId="demo-simple-select-label"
                id="propCatDrop"
                className="w-full"
                size="small"
                value={productCat}
                label="Age"
                onChange={handleChangeProductCat}
              >
                <MenuItem value={null}>none</MenuItem>
                <MenuItem value={10}>Fashion</MenuItem>
                <MenuItem value={20}>Beauty</MenuItem>
                <MenuItem value={30}>Wellness</MenuItem>
              </Select>
            </div>

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1">Sub Category Name</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
              />
            </div>
          </div>

          <br />
        </div>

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

export default AddSubCategory;
