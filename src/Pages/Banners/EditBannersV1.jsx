import React, { useEffect } from "react";
import { useContext } from "react";
import { useState } from "react";
import { MyContext } from "../../App";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import UploadBox from "../../Component/UploadBox";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { FaCloudUploadAlt } from "react-icons/fa";
import CircularProgress from "@mui/material/CircularProgress";
import { IoMdClose } from "react-icons/io";
import {
  deleteImages,
  editData,
  fetchDataFromApi,
  postData,
} from "../../utils/api";

const EditBannersV1 = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [productThirdLavelCat, setProductThirdLavelCat] = useState("");
  const [productSubCat, setProductSubCat] = useState("");
  const [previews, setPreviews] = useState([]);
  const [productCat, setProductCat] = useState("");
  const [alignInfo, setAlignInfo] = useState("");
  const [formFields, setFormFields] = useState({
    catId: "",
    bannerTitle: "",
    subCatId: "",
    thirdsubCatId: "",
    price: "",
    alignInfo: "",
  });

  const context = useContext(MyContext);
  const navigate = useNavigate();

  useEffect(() => {
    const id = context?.isOpenFullScreenPanel?.id;
    if (!id) return;

    fetchDataFromApi(`/api/bannerV1/${id}`).then((res) => {
      if (res?.banner) {
        setFormFields({
          catId: res.banner.catId || "",
          subCatId: res.banner.subCatId || "",
          thirdsubCatId: res.banner.thirdsubCatId || "",
          bannerTitle: res.banner.bannerTitle || "",
          price: res.banner.price || "",
          alignInfo: res.banner.alignInfo,
        });

        setProductCat(res.banner.catId || "");
        setProductSubCat(res.banner.subCatId || "");
        setProductThirdLavelCat(res.banner.thirdsubCatId || "");
        setPreviews(res.banner.images || []);
        setAlignInfo(res.banner.alignInfo);
      }
    });
  }, [context?.isOpenFullScreenPanel?.id]);

  // >>>>>>>>>>>> onChangeInput >>>>>>>>>>>
  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  // category ...........

  const handleChangeProductCat = (event) => {
    const value = event.target.value;
    setProductCat(value);
    setFormFields((prev) => ({
      ...prev,
      catId: value,
    }));
  };

  // subCategory .............
  const handleChangeProductSubCat = (event) => {
    const value = event.target.value;
    setProductSubCat(value);
    setFormFields((prev) => ({
      ...prev,
      subCatId: value,
    }));
  };

  // ........ThirdLavelCategory .............
  const handleChangeProductThirdLavelCat = (event) => {
    const value = event.target.value;
    setProductThirdLavelCat(value);

    setFormFields((prev) => ({
      ...prev,
      thirdsubCatId: value,
    }));
  };

  // Align Info >>>>>>>>>>>>>>>>>>>>

  // image >>>>>>>>>>>>>>>>>>
  const setPreviewsFun = (previewsArr) => {
    setPreviews(previewsArr);
    formFields.images = previewsArr;
  };

  // >>>>>>>>>>>>.Removing Image >>>>>>>>>>>>>>>>>>
  const removeImg = (image, index) => {
    var imageArr = [];
    imageArr = previews;

    deleteImages(`/api/bannerV1/deleteImage?img=${image}`).then((res) => {
      imageArr.splice(index, 1);
      setPreviews([]);
      setTimeout(() => {
        setPreviews(imageArr);
        formFields.images = imageArr;
      }, 1000);
    });
  };

  // >>>>>>>>>>>>>>>>> form handle submit >>>>>>>>>>>>>>>>>>>>>>>
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.bannerTitle === "") {
      context.openAlertBox("error", "please enter Banner Title");
      setIsLoading(false);
      return false;
    }

    if (formFields.price === "") {
      context.openAlertBox("error", "please enter Price");
      setIsLoading(false);
      return false;
    }

    if (previews?.length === 0) {
      context.openAlertBox("error", "Please select category image");
      setIsLoading(false);
      return false;
    }

    const id = context?.isOpenFullScreenPanel?.id;
    editData(`/api/bannerV1/${id}`, formFields).then((res) => {
      setTimeout(() => {
        setIsLoading(false);
        context.setIsOpenFullScreenPanel({
          open: false,
        });
        context?.getCat();
        navigate("/bannerV1/list");
      }, 1000);
    });
  };

  return (
    <section className="p-5 bg-gray-50">
      <form className="py-3 p-8" onSubmit={handleSubmit}>
        <div className="scroll max-h-[72vh] overflow-y-scroll pr-4 pt-4">
          <div className="grid grid-cols-5 mb-3 gap-5">
            {/* >>>>>>>>>>>>>>> banner Title >>>>>>>>>>>>>>>  */}
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1">Category Name</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="bannerTitle"
                value={formFields.bannerTitle}
                onChange={onChangeInput}
              />
            </div>
            {/* >>>>>>>>>>>>. category >>>>>>>>>>>>>>>>>  */}
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1">Category Name</h3>
              {context?.catData?.length !== 0 && (
                <Select
                  labelId="demo-simple-select-label"
                  id="propCatDrop"
                  className="w-full"
                  size="small"
                  value={productCat}
                  label="Age"
                  onChange={handleChangeProductCat}
                >
                  {context?.catData?.map((cat, index) => {
                    return (
                      <MenuItem value={cat?._id} key={index}>
                        {cat?.name}
                      </MenuItem>
                    );
                  })}
                </Select>
              )}
            </div>
            {/* >>>>>>>>>>>>>>>>>>>>>> Product Sub Category >>>>>>>>>>>>>>>>>>  */}
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Sub Category
              </h3>

              {/* ........subCategory ...........  */}
              {context?.catData?.length !== 0 && (
                <Select
                  labelId="demo-simple-select-label"
                  id="propCatDrop"
                  className="w-full"
                  size="small"
                  value={productSubCat}
                  label="Sub Category"
                  onChange={handleChangeProductSubCat}
                >
                  {context?.catData?.map((cat, index) => {
                    return (
                      cat?.children?.length !== 0 &&
                      cat?.children?.map((subCat, index) => {
                        return (
                          <MenuItem value={subCat?._id}>
                            {subCat?.name}
                          </MenuItem>
                        );
                      })
                    );
                  })}
                </Select>
              )}
            </div>
            {/* >>>>>>>>>>>>>>>>>>>>> Product Third Label Category >>>>>>>>>>>>>>>  */}
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Third Label Category
              </h3>

              {/* ...ThirdLavelCat ......................  */}
              {context?.catData?.length !== 0 && (
                <Select
                  labelId="demo-simple-select-label"
                  id="propCatDrop"
                  className="w-full"
                  size="small"
                  value={productThirdLavelCat}
                  label="Third Lavel Category"
                  onChange={handleChangeProductThirdLavelCat}
                >
                  {context?.catData?.map((cat) => {
                    return (
                      cat?.children?.length !== 0 &&
                      cat?.children?.map((subCat) => {
                        return (
                          subCat?.children?.length !== 0 &&
                          subCat?.children?.map((thirdLavelCat, index) => {
                            return (
                              <MenuItem value={thirdLavelCat?._id} key={index}>
                                {thirdLavelCat?.name}
                              </MenuItem>
                            );
                          })
                        );
                      })
                    );
                  })}
                </Select>
              )}
            </div>

            {/* >>>>>>>>>>>>>>>>> Align info >>>>>>>>>>>>>>>>  */}

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Banner Info
              </h3>

              <Select
                labelId="align-info-select"
                id="alignInfo"
                className="w-full"
                size="small"
                value={alignInfo}
                label="Align Info"
                onChange={(e) => {
                  const value = e.target.value;
                  setAlignInfo(value);
                  setFormFields((prev) => ({
                    ...prev,
                    alignInfo: value,
                  }));
                }}
              >
                <MenuItem value="left">Left</MenuItem>
                <MenuItem value="right">Right</MenuItem>
              </Select>
            </div>

            {/* <<<<<<<<<<<<<<<<< Banner Price >>>>>>>>>>>>>>>>>>>>>> */}

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1">Price</h3>
              <input
                type="number"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="price"
                value={formFields.price}
                onChange={onChangeInput}
              />
            </div>
          </div>

          <br />
          {/* <div className="col w-full p-5 px-0"> */}
          <h3 className="font-[700] text-[18px] mb-3">Media & Images</h3>

          <div className="grid grid-cols-7 gap-4">
            {previews?.length !== 0 &&
              previews?.map((image, index) => {
                return (
                  <div className="uploadBoxWrapper relative" key={index}>
                    <span
                      className="absolute w-[20x] min-w-[20px] cursor-pointer h-[20px] rounded-full overflow-hidden bg-red-700 -top-[5px] -right-[5px] flex items-center justify-center z-50"
                      onClick={() => removeImg(image, index)}
                    >
                      <IoMdClose className="text-white text-[17px]" />
                    </span>

                    <div className="uploadBox p-0 rounded-md overflow-hidden border border-dashed border-[rgba(0,0,0,0.2)] h-[170px] w-[100%] bg-gray-100 cursor-pointer hover:bg-gray-200 flex items-center justify-center flex-col relative">
                      <img src={image} alt="" className="w-100" />
                    </div>
                  </div>
                );
              })}

            <UploadBox
              multiple={true}
              name="images"
              url="/api/bannerV1/uploadImages"
              setPreviewsFun={setPreviewsFun}
            />
          </div>
          {/* </div> */}
        </div>

        <br />
        <br />

        <div className="w-[250px]">
          <Button
            type="submit"
            className="btn-blue  btn-lg flex items-center w-full gap-2"
          >
            {isLoading ? (
              <CircularProgress color="inherit" size={24} />
            ) : (
              <>
                <FaCloudUploadAlt className="text-[25px] text-white" /> Publish
                and View
              </>
            )}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default EditBannersV1;
