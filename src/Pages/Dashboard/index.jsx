import React, { useContext, useState } from "react";
import DashboardBoxes from "../../Component/DashboardBoxes";
import { Button } from "@mui/material";
import { FaPlus } from "react-icons/fa";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
// import { Button } from "@mui/material";
import Badge from "../../Component/Badge";
import Checkbox from "@mui/material/Checkbox";
import { Link } from "react-router-dom";
import Progress from "../../Component/ProgressBar";
import { MdOutlineEdit } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { LuTrash } from "react-icons/lu";
// import Tooltip from "@mui/material/Tooltip";
import Pagination from "@mui/material/Pagination";

import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";

// table material ui
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { MyContext } from "../../App";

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

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const Dashboard = () => {
  const [isOpenOrderProduct, setIsOpenProduct] = useState(null);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const [categoryFilterVal, setCategoryFilterVal] = React.useState("");
  const [chart1Data, setChart1Data] = useState([
    {
      name: "JAN",
      TotalSales: 4000,
      TotalUsers: 2400,
      amt: 2400,
    },
    {
      name: "FEB",
      TotalSales: 3000,
      TotalUsers: 1398,
      amt: 2210,
    },
    {
      name: "MAR",
      TotalSales: 2000,
      TotalUsers: 9800,
      amt: 2290,
    },
    {
      name: "APR",
      TotalSales: 2780,
      TotalUsers: 3908,
      amt: 2000,
    },
    {
      name: "MAY",
      TotalSales: 1890,
      TotalUsers: 4800,
      amt: 2181,
    },
    {
      name: "JUN",
      TotalSales: 2390,
      TotalUsers: 3800,
      amt: 2500,
    },
    {
      name: "JULY",
      TotalSales: 3490,
      TotalUsers: 4300,
      amt: 2100,
    },

    {
      name: "AUG",
      TotalSales: 3490,
      TotalUsers: 4350,
      amt: 2100,
    },

    {
      name: "SEP",
      TotalSales: 3590,
      TotalUsers: 4300,
      amt: 2100,
    },

    {
      name: "OCT",
      TotalSales: 3490,
      TotalUsers: 9800,
      amt: 2100,
    },

    {
      name: "NOV",
      TotalSales: 3490,
      TotalUsers: 8900,
      amt: 2100,
    },

    {
      name: "DEC",
      TotalSales: 3490,
      TotalUsers: 4300,
      amt: 8700,
    },
  ]);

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

  const isShowOrderProduct = (index) => {
    if (isOpenOrderProduct === index) {
      setIsOpenProduct(null);
    } else {
      setIsOpenProduct(index);
    }
  };

  const context = useContext(MyContext);

  return (
    <>
      <div className="w-full flex items-center gap-8 mb-5 py-2 bg-white px-5 border border-[rgba(0,0,0,0.1)] justify-between rounded-md">
        <div className="info">
          <h1 className="text-[35px] font-bold leading-10 mb-3">
            Good Morning,
            <br /> Suraj Roman
          </h1>
          <p>
            Here’s What happening on your store today. See the statistics at
            once.
          </p>
          <br />

          <Button
            className="btn-blue !capitalize"
            onClick={() =>
              context.setIsOpenFullScreenPanel({
                open: true,
                model: "Add Product",
              })
            }
          >
            <FaPlus />
            Add Product
          </Button>
        </div>

        <img
          src="https://ecommerce-admin-view.netlify.app/shop-illustration.webp"
          alt=""
          className="w-[250px]"
        />
      </div>
      <DashboardBoxes />

      {/* Tailwind css table..........  */}

      <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 py-5">
          <h2 className="text-[18px] font-[600]">
            Products
            <span className="text-[14px] font-[400]">(Tailwind CSS Table)</span>
          </h2>
        </div>

        <div className="flex items-center justify-between pl-5 pr-5">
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

          <div className="col w-[25%] ml-auto flex items-center gap-3">
            <Button className="btn !text-white btn-sm !bg-green-600">
              Export
            </Button>
            <Button
              className="btn !text-white btn-sm !bg-green-600"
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

        <div className="relative overflow-x-auto mt-5">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3 w-[10%]">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  PRODUCT
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  CATEGORY
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  SUB CATEGORY
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  PRICE
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  SALES
                </th>

                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  ACTION
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-3">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-6 py-3">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/44567">
                        <img
                          src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          alt="product image"
                          className="w-full group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>

                    <div className="info w-[75%] ">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                        <Link to="/product/44567">
                          Floral Embroidered Saree...
                        </Link>
                      </h3>
                      <span className="text-[12px]">kasee</span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-2">Fashion</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex items-center gap-1 flex-col">
                    <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                      ₹2,999.00
                    </span>
                    <span className="price text-pink-500 text-[14px]">
                      ₹3,250.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <p className="text-[14px] w-[150px] ">
                    <span className="font-[600]"> 2</span> sale
                  </p>
                  <Progress value={40} type="warning" />
                </td>
                <td className="px-6 py-2">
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
                </td>
              </tr>

              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-3">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-6 py-3">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/44567">
                        <img
                          src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          alt="product image"
                          className="w-full group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>

                    <div className="info w-[75%] ">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                        <Link to="/product/44567">
                          Floral Embroidered Saree...
                        </Link>
                      </h3>
                      <span className="text-[12px]">kasee</span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-2">Fashion</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex items-center gap-1 flex-col">
                    <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                      ₹2,999.00
                    </span>
                    <span className="price text-pink-500 text-[14px]">
                      ₹3,250.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <p className="text-[14px] w-[150px] ">
                    <span className="font-[600]"> 2</span> sale
                  </p>
                  <Progress value={40} type="warning" />
                </td>
                <td className="px-6 py-2">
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
                </td>
              </tr>

              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-3">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-6 py-3">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/44567">
                        <img
                          src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          alt="product image"
                          className="w-full group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>

                    <div className="info w-[75%] ">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                        <Link to="/product/44567">
                          Floral Embroidered Saree...
                        </Link>
                      </h3>
                      <span className="text-[12px]">kasee</span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-2">Fashion</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex items-center gap-1 flex-col">
                    <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                      ₹2,999.00
                    </span>
                    <span className="price text-pink-500 text-[14px]">
                      ₹3,250.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <p className="text-[14px] w-[150px] ">
                    <span className="font-[600]"> 2</span> sale
                  </p>
                  <Progress value={40} type="warning" />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    {/* <Tooltip title="Edit Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="View Product Details" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="Remove Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                  </div>
                </td>
              </tr>

              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-3">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-6 py-3">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/44567">
                        <img
                          src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          alt="product image"
                          className="w-full group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>

                    <div className="info w-[75%] ">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                        <Link to="/product/44567">
                          Floral Embroidered Saree...
                        </Link>
                      </h3>
                      <span className="text-[12px]">kasee</span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-2">Fashion</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex items-center gap-1 flex-col">
                    <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                      ₹2,999.00
                    </span>
                    <span className="price text-pink-500 text-[14px]">
                      ₹3,250.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <p className="text-[14px] w-[150px] ">
                    <span className="font-[600]"> 2</span> sale
                  </p>
                  <Progress value={40} type="warning" />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    {/* <Tooltip title="Edit Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="View Product Details" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="Remove Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                  </div>
                </td>
              </tr>

              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-3">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-6 py-3">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/44567">
                        <img
                          src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          alt="product image"
                          className="w-full group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>

                    <div className="info w-[75%] ">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                        <Link to="/product/44567">
                          Floral Embroidered Saree...
                        </Link>
                      </h3>
                      <span className="text-[12px]">kasee</span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-2">Fashion</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex items-center gap-1 flex-col">
                    <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                      ₹2,999.00
                    </span>
                    <span className="price text-pink-500 text-[14px]">
                      ₹3,250.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <p className="text-[14px] w-[150px] ">
                    <span className="font-[600]"> 2</span> sale
                  </p>
                  <Progress value={40} type="warning" />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    {/* <Tooltip title="Edit Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="View Product Details" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="Remove Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                  </div>
                </td>
              </tr>

              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-3">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-6 py-3">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/44567">
                        <img
                          src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          alt="product image"
                          className="w-full group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>

                    <div className="info w-[75%] ">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                        <Link to="/product/44567">
                          Floral Embroidered Saree...
                        </Link>
                      </h3>
                      <span className="text-[12px]">kasee</span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-2">Fashion</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex items-center gap-1 flex-col">
                    <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                      ₹2,999.00
                    </span>
                    <span className="price text-pink-500 text-[14px]">
                      ₹3,250.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <p className="text-[14px] w-[150px] ">
                    <span className="font-[600]"> 2</span> sale
                  </p>
                  <Progress value={40} type="warning" />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    {/* <Tooltip title="Edit Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="View Product Details" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="Remove Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                  </div>
                </td>
              </tr>

              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-3">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-6 py-3">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/44567">
                        <img
                          src="https://serviceapi.spicezgold.com/download/1742452035507_rtrt1.jpg"
                          alt="product image"
                          className="w-full group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>

                    <div className="info w-[75%] ">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                        <Link to="/product/44567">
                          Floral Embroidered Saree...
                        </Link>
                      </h3>
                      <span className="text-[12px]">kasee</span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-2">Fashion</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex items-center gap-1 flex-col">
                    <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                      ₹2,999.00
                    </span>
                    <span className="price text-pink-500 text-[14px]">
                      ₹3,250.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <p className="text-[14px] w-[150px] ">
                    <span className="font-[600]"> 2</span> sale
                  </p>
                  <Progress value={40} type="warning" />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    {/* <Tooltip title="Edit Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="View Product Details" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                    {/* <Tooltip title="Remove Product" placement="top-start"> */}
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                      <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                    </Button>
                    {/* </Tooltip> */}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-end py-6 px-4">
          <Pagination count={10} color="secondary" />
        </div>
      </div>

      {/* ........Material ui.........  */}

      <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 py-5">
          <h2 className="text-[18px] font-[600]">
            Products
            <span className="text-[14px] font-[400]">(Material Ui Table)</span>
          </h2>
        </div>
        <div className="flex items-center justify-between pl-5 pr-5">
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

          <div className="col w-[25%] ml-auto flex items-center gap-3">
            <Button className="btn !text-white btn-sm !bg-green-600">
              Export
            </Button>
            <Button
              className="btn !text-white btn-sm !bg-green-600"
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
                      {/* <Tooltip title="Edit Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip
                        title="View Product Details"
                        placement="top-start"
                      > */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip title="Remove Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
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
                      {/* <Tooltip title="Edit Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip */}
                      {/* title="View Product Details"
                        placement="top-start"
                      > */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip title="Remove Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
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
                      {/* <Tooltip title="Edit Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip
                        title="View Product Details"
                        placement="top-start"
                      > */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip title="Remove Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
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
                      {/* <Tooltip title="Edit Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip */}
                      {/* title="View Product Details"
                        placement="top-start"
                      > */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip title="Remove Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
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
                      {/* <Tooltip title="Edit Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip */}
                      {/* title="View Product Details"
                        placement="top-start"
                      > */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip title="Remove Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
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
                      {/* <Tooltip title="Edit Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip */}
                      {/* title="View Product Details"
                        placement="top-start"
                      > */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip title="Remove Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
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
                      {/* <Tooltip title="Edit Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip */}
                      {/* title="View Product Details"
                        placement="top-start"
                      > */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
                      {/* <Tooltip title="Remove Product" placement="top-start"> */}
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                      </Button>
                      {/* </Tooltip> */}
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

      <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 py-5">
          <h2 className="text-[18px] font-[600]">Recent Orders</h2>
        </div>

        <div class="relative overflow-x-auto mt-5">
          <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" class="px-6 py-3">
                  &nbsp;
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Order Id
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Paymant Id
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Name
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Phone Number
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Address
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Pincode
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Total Amount
                </th>

                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Email
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  User Id
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Order Status
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-4 font-[500]">
                  <Button
                    className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-[#f1f1f1]"
                    onClick={() => isShowOrderProduct(0)}
                  >
                    {isOpenOrderProduct === 0 ? (
                      <FaAngleDown className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                    ) : (
                      <FaAngleUp className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                    )}
                  </Button>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">23435565677775</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500 block w-[200px] ">
                    abcd asd sadkjfkaj sasdfa dkjfakkj
                  </span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">
                    <Badge status="pending" />
                  </span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
              </tr>

              {isOpenOrderProduct === 0 && (
                <tr>
                  <td className="pl-23" colSpan={6}>
                    <div className="relative overflow-x-auto">
                      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                          <tr>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Product Id
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Product Title
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Image
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Quantity
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Price
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Subtotal
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <td className="px-6 py-4 font-[500]">
                              213234465578fsfh
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <span className="text-primary-500">
                                New Modal Saree
                              </span>
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <img
                                src="https://serviceapi.spicezgold.com/download/1742462552741_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-3-202308161432.webp"
                                alt=""
                                className="!w-[80px] !h-[80px] object-cover rounded-md"
                              />
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <span className="text-primary-500 font-500">
                                2
                              </span>
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <span className="text-primary-500">2000</span>
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <span className="text-primary-500 block w-[200px] ">
                                4000
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="bg-[#f1f1f1]" colSpan={12}></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
              )}

              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td className="px-6 py-4 font-[500]">
                  <Button
                    className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-[#f1f1f1]"
                    onClick={() => isShowOrderProduct(1)}
                  >
                    {isOpenOrderProduct === 1 ? (
                      <FaAngleDown className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                    ) : (
                      <FaAngleUp className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                    )}
                  </Button>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600">23435565677775</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600 block w-[200px] ">
                    abcd asd sadkjfkaj sasdfa dkjfakkj
                  </span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-gray-600">abcd</span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">
                    <Badge status="pending" />
                  </span>
                </td>
                <td className="px-6 py-4 font-[500]">
                  <span className="text-primary-500">abcd</span>
                </td>
              </tr>

              {isOpenOrderProduct === 1 && (
                <tr>
                  <td className="pl-23" colSpan={6}>
                    <div class="relative overflow-x-auto">
                      <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                          <tr>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Product Id
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Product Title
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Image
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Quantity
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Price
                            </th>
                            <th
                              scope="col"
                              className="px-6 py-3 whitespace-nowrap"
                            >
                              Subtotal
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <td className="px-6 py-4 font-[500]">
                              213234465578fsfh
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <span className="text-primary-500">
                                New Modal Saree
                              </span>
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <img
                                src="https://serviceapi.spicezgold.com/download/1742462552741_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-3-202308161432.webp"
                                alt=""
                                className="!w-[80px] !h-[80px] object-cover rounded-md"
                              />
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <span className="text-primary-500 font-500">
                                2
                              </span>
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <span className="text-primary-500">2000</span>
                            </td>
                            <td className="px-6 py-4 font-[500]">
                              <span className="text-primary-500 block w-[200px] ">
                                4000
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="bg-[#f1f1f1]" colSpan={12}></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 py-5 pb-0">
          <h2 className="text-[18px] font-[600]">
            Total Users and Total Sales
          </h2>
        </div>

        <div className="flex items-center gap-5 px-5 py-5 pt-0">
          <span className="flex items-center gap-1 text-[15px]">
            <span className="block w-[8px] h-[8px] rounded-full bg-green-600"></span>
            Total Users
          </span>

          <span className="flex items-center gap-1 text-[15px]">
            <span className="block w-[8px] h-[8px] rounded-full bg-primary-500"></span>
            Total Sales
          </span>
        </div>
        <LineChart
          width={1000}
          height={500}
          data={chart1Data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="none" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="TotalSales"
            stroke="#8884d8"
            activeDot={{ r: 8 }}
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="TotalUsers"
            stroke="#82ca9d"
            strokeWidth={2}
          />
        </LineChart>
      </div>
    </>
  );
};

export default Dashboard;
