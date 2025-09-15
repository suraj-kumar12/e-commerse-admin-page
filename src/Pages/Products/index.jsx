import React, { useContext } from "react";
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

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const columns = [
  { id: "product", label: "PRODUCT", minWidth: 80 },
  { id: "category", label: "CATEGORY", minWidth: 100 },
  {
    id: "subcategory",
    label: "SUB CATEGORY",
    minWidth: 150,
  },
  {
    id: "price",
    label: "PRICE",
    minWidth: 130,
  },

  {
    id: "sales",
    label: "SALES",
    minWidth: 100,
  },

  {
    id: "action",
    label: "ACTION",
    minWidth: 120,
  },
];

const Products = () => {
  const [categoryFilterVal, setCategoryFilterVal] = React.useState("");
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const context = useContext(MyContext);

  const handleChangeCatFilter = (event) => {
    setCategoryFilterVal(event.target.value);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  return (
    <>
      <div className="flex items-center justify-between px-2 py-0 mt-3">
        <h2 className="text-[18px] font-[600]">
          Products
          <span className="text-[14px] font-[400]">(Material Ui Table)</span>
        </h2>

        <div className="col w-[25%] ml-auto flex items-center justify-end gap-3">
          <Button className="btn !text-white btn-sm !bg-green-600">
            Export
          </Button>
          <Button
            className="btn !text-white btn-sm btn-blue"
            onClick={() =>
              context.setIsOpenFullScreenPanel({
                open: true,
                model: "Add Product",
              })
            }
          >
            Add Product
          </Button>
        </div>
      </div>
      <div className="card my-4 py-5 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 pr-5">
          <div className="col w-[20%]">
            <h4 className="font-[600] text-[13px] mb-2">Category By</h4>
            <Select
              className="w-full"
              size="small"
              labelId="demo-simple-select-standard-label"
              id="demo-simple-select-standard"
              value={categoryFilterVal}
              onChange={handleChangeCatFilter}
              label="Category"
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              <MenuItem value={10}>Man</MenuItem>
              <MenuItem value={20}>Women</MenuItem>
              <MenuItem value={30}>Kids</MenuItem>
            </Select>
          </div>

          <div className="col w-[20%]">
            <SearchBox />
          </div>
        </div>
        <br />
        <div class="relative overflow-x-auto mt-5">
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead className="bg-[#ccc">
                <TableRow>
                  <TableCell>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  {columns.map((column) => (
                    <TableCell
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
                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[350px]">
                      <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          />
                        </Link>
                      </div>
                      <div className="info w-[75%] ">
                        <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                          <Link to="/product/44567" data-discover="true">
                            Floral Embroidered Saree...
                          </Link>
                        </h3>
                        <span className="text-[12px]">kasee</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Fashion
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Women
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1 flex-col">
                      <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                        ₹2,999.00
                      </span>
                      <span className="price text-pink-500 text-[14px]">
                        ₹3,250.00
                      </span>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <p className="text-[14px] w-[150px] ">
                      <span className="font-[600]"> 2</span> sale
                    </p>
                    <Progress value={40} type="success" />
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1">
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[350px]">
                      <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            className="w-full group-hover:scale-105 transition-all"
                            src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          />
                        </Link>
                      </div>
                      <div className="info w-[75%] ">
                        <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                          <Link to="/product/44567" data-discover="true">
                            Floral Embroidered Saree...
                          </Link>
                        </h3>
                        <span className="text-[12px]">kasee</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Fashion
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Women
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1 flex-col">
                      <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                        ₹2,999.00
                      </span>
                      <span className="price text-pink-500 text-[14px]">
                        ₹3,250.00
                      </span>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <p className="text-[14px] w-[150px] ">
                      <span className="font-[600]"> 2</span> sale
                    </p>
                    <Progress value={40} type="success" />
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1">
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[350px]">
                      <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            className="w-full group-hover:scale-105 transition-all"
                            src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          />
                        </Link>
                      </div>
                      <div className="info w-[75%] ">
                        <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                          <Link to="/product/44567" data-discover="true">
                            Floral Embroidered Saree...
                          </Link>
                        </h3>
                        <span className="text-[12px]">kasee</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Fashion
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Women
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1 flex-col">
                      <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                        ₹2,999.00
                      </span>
                      <span className="price text-pink-500 text-[14px]">
                        ₹3,250.00
                      </span>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <p className="text-[14px] w-[150px] ">
                      <span className="font-[600]"> 2</span> sale
                    </p>
                    <Progress value={40} type="success" />
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1">
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[350px]">
                      <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            className="w-full group-hover:scale-105 transition-all"
                            src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          />
                        </Link>
                      </div>
                      <div className="info w-[75%] ">
                        <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                          <Link to="/product/44567" data-discover="true">
                            Floral Embroidered Saree...
                          </Link>
                        </h3>
                        <span className="text-[12px]">kasee</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Fashion
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Women
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1 flex-col">
                      <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                        ₹2,999.00
                      </span>
                      <span className="price text-pink-500 text-[14px]">
                        ₹3,250.00
                      </span>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <p className="text-[14px] w-[150px] ">
                      <span className="font-[600]"> 2</span> sale
                    </p>
                    <Progress value={40} type="success" />
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1">
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[350px]">
                      <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            className="w-full group-hover:scale-105 transition-all"
                            src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          />
                        </Link>
                      </div>
                      <div className="info w-[75%] ">
                        <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                          <Link to="/product/44567" data-discover="true">
                            Floral Embroidered Saree...
                          </Link>
                        </h3>
                        <span className="text-[12px]">kasee</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Fashion
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Women
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1 flex-col">
                      <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                        ₹2,999.00
                      </span>
                      <span className="price text-pink-500 text-[14px]">
                        ₹3,250.00
                      </span>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <p className="text-[14px] w-[150px] ">
                      <span className="font-[600]"> 2</span> sale
                    </p>
                    <Progress value={40} type="success" />
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1">
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[350px]">
                      <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            className="w-full group-hover:scale-105 transition-all"
                            src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          />
                        </Link>
                      </div>
                      <div className="info w-[75%] ">
                        <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                          <Link to="/product/44567" data-discover="true">
                            Floral Embroidered Saree...
                          </Link>
                        </h3>
                        <span className="text-[12px]">kasee</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Fashion
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Women
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1 flex-col">
                      <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                        ₹2,999.00
                      </span>
                      <span className="price text-pink-500 text-[14px]">
                        ₹3,250.00
                      </span>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <p className="text-[14px] w-[150px] ">
                      <span className="font-[600]"> 2</span> sale
                    </p>
                    <Progress value={40} type="success" />
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1">
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[350px]">
                      <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            className="w-full group-hover:scale-105 transition-all"
                            src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          />
                        </Link>
                      </div>
                      <div className="info w-[75%] ">
                        <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                          <Link to="/product/44567" data-discover="true">
                            Floral Embroidered Saree...
                          </Link>
                        </h3>
                        <span className="text-[12px]">kasee</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Fashion
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    Women
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1 flex-col">
                      <span class="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                        ₹2,999.00
                      </span>
                      <span className="price text-pink-500 text-[14px]">
                        ₹3,250.00
                      </span>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <p className="text-[14px] w-[150px] ">
                      <span className="font-[600]"> 2</span> sale
                    </p>
                    <Progress value={40} type="success" />
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <div className="flex items-center gap-1">
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>

                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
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

export default Products;
