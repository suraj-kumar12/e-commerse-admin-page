import React, { useContext, useEffect, useState } from "react";
import "react-lazy-load-image-component/src/effects/blur.css";
import UploadBox from "../../Component/UploadBox";
import { IoMdClose } from "react-icons/io";
import { Button } from "@mui/material";
import { FaCloudUploadAlt } from "react-icons/fa";
import {
  deleteImages,
  editData,
  fetchDataFromApi,
  postData,
} from "../../utils/api";
import { MyContext } from "../../App";
import CircularProgress from "@mui/material/CircularProgress";
import Editor from "react-simple-wysiwyg";
import { useNavigate } from "react-router-dom";
const EditBlog = () => {
  const context = useContext(MyContext);
  const [html, setHtml] = useState("");
  const [formFields, setFormFields] = useState({
    title: "",
    description: "",
    images: [],
  });

  const [previews, setPreviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchDataFromApi(
      `/api/blog/get/${context?.isOpenFullScreenPanel?.id}`
    ).then((res) => {
      formFields.title = res?.blog?.title;
      formFields.description = res?.blog?.description;
      formFields.images = res?.blog?.images;
      setPreviews(res?.blog?.images);
      setHtml(res?.blog?.description);
    });
  }, []);

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const setPreviewsFun = (previewsArr) => {
    setPreviews(previewsArr);
    formFields.images = previewsArr;
  };

  const removeImg = (image, index) => {
    var imageArr = [];
    imageArr = previews;

    deleteImages(`/api/category/deleteImage?img=${image}`).then((res) => {
      imageArr.splice(index, 1);
      setPreviews([]);
      setTimeout(() => {
        setPreviews(imageArr);
        formFields.images = imageArr;
      }, 100);
    });
  };

  //   onChangeDescription >>>>>>>>>>>>>>>>>
  const onChangeDescription = (e) => {
    const value = e.target.value;

    setHtml(value);

    setFormFields((prev) => ({
      ...prev,
      description: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.title === "") {
      context.openAlertBox("error", "please enter blog title");
      setIsLoading(false);
      return false;
    }

    if (formFields.description === "") {
      context.openAlertBox("error", "please enter blog description");
      setIsLoading(false);
      return false;
    }

    if (previews?.length === 0) {
      context.openAlertBox("error", "Please select category image");
      setIsLoading(false);
      return false;
    }

    editData(
      `/api/blog/update/${context?.isOpenFullScreenPanel?.id}`,
      formFields
    ).then((res) => {
      setTimeout(() => {
        setIsLoading(false);
        context.setIsOpenFullScreenPanel({
          open: false,
        });
        context?.getBlogData();
        navigate("/blog/list");
      }, 1000);
    });
  };

  return (
    <section className="p-5 bg-gray-50">
      <form className="form p-8 py-3" onSubmit={handleSubmit}>
        <div className="scroll max-h-[72vh] overflow-y-scroll pr-4 pt-4">
          <div className="grid grid-cols-1 mb-3 gap-6">
            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">Blog title</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="title"
                value={formFields.title}
                onChange={onChangeInput}
              />
            </div>

            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">Blog Description</h3>
              <Editor
                value={html}
                onChange={onChangeDescription}
                containerProps={{ style: { resize: "vertical" } }}
              />
            </div>
          </div>

          <br />

          <h3 className="text-[14px] font-[500] mb-2 text-black">Blog Image</h3>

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
              url="/api/blog/uploadImages"
              setPreviewsFun={setPreviewsFun}
            />
          </div>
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

export default EditBlog;
