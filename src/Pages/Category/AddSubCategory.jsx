import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import UploadBox from "../../Component/UploadBox";
import { Button, MenuItem, Select } from "@mui/material";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useContext } from "react";
import { MyContext } from "../../App";
import { useState } from "react";
import { postData } from "../../utils/api";
import CircularProgress from "@mui/material/CircularProgress";
import { useNavigate } from "react-router-dom";

const AddSubCategory = () => {
  const [productCat, setProductCat] = useState("");
  const [productCat2, setProductCat2] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [formFields, setFormFields] = useState({
    name: "",
    parentCatName: null,
    parentId: null,
  });

  const [formFields2, setFormFields2] = useState({
    name: "",
    parentCatName: null,
    parentId: null,
  });

  // useContext ..........
  const context = useContext(MyContext);
  const navigate = useNavigate();

  const handleChangeProductCat = (event) => {
    setProductCat(event.target.value);
    formFields.parentId = event.target.value;
  };

  const handleChangeProductCat2 = (event) => {
    setProductCat2(event.target.value);
    formFields2.parentId = event.target.value;
  };

  const selecteCatFun = (catName) => {
    formFields.parentCatName = catName;
  };

  const selecteCatFun2 = (catName) => {
    formFields2.parentCatName = catName;
  };

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    // const catId = productCat;
    // setProductCat(catId);
    setFormFields(() => {
      return {
        ...formFields,
        [name]: value,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.name === "") {
      context.openAlertBox("error", "Please enter category name");
      setIsLoading(false);
      return false;
    }

    if (productCat === "") {
      context.openAlertBox("error", "Please enter parent category");
      setIsLoading(false);
      return false;
    }

    postData("/api/category/create", formFields).then((res) => {
      setTimeout(() => {
        setIsLoading(false);
        context?.setIsOpenFullScreenPanel({
          open: false,
        });
        context?.getCat();
      }, 1000);
    });
  };

  const onChangeInput2 = (e) => {
    const { name, value } = e.target;

    // const catId = productCat;
    // setProductCat(catId);
    setFormFields2(() => {
      return {
        ...formFields2,
        [name]: value,
      };
    });
  };

  const handleSubmit2 = (e) => {
    e.preventDefault();
    setIsLoading2(true);

    if (formFields2.name === "") {
      setIsLoading2(false);
      context?.openAlertBox("error", "please enter category name");
      return false;
    }

    if (productCat2 === "") {
      context.openAlertBox("error", "Please enter parent category");
      setIsLoading2(false);
      return false;
    }

    postData("/api/category/create", formFields2).then((res) => {
      setTimeout(() => {
        setIsLoading2(false);
        context?.setIsOpenFullScreenPanel({
          open: false,
        });
        context?.getCat();
        navigate("/subCategory/list");
      }, 1000);
    });
  };

  return (
    <section className="p-5 bg-gray-50 grid grid-cols-2">
      <form className="form p-8 py-3" onSubmit={handleSubmit}>
        <h4 className="font-[600]">Add Sub Category</h4>
        <div className="scroll max-h-[72vh] overflow-y-scroll pr-4 pt-4">
          <div className="grid grid-cols-2 mb-5 gap-5">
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
                {context?.catData?.length !== 0 &&
                  context?.catData?.map((item, index) => {
                    return (
                      <MenuItem
                        key={index}
                        value={item?._id}
                        onClick={selecteCatFun(item?.name)}
                      >
                        {item?.name}
                      </MenuItem>
                    );
                  })}
              </Select>
            </div>

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1">Sub Category Name</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="name"
                value={formFields.name}
                onChange={onChangeInput}
              />
            </div>
          </div>

          <br />
        </div>

        <div className="w-[250px]">
          <Button
            type="submit"
            className="btn-blue  btn-lg flex items-center w-full gap-2"
          >
            {isLoading ? (
              <CircularProgress color="inherit" size={22} />
            ) : (
              <>
                <FaCloudUploadAlt className="text-[25px] text-white" />
                Publish and View
              </>
            )}
          </Button>
        </div>
      </form>

      <form className="form p-8 py-3" onSubmit={handleSubmit2}>
        <h4 className="font-[600]">Add Third Level Category</h4>
        <div className="scroll max-h-[72vh] overflow-y-scroll pr-4 pt-4">
          <div className="grid grid-cols-2 mb-5 gap-5">
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Category
              </h3>
              <Select
                labelId="demo-simple-select-label"
                id="propCatDrop"
                className="w-full"
                size="small"
                value={productCat2}
                label="Age"
                onChange={handleChangeProductCat2}
              >
                {context?.catData?.length !== 0 &&
                  context?.catData?.map((item, index) => {
                    return (
                      item?.children?.length !== 0 &&
                      item?.children?.map((item2, index) => {
                        return (
                          <MenuItem
                            key={index}
                            value={item2?._id}
                            onClick={selecteCatFun2(item2?.name)}
                          >
                            {item2?.name}
                          </MenuItem>
                        );
                      })
                    );
                  })}
              </Select>
            </div>

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1">Sub Category Name</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="name"
                value={formFields2.name}
                onChange={onChangeInput2}
              />
            </div>
          </div>

          <br />
        </div>

        <div className="w-[250px]">
          <Button
            type="submit"
            className="btn-blue  btn-lg flex items-center w-full gap-2"
          >
            {isLoading2 ? (
              <CircularProgress color="inherit" size={22} />
            ) : (
              <>
                <FaCloudUploadAlt className="text-[25px] text-white" />
                Publish and View
              </>
            )}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default AddSubCategory;
