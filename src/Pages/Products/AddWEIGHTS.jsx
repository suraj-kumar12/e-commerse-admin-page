import React from "react";
import { Button, Checkbox } from "@mui/material";
import { FaCloudUploadAlt } from "react-icons/fa";
import { LuTrash } from "react-icons/lu";
import { MdOutlineEdit } from "react-icons/md";
import {
  deleteData,
  editData,
  fetchDataFromApi,
  postData,
} from "../../utils/api";
import { useState } from "react";
import { useContext } from "react";
import { MyContext } from "../../App";
import { useEffect } from "react";
import CircularProgress from "@mui/material/CircularProgress";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const AddWEIGHTS = () => {
  const [formField, setFormField] = useState({
    name: "",
  });

  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editId, setEditId] = useState("");

  const context = useContext(MyContext);

  // get product Rams ..........
  useEffect(() => {
    getWeightData();
  }, []);

  const getWeightData = () => {
    fetchDataFromApi("/api/product/productWeight/get").then((res) => {
      setData(res?.data);
    });
  };

  // ........form submit ............
  const handleSubmit = (e) => {
    setIsLoading(true);
    e.preventDefault();

    if (formField.name === "") {
      context.openAlertBox("error", "Please enter Product WEIGHT");
      setIsLoading(false);
      return false;
    }
    //  create product .............
    if (editId === "") {
      postData("/api/product/productWeight/create", formField).then((res) => {
        if (res?.error === false) {
          setTimeout(() => {
            getWeightData();
            context.openAlertBox("success", res?.message);
            setIsLoading(false);
            setFormField({ name: "" });
          }, 1000);
        } else {
          context.openAlertBox("error", res?.message);
        }
      });
    }

    // ...........update product ..............
    if (editId !== "") {
      editData(`/api/product/productWeight/${editId}`, formField).then(
        (res) => {
          if (res?.data?.error === false) {
            setTimeout(() => {
              context.openAlertBox("success", res?.data?.message);
              setFormField({ name: "" });
              setEditId("");
              getWeightData();
              setIsLoading(false);
            }, 1500);
          } else {
            context.openAlertBox("error", res?.data?.message);
          }
        }
      );
    }
  };

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormField((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // delete RAMS .............
  const deleteWeightData = (id) => {
    deleteData(`/api/product/productWeight/${id}`).then((res) => {
      getWeightData();
      context.openAlertBox("success", "Product Weight deleted successfully");
    });
  };

  // edit RAMS PRODUCT ............

  const editProductWeight = (id) => {
    fetchDataFromApi(`/api/product/productWeight/${id}`).then((res) => {
      setFormField({ name: res?.data?.name });
      setEditId(res?.data?._id);
    });
  };

  return (
    <>
      <div className="flex items-center justify-between px-2 py-0 mt-3">
        <h2 className="text-[18px] font-[600]"> Add Product WEIGHT</h2>
      </div>

      {/* FORM Submit .......................  */}

      <div className="card my-4 pt-5 pb-5 shadow-md sm:rounded-lg bg-white w-[65%]">
        <form className="form py-3 p-6" onSubmit={handleSubmit}>
          <div className="col mb-4">
            <h3 className="text-[14px] font-[500] mb-1 text-black">
              PRODUCT WEIGHT
            </h3>
            <input
              type="text"
              className="w-full h-[40px] border border-[rgba(0,0,0,0.2)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
              name="name"
              value={formField.name}
              onChange={onChangeInput}
            />
          </div>

          <Button type="submit" className="btn-blue btn-lg w-full flex gap-2">
            {isLoading === true ? (
              <CircularProgress color="inherit" />
            ) : (
              <>
                <FaCloudUploadAlt className="text-[25px] text-white" /> Publish
                and View
              </>
            )}
          </Button>
        </form>
      </div>

      {data?.length !== 0 && (
        <div className="card my-4 pt-5 pb-5 shadow-md sm:rounded-lg bg-white w-[65%]">
          <div className="relative overflow-x-auto mt-5 pb-5">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 pr-0 py-3" width="10%">
                    <div className="w-[60px]">
                      <Checkbox {...label} size="small" />
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="px-0 py-3 whitespace-nowrap"
                    width="60%"
                  >
                    PRODUCT WEIGHT
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 whitespace-nowrap"
                    width="30%"
                  >
                    ACTION
                  </th>
                </tr>
              </thead>
              <tbody>
                {data?.map((item, index) => {
                  return (
                    <tr
                      className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                      key={index}
                    >
                      <td className="px-6 py-3">
                        <div className="w-[60px]">
                          <Checkbox {...label} size="small" />
                        </div>
                      </td>

                      <td className="font-[700] px-0 py-2">{item?.name}</td>

                      <td className="px-6 py-2">
                        <div className="flex items-center gap-1">
                          <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                            <MdOutlineEdit
                              className="text-[rgba(0,0,0,0.7)] text-[20px]"
                              onClick={() => editProductWeight(item?._id)}
                            />
                          </Button>

                          <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                            <LuTrash
                              className="text-[rgba(0,0,0,0.7)] text-[20px]"
                              onClick={() => deleteWeightData(item?._id)}
                            />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default AddWEIGHTS;
