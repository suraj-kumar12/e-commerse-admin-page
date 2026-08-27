import { Button, CircularProgress, MenuItem, Select } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { MdOutlineModeEdit } from "react-icons/md";
import { MyContext } from "../../App";
import { deleteData, editData } from "../../utils/api";

const EditSubCatBox = (props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectVal, setSelectVal] = useState("");
  const [formFields, setFormFields] = useState({
    name: "",
    parentCatName: null,
    parentId: null,
  });
  const context = useContext(MyContext);

  useEffect(() => {
    setFormFields({
      name: props?.name || "",
      parentCatName: props?.selectedCatName || null,
      parentId: props?.selectedCat || null,
    });
    setSelectVal(props?.selectedCat || "");
  }, [props?.name, props?.selectedCatName, props?.selectedCat]);

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({
      ...prev,
      [name]: value,
      parentId: selectVal,
    }));
  };

  const handleChange = (event) => {
    const value = event.target.value;
    setSelectVal(value);
    setFormFields((prev) => ({
      ...prev,
      parentId: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.name === "") {
      context?.openAlertBox("error", "please enter category name");
      return false;
    }

    editData(`/api/category/${props?.id}`, formFields).then((res) => {
      setTimeout(() => {
        context.openAlertBox("success", res?.data?.message);
        context?.getCat();
        setIsLoading(false);
      }, 1000);
    });
  };

  const deleteCat = (id) => {
    deleteData(`/api/category/${id}`).then((res) => {
      context?.getCat();
    });
  };
  return (
    <form
      className="w-full flex items-center gap-3 p-0 px-4"
      onSubmit={handleSubmit}
    >
      {editMode === true && (
        <>
          <div className="flex items-center justify-between py-2 gap-4">
            <div className="w-[150px]">
              <Select
                style={{ zoom: "75%" }}
                className="w-full"
                size="small"
                value={selectVal}
                onChange={handleChange}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
              >
                {props?.catData?.length !== 0 &&
                  props?.catData?.map((item, index) => {
                    return (
                      <MenuItem
                        value={item?._id}
                        key={index}
                        onClick={() =>
                          setFormFields((prev) => ({
                            ...prev,
                            parentCatName: item?.name,
                          }))
                        }
                      >
                        {item?.name}
                      </MenuItem>
                    );
                  })}
              </Select>
            </div>

            <input
              type="text"
              className="w-full h-[30px] border border-[rgba(0,0,0,0.2)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
              name="name"
              value={formFields?.name}
              onChange={onChangeInput}
            />

            <div className="flex items-center gap-2">
              <Button
                size="small"
                className="btn-sml"
                type="submit"
                variant="contained"
              >
                {isLoading === true ? (
                  <CircularProgress color="inherit" />
                ) : (
                  <>Edit</>
                )}
              </Button>

              <Button
                size="small"
                variant="outlined"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </>
      )}
      {editMode === false && (
        <>
          <span className="font-[500] text-[14px]">{props?.name}</span>
          <div className="flex items-center ml-auto gap-2">
            <Button
              className="!min-w-[35px] !w-[35px] !h-[35px] !rounded-full !text-black"
              onClick={() => {
                setEditMode(true);
              }}
            >
              <MdOutlineModeEdit />
            </Button>

            <Button
              className="!min-w-[35px] !w-[35px] !h-[35px] !rounded-full !text-black"
              onClick={() => deleteCat(props?.id)}
            >
              <FaRegTrashAlt />
            </Button>
          </div>
        </>
      )}
    </form>
  );
};

export default EditSubCatBox;
