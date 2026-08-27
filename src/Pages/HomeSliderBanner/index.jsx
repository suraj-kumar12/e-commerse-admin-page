import React, { useContext, useEffect, useState } from "react";
import { Button } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import { Link } from "react-router-dom";
import Progress from "../../Component/ProgressBar";
import { IoMdAdd } from "react-icons/io";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Pagination from "@mui/material/Pagination";
import { MdOutlineEdit } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { LuTrash } from "react-icons/lu";

import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import SearchBox from "../../Component/SearchBox";
import { MyContext } from "../../App";
import {
  deleteData,
  deleteImages,
  deleteMultipleData,
  fetchDataFromApi,
} from "../../utils/api";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const columns = [
  { id: "image", label: "IMAGE", minWidth: 250 },
  { id: "action", label: "Action", minWidth: 100 },
];

const HomeSliderBanner = () => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [slidesData, setSlidesData] = useState([]);
  const [SortedIds, setSortedIds] = useState([]);

  const context = useContext(MyContext);

  // const getSlidesData = () => {};

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  // for checked and select all................
  const handleSelectAll = (e) => {
    const isChecked = e.target.checked;

    // update all items checked status
    const updateItems = slidesData.map((item) => ({
      ...item,
      checked: isChecked,
    }));
    setSlidesData(updateItems);

    // Update the sorted IDs state
    if (isChecked) {
      const ids = updateItems.map((item) => item._id).sort((a, b) => a - b);
      setSortedIds(ids);
    } else {
      setSortedIds([]);
    }
  };

  // ............handlecheckbox>>>>>>>>>>>>>>>>>>>>>>
  const handleCheckboxChange = (e, id, index) => {
    const updateItems = slidesData.map((item) =>
      item._id === id ? { ...item, checked: !item.checked } : item
    );
    setSlidesData(updateItems);

    // update the sorted IDs state
    const selectedIds = updateItems
      .filter((item) => item.checked)
      .map((item) => item._id)
      .sort((a, b) => a - b);

    setSortedIds(selectedIds);
  };

  // geting slides data >>>>>>>>>>>>
  useEffect(() => {
    getData();
  }, [context?.isOpenFullScreenPanel]);

  const getData = () => {
    fetchDataFromApi(`/api/homeSlides`).then((res) => {
      let slidesArr = [];

      for (let i = 0; i < res?.data.length; i++) {
        slidesArr[i] = res?.data[i];
        slidesArr[i].checked = false;
      }

      setTimeout(() => {
        setSlidesData(slidesArr);
      }, 1000);
    });
  };

  // deleting slides data >>>>>>>>>>>>>>>>>>>>
  const deleteSlide = (id) => {
    deleteData(`/api/homeSlides/delete/${id}`).then((res) => {
      context.openAlertBox("success", "slide deleted successfully");
      getData();
    });
  };

  // delete Multiple product ............
  const deleteMultipleProduct = () => {
    if (SortedIds.length === 0) {
      context.openAlertBox("error", "Please select items to delete");
      return;
    }

    deleteMultipleData(`/api/homeSlides/delete-multiple`, { ids: SortedIds })
      .then((res) => {
        getData();
        context.openAlertBox("success", "Products deleted successfully");
      })
      .catch((err) => {
        console.error(err);
        context.openAlertBox("error", "Error deleting items");
      });
  };

  return (
    <>
      <div className="flex items-center justify-between px-2 py-0 mt-3">
        <h2 className="text-[18px] font-[600]">
          HomeSliderBanner
          <span className="text-[14px] font-[400]">(Material Ui Table)</span>
        </h2>

        <div className="col w-[25%] ml-auto flex items-center justify-end gap-3">
          {SortedIds?.length !== 0 && (
            <Button
              variant="contained"
              className="btn-sm"
              size="small"
              color="error"
              onClick={deleteMultipleProduct}
            >
              Delete
            </Button>
          )}
          <Button className="btn !text-white btn-sm !bg-green-600">
            Export
          </Button>
          <Button
            className="btn !text-white btn-sm btn-blue"
            onClick={() =>
              context.setIsOpenFullScreenPanel({
                open: true,
                model: "Add Home Slide",
              })
            }
          >
            Add Home Slide
          </Button>
        </div>
      </div>
      <div className="card my-4 py-5 shadow-md sm:rounded-lg bg-white">
        <div class="relative overflow-x-auto mt-5">
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead className="bg-[#ccc]">
                <TableRow>
                  <TableCell width={60}>
                    <Checkbox
                      {...label}
                      size="small"
                      onChange={handleSelectAll}
                      checked={
                        slidesData?.length > 0
                          ? slidesData.every((item) => item.checked)
                          : false
                      }
                    />
                  </TableCell>

                  {columns.map((column) => (
                    <TableCell
                      width={column.minWidth}
                      key={column.id}
                      align={column.align}
                      style={{ minWidth: column.minWidth }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {slidesData?.length !== 0 &&
                  slidesData?.map((slides, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell>
                          <Checkbox
                            {...label}
                            size="small"
                            checked={slides.checked === true ? true : false}
                            onChange={(e) =>
                              handleCheckboxChange(e, slides._id, index)
                            }
                          />
                        </TableCell>

                        <TableCell width={300}>
                          <div className="flex items-center gap-4 w-[300px]">
                            <div className="img w-full h-[65px] object-cover rounded-md overflow-hidden group">
                              <Link to="/product/44567" data-discover="true">
                                <img src={slides.images[0]} alt="" />
                              </Link>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell width={100}>
                          <div className="flex items-center gap-3">
                            <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                              <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                            </Button>

                            <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                              <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                            </Button>

                            <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                              <LuTrash
                                className="text-[rgba(0,0,0,0.7)] text-[20px]"
                                onClick={() => deleteSlide(slides?._id)}
                              />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25, 100]}
            component="div"
            count={10}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </div>
      </div>
    </>
  );
};

export default HomeSliderBanner;
