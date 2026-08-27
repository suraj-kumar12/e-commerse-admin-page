import React, { useContext } from "react";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Rating from "@mui/material/Rating";
import UploadBox from "../../Component/UploadBox";
// import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { IoMdClose } from "react-icons/io";
import { Button, CircularProgress, Switch } from "@mui/material";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useState } from "react";
import { MyContext } from "../../App";
import {
  deleteImages,
  editData,
  fetchDataFromApi,
  postData,
} from "../../utils/api";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
// import Switch from "@mui/material/Switch";

const label = { inputProps: { "aria-label": "Switch demo" } };

const EditProduct = () => {
  const [productCat, setProductCat] = useState("");
  const [productSubCat, setProductSubCat] = useState("");
  const [productFeatured, setProductFeatured] = useState("");
  const [productRam, setProductRam] = useState([]);
  const [productRamData, setProductRamData] = useState([]);
  const [productWeight, setProductWeight] = useState([]);
  const [productWeightData, setProductWeightData] = useState([]);
  const [productSize, setProductSize] = useState([]);
  const [productSizeData, setProductSizeData] = useState([]);
  const [productThirdLavelCat, setProductThirdLavelCat] = useState("");
  const [previews, setPreviews] = useState([]);
  const [bannerPreviews, setBannerPreviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [checkedSwitch, setCheckedSwitch] = useState(false);
  const [formFields, setFormFields] = useState({
    name: "",
    description: "",
    images: "",
    brand: "",
    price: "",
    oldPrice: "",
    catName: "",
    catId: "",
    subCatId: "",
    subCat: "",
    thirdsubCat: "",
    thirdsubCatId: "",
    countInStock: "",
    rating: "",
    isFeatured: false,
    discount: "",
    productRam: [],
    size: [],
    productWeight: [],
  });

  const context = useContext(MyContext);
  const navigate = useNavigate();

  useEffect(() => {
    // get api for productRAMS .........

    fetchDataFromApi("/api/product/productRAMS/get").then((res) => {
      setProductRamData(res?.data);
    });

    // get api for productWeight .........
    fetchDataFromApi("/api/product/productWeight/get").then((res) => {
      setProductWeightData(res?.data);
    });

    // get api for productSize .........
    fetchDataFromApi("/api/product/productSize/get").then((res) => {
      setProductSizeData(res?.data);
    });
    // get api for product data ..........
    fetchDataFromApi(`/api/product/${context?.isOpenFullScreenPanel?.id}`).then(
      (res) => {
        //
        setFormFields({
          name: res?.product?.name,
          description: res?.product?.description,
          images: res?.product?.images,
          brand: res?.product?.brand,
          price: res?.product?.price,
          oldPrice: res?.product?.oldPrice,
          catName: res?.product?.catName,
          catId: res?.product?.catId,
          subCat: res?.product?.subCat,
          subCatId: res?.product?.subCatId,
          thirdsubCat: res?.product?.thirdsubCat,
          thirdsubCatId: res?.product?.thirdsubCatId,
          countInStock: res?.product?.countInStock,
          rating: res?.product?.rating,
          isFeatured: res?.product?.isFeatured,
          discount: res?.product?.discount,
          productRam: res?.product?.productRam,
          size: res?.product?.size,
          productWeight: res?.product?.productWeight,
          bannerimages: res?.product?.bannerimages,
          bannerTitleName: res?.product?.bannerTitleName,
          isDisplayOnHomeBanner: res?.product?.isDisplayOnHomeBanner,
        });

        setProductCat(res?.product?.catId);
        setProductSubCat(res?.product?.subCatId);
        setProductFeatured(res?.product?.isFeatured);
        setProductThirdLavelCat(res?.product?.thirdsubCatId);
        setProductWeight(res?.product?.productWeight);
        setProductRam(res?.product?.productRam);
        setProductSize(res?.product?.size);
        setPreviews(res?.product?.images);
        setBannerPreviews(res?.product?.bannerimages);
        setCheckedSwitch(res?.product?.isDisplayOnHomeBanner);
      }
    );
  }, []);

  // category ...........

  const handleChangeProductCat = (event) => {
    const value = event.target.value;
    setProductCat(value);
    setFormFields((prev) => ({
      ...prev,
      category: value,
      catId: value,
    }));
  };
  const selectCatByName = (name) => {
    setFormFields((prev) => ({
      ...prev,
      catName: name,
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

  const selectSubCatByName = (name) => {
    formFields.subCat = name;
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

  const selectSubCatByThirdLavel = (name) => {
    formFields.thirdsubCat = name;
  };

  // featured ...............
  const handleChangeProductFeatured = (event) => {
    setProductFeatured(event.target.value);
    setFormFields((prev) => ({
      ...prev,
      isFeatured: event.target.value,
    }));
  };

  // RAM .........
  const handleChangeProductRam = (event) => {
    const value = event.target.value;
    setProductRam(value);
    setFormFields((prev) => ({
      ...prev,
      productRam: value,
    }));
  };

  // product weight .........

  const handleChangeProductWeight = (event) => {
    const value = event.target.value;
    setProductWeight(value);
    setFormFields((prev) => ({
      ...prev,
      productWeight: value,
    }));
  };

  // ....product size ...........

  const handleChangeProductSize = (event) => {
    const value = event.target.value;
    setProductSize(value);

    setFormFields((prev) => ({
      ...prev,
      size: value,
    }));
  };

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const onChangeRating = (event) => {
    setFormFields((prev) => ({
      ...prev,
      rating: event.target.value,
    }));
  };

  // Removing Banner Images >>>>>>>>>>>>>>>>>>

  const setBannerImagesFun = (previewsArr) => {
    setBannerPreviews((prev) => [...prev, ...previewsArr]); // immutable update
    formFields.bannerimages = [...bannerPreviews, ...previewsArr];
  };

  const removeBannerImg = (bannerImage, index) => {
    var imageArr = [];
    imageArr = bannerPreviews;

    deleteImages(`/api/category/deleteImage?img=${bannerImage}`).then((res) => {
      imageArr.splice(index, 1);
      setBannerPreviews([]);
      setTimeout(() => {
        setBannerPreviews(imageArr);
        formFields.images = imageArr;
      }, 1000);
    });
  };

  // >>>>>>>>>>>> images >>>>>>>>>>>>>>>>>
  const setPreviewsFun = (previewsArr) => {
    const imgArr = [...previews, ...previewsArr];
    setPreviews(imgArr);
    setFormFields((prev) => ({ ...prev, images: imgArr }));
  };

  const removeImg = (image, index) => {
    deleteImages(`/api/category/deleteImage?img=${image}`).then(() => {
      const updated = previews.filter((_, i) => i !== index);
      setPreviews(updated);
      setFormFields((prev) => ({ ...prev, images: updated }));
    });
  };

  // >>>>>>>>>>>>>>>>>>>>>> handleChangeSwitch >>>>>>>>>>>>>>>>>>>>>>>>>>>>

  const handleChangeSwitch = (e) => {
    setCheckedSwitch(e.target.checked);
    formFields.isDisplayOnHomeBanner = e.target.checked;
  };

  // >>>>>>>>>>>>>>>>> handle submit for edit >>>>>>>>>>>>>>>>>>
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.name === "") {
      context.openAlertBox("error", "please enter Product name");
      setIsLoading(false);
      return false;
    }

    if (formFields.description === "") {
      context.openAlertBox("error", "please enter Product description");
      setIsLoading(false);
      return false;
    }

    if (formFields.catId === "") {
      context.openAlertBox("error", "please select Product category");
      setIsLoading(false);
      return false;
    }

    if (formFields.price === "") {
      context.openAlertBox("error", "please enter Product price");
      setIsLoading(false);
      return false;
    }

    if (formFields.oldPrice === "") {
      context.openAlertBox("error", "please enter Product oldPrice");
      setIsLoading(false);
      return false;
    }

    if (formFields.countInStock === "") {
      context.openAlertBox("error", "please enter Product countInStock");
      setIsLoading(false);
      return false;
    }

    if (formFields.brand === "") {
      context.openAlertBox("error", "please enter Product brand");
      setIsLoading(false);
      return false;
    }

    if (formFields.rating === "") {
      context.openAlertBox("error", "please enter Product rating");
      setIsLoading(false);
      return false;
    }

    if (formFields.discount === "") {
      context.openAlertBox("error", "please enter Product discount");
      setIsLoading(false);
      return false;
    }

    if (previews?.length === 0) {
      context.openAlertBox("error", "please select Product Image");
      setIsLoading(false);
      return false;
    }
    // >>>>>>>>>>>>>>>>>>>>>>. Edit Product Data >>>>>>>>>>>>>>>>>>>>>
    editData(
      `/api/product/updateProduct/${context?.isOpenFullScreenPanel?.id}`,
      formFields
    ).then((res) => {
      if (res?.data?.error === false) {
        setTimeout(() => {
          context.openAlertBox("success", res?.data?.message);
          setIsLoading(false);
          context.setIsOpenFullScreenPanel({
            open: false,
          });
          navigate("/products");
        }, 1000);
      } else {
        setIsLoading(false);
        context.openAlertBox("error", res?.data?.message);
      }
    });
  };

  return (
    <section className="p-5 bg-gray-50">
      <form className="form p-8 py-3" onSubmit={handleSubmit}>
        <div className="scroll max-h-[72vh] overflow-y-scroll pr-4">
          <div className="grid grid-cols-1 mb-3">
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1">Product Name</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="name"
                value={formFields.name}
                onChange={onChangeInput}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 mb-3">
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1">
                Product Description
              </h3>
              <textarea
                type="text"
                className="w-full bg-[#fff] h-[140px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="description"
                value={formFields.description}
                onChange={onChangeInput}
              />
            </div>
          </div>

          <div className="grid grid-cols-4 mb-3 gap-4">
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Category
              </h3>

              {/* category ............  */}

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
                      <MenuItem
                        value={cat?._id}
                        key={index}
                        onClick={() => selectCatByName(cat?.name)}
                      >
                        {cat?.name}
                      </MenuItem>
                    );
                  })}
                </Select>
              )}
            </div>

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
                          <MenuItem
                            value={subCat?._id}
                            key={index}
                            onClick={() => selectSubCatByName(subCat?.name)}
                          >
                            {subCat?.name}
                          </MenuItem>
                        );
                      })
                    );
                  })}
                </Select>
              )}
            </div>

            {/* Third label Category ...........  */}

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Third Label Category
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
                              <MenuItem
                                value={thirdLavelCat?._id}
                                key={index}
                                onClick={() =>
                                  selectSubCatByThirdLavel(thirdLavelCat?.name)
                                }
                              >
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

            {/* price ..........  */}

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Price
              </h3>
              <input
                type="number"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.2)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="price"
                value={formFields.price}
                onChange={onChangeInput}
              />
            </div>
          </div>

          <div className="grid grid-cols-4 mb-3 gap-4">
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Old Price
              </h3>

              {/* ............old price ..........  */}
              <input
                type="number"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.2)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="oldPrice"
                value={formFields.oldPrice}
                onChange={onChangeInput}
              />
            </div>
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Is Featured?
              </h3>

              {/* Featured..................  */}
              <Select
                labelId="demo-simple-select-label"
                id="propCatDrop"
                className="w-full"
                size="small"
                value={productFeatured}
                label="Age"
                onChange={handleChangeProductFeatured}
              >
                <MenuItem value={true}>True</MenuItem>
                <MenuItem value={false}>False</MenuItem>
              </Select>
            </div>

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Stock
              </h3>
              <input
                type="number"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.2)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="countInStock"
                value={formFields.countInStock}
                onChange={onChangeInput}
              />
            </div>

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Brand
              </h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.2)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="brand"
                value={formFields.brand}
                onChange={onChangeInput}
              />
            </div>
          </div>

          <div className="grid grid-cols-4 mb-3 gap-4">
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Discount
              </h3>
              <input
                type="number"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.2)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="discount"
                value={formFields.discount}
                onChange={onChangeInput}
              />
            </div>
            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product RAMS
              </h3>

              {productRamData.length !== 0 && (
                <Select
                  multiple
                  labelId="demo-simple-select-label"
                  id="propCatDrop"
                  className="w-full"
                  size="small"
                  value={productRam}
                  label="Age"
                  onChange={handleChangeProductRam}
                >
                  {productRamData.map((item, index) => {
                    return (
                      <MenuItem value={item?.name} key={index}>
                        {item?.name}
                      </MenuItem>
                    );
                  })}
                </Select>
              )}
            </div>

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Weight
              </h3>

              {productWeightData?.length !== 0 && (
                <Select
                  multiple
                  labelId="demo-simple-select-label"
                  id="propCatDrop"
                  className="w-full"
                  size="small"
                  value={productWeight}
                  label="Age"
                  onChange={handleChangeProductWeight}
                >
                  {productWeightData?.map((item, index) => {
                    return (
                      <MenuItem value={item?.name} key={index}>
                        {item?.name}
                      </MenuItem>
                    );
                  })}
                </Select>
              )}
            </div>

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Size
              </h3>

              {productSizeData?.length !== 0 && (
                <Select
                  multiple
                  labelId="demo-simple-select-label"
                  id="propCatDrop"
                  className="w-full"
                  size="small"
                  value={productSize}
                  label="Age"
                  onChange={handleChangeProductSize}
                >
                  {productSizeData?.map((item, index) => {
                    return <MenuItem value={item?.name}>{item?.name}</MenuItem>;
                  })}
                </Select>
              )}
            </div>

            <div className="col">
              <h3 className="text-[14px] font-[500] mb-1 text-black">
                Product Rating
              </h3>
              <Rating
                name="half-rating"
                // defaultValue={2.5}
                value={formFields.rating}
                onChange={onChangeRating}
              />
            </div>
          </div>

          <div className="col w-full p-5 px-0">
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
                url="/api/product/uploadImages"
                setPreviewsFun={setPreviewsFun}
              />
            </div>
          </div>

          {/* >>>>>>>>>>>>>>>>>>>>>>> Banner Images >>>>>>>>>>>>>>>>>>>>>>>>  */}

          <div className="col w-full p-5 px-0">
            <div className="card shadow-md bg-white p-4 w-full">
              <div className="flex item-center gap-10">
                <h3 className="font-[700] text-[18px] mb-3">Banner Images</h3>
                <Switch
                  {...label}
                  onChange={handleChangeSwitch}
                  checked={checkedSwitch}
                />
              </div>
              <div className="grid grid-cols-7 gap-4 mb-3">
                {bannerPreviews?.length !== 0 &&
                  bannerPreviews?.map((bannerImage, index) => {
                    return (
                      <div className="uploadBoxWrapper relative" key={index}>
                        <span
                          className="absolute w-[20x] min-w-[20px] cursor-pointer h-[20px] rounded-full overflow-hidden bg-red-700 -top-[5px] -right-[5px] flex items-center justify-center z-50"
                          onClick={() => removeBannerImg(bannerImage, index)}
                        >
                          <IoMdClose className="text-white text-[17px]" />
                        </span>

                        <div className="uploadBox p-0 rounded-md overflow-hidden border border-dashed border-[rgba(0,0,0,0.2)] h-[170px] w-[100%] bg-gray-100 cursor-pointer hover:bg-gray-200 flex items-center justify-center flex-col relative">
                          <img
                            src={bannerImage}
                            alt=""
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                    );
                  })}

                <UploadBox
                  multiple={true}
                  name="bannerimages"
                  url="/api/product/uploadBannerImages"
                  setPreviewsFun={setBannerImagesFun}
                />
              </div>
              <h3 className="font-[700] text-[18px] mb-3">Banner Title</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="bannerTitleName"
                value={formFields.bannerTitleName}
                onChange={onChangeInput}
              />
            </div>
          </div>
        </div>

        <hr />
        <br />

        <Button
          type="submit"
          className="btn-blue btn-lg flex items-center w-full gap-2"
          disabled={isLoading}
        >
          {isLoading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            <>
              <FaCloudUploadAlt className="text-[25px] text-white" />
              Publish and View
            </>
          )}
        </Button>
      </form>
    </section>
  );
};

export default EditProduct;
