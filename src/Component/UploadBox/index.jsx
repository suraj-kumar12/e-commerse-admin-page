import React, { useState } from "react";
import { FaImages } from "react-icons/fa";
import { uploadImage, uploadImages } from "../../utils/api";
import CircularProgress from "@mui/material/CircularProgress";

const UploadBox = (props) => {
  const [previews, setPreviews] = useState([]);
  const [upLoading, setUpLoading] = useState(false);

  const formData = new FormData();
  const onChangeFile = async (e, apiEndPoint) => {
    try {
      setPreviews([]);

      const files = e.target.files;
      setUpLoading(true);

      // ✅ FormData create

      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        if (
          file &&
          (file.type === "image/jpeg" ||
            file.type === "image/jpg" ||
            file.type === "image/png" ||
            file.type === "image/webp")
        ) {
          // ✅ append with props.name (e.g. "images")
          formData.append(props?.name, file);

          // ✅ preview
          const previewUrl = URL.createObjectURL(file);
          setPreviews((prev) => [...prev, previewUrl]);
        } else {
          setUpLoading(false);
          alert("Please select a valid JPG, JPEG, WEBP, or PNG file.");
          return false;
        }
      }

      const res = await uploadImages(apiEndPoint, formData);

      props?.setPreviewsFun(res?.data?.images);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setUpLoading(false);
    }
  };

  return (
    <div className="uploadBox p-3 rounded-md overflow-hidden border border-dashed border-[rgba(0,0,0,0.2)] h-[170px] w-[100%] bg-gray-100 cursor-pointer hover:bg-gray-200 flex items-center justify-center flex-col relative">
      {upLoading === true ? (
        <>
          <CircularProgress color="inherit" />
          <h4>uploading.....</h4>
        </>
      ) : (
        <>
          <FaImages className="text-[50px] opacity-35 pointer-events-none" />
          <h4 className="text-[14px]">Upload Image</h4>

          <input
            type="file"
            accept="image/*"
            multiple={props.multiple !== undefined ? props.multiple : false}
            className="absolute top-0 left-0 w-full h-full z-50 opacity-0"
            onChange={(e) => onChangeFile(e, props?.url)}
            name={props?.name}
          />
        </>
      )}
    </div>
  );
};

export default UploadBox;
