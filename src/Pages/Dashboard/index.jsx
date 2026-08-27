import React, { use, useContext, useEffect, useState } from "react";
import DashboardBoxes from "../../Component/DashboardBoxes";
import { Button } from "@mui/material";
import { FaPlus } from "react-icons/fa";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import Badge from "../../Component/Badge";
import Checkbox from "@mui/material/Checkbox";
import { Link } from "react-router-dom";
import Progress from "../../Component/ProgressBar";
import { MdOutlineEdit } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { LuTrash } from "react-icons/lu";
import CircularProgress from "@mui/material/CircularProgress";
import { LazyLoadImage } from "react-lazy-load-image-component";
import Rating from "@mui/material/Rating";
import Pagination from "@mui/material/Pagination";

// table material ui
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import SearchBox from "../../Component/SearchBox";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { MyContext } from "../../App";
import { deleteData, editData, fetchDataFromApi } from "../../utils/api";
import { yellow } from "@mui/material/colors";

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
    id: "rating",
    label: "RATING",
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
  const [SortedIds, setSortedIds] = useState([]);
  const [productCat, setProductCat] = useState("");
  const [isOpenOrderProduct, setIsOpenProduct] = useState(null);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [productSubCat, setProductSubCat] = useState("");
  const [productThirdLavelCat, setProductThirdLavelCat] = useState("");
  const [categoryFilterVal, setCategoryFilterVal] = React.useState("");
  const [productData, setProductData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [orderStatus, setOrderStatus] = useState("");
  const [pageOrder, setPageOrder] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [totalOrdersData, setTotalOrdersData] = useState([]);
  const [ordersData, setOrdersData] = useState([]);
  const [totalOrderPages, setTotalOrderPages] = useState(0);
  const [users, setUsers] = useState([10]);
  const [allReviews, setAllReviews] = useState([]);

  const [chartData, setChartData] = useState([])
  const [year, setYear] = useState(new Date().getFullYear())

  const context = useContext(MyContext);

  // ........productCat ..........
  const handleChangeProductCat = (event) => {
    setIsLoading(true);
    setProductCat(event.target.value);
    setProductSubCat("");
    setProductThirdLavelCat("");

    fetchDataFromApi(
      `/api/product/getAllProductsByCatId/${event.target.value}`
    ).then((res) => {
      if (res?.error === false) {
        setTimeout(() => {
          setIsLoading(false);
          setProductData(res?.products);
        }, 1500);
      }
    });
  };

  // ............productSubCat.............
  const handleChangeProductSubCat = (event) => {
    setIsLoading(true);
    setProductSubCat(event.target.value);
    setProductCat("");
    setProductThirdLavelCat("");
    fetchDataFromApi(
      `/api/product/getAllProductsBySubCatId/${event.target.value}`
    ).then((res) => {
      if (res?.error === false) {
        setTimeout(() => {
          setIsLoading(false);
          setProductData(res?.products);
        });
      }
    });
  };

  // .........third Product cat ..........
  const handleChangeProductThirdLavelCat = (event) => {
    setIsLoading(true);
    setProductThirdLavelCat(event.target.value);
    setProductCat("");
    setProductSubCat("");
    fetchDataFromApi(
      `/api/product/getAllProductsByThirdLavelCat/${event.target.value}`
    ).then((res) => {
      if (res?.error === false) {
        setTimeout(() => {
          setIsLoading(false);
          setProductData(res?.products);
        }, 1500);
      }
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    getProducts();
  }, [context?.setIsOpenFullScreenPanel]);
  // getProduct ...........
  const getProducts = async () => {
    setIsLoading(true);
    const res = await fetchDataFromApi("/api/product/getAllProducts");

    let productArr = [];
    if (res?.error === false) {
      for (let i = 0; i < res?.products?.length; i++) {
        productArr[i] = res?.products[i];
        productArr[i].checked = false;
      }
      setTimeout(() => {
        setProductData(productArr);
        setIsLoading(false);
      }, 1500);
    }
  };

  // for checked ...........

  const handleSelectAll = (e) => {
    const isChecked = e.target.checked;

    // update all items checked status
    const updateItems = productData.map((item) => ({
      ...item,
      checked: isChecked,
    }));
    setProductData(updateItems);

    // Update the sorted IDs state
    if (isChecked) {
      const ids = updateItems.map((item) => item._id).sort((a, b) => a - b);
      setSortedIds(ids);
    } else {
      setSortedIds([]);
    }
  };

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

  const deleteProduct = (id) => {
    deleteData(`/api/product/delete/${id}`).then((res) => {
      console.log(res);
      if (res?.error === false) {
        context.openAlertBox("success", res?.message);
        getProducts();
      }
    });
  };


  const handleChange = (event, id) => {
    setOrderStatus(event.target.value);

    const obj = {
      id: id,
      order_status: event.target.value,
    }

    editData(`/api/order/order-status/${id}`, obj).then((res) => {
      console.log("order-updateres", res);
      if (res?.data?.error === false) {
        context?.openAlertBox("success", res?.data?.message);
      } else {
        context?.openAlertBox("error", "res?.data?.message");
      }
    });
  };


  useEffect(() => {
    fetchDataFromApi(`/api/order/order-list?page=${pageOrder}&limit=5`).then((res) => {
      if (res?.error === false) {
        setOrdersData(res?.data);
        // setTotalOrderPages(res?.totalPages || 1);
      }
    });

    fetchDataFromApi(`/api/order/order-list`).then((res) => {
      if (res?.error === false) {
        setTotalOrdersData(res);

      }
    })
  }, [pageOrder])

  // Orders....... 
  useEffect(() => {
    fetchDataFromApi("/api/order/order-list").then((res) => {
      console.log("orders", res);
      setOrdersData(res?.data);
    });
  }, [orderStatus]);

  useEffect(() => {
    if (searchQuery.trim() !== "") {
      const filteredOrders = totalOrdersData?.data?.filter((order) => {
        return (
          order?._id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order?.userId?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order?.userId?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order?.createdAt?.includes(searchQuery)
        );
      });

      setOrdersData({ data: filteredOrders });
      setPageOrder(1);
    } else {
      fetchDataFromApi(`/api/order/order-list?page=${pageOrder}&limit=5`)
        .then((res) => {
          if (res?.error === false) {
            setOrdersData(res);
          }
        });
    }
  }, [searchQuery]);

  useEffect(() => {
    getTotalSalesByYear()

    fetchDataFromApi(`/api/user/getAllUsers`).then((res) => {
      console.log("usersres", res);
      if (res?.error === false) {
        setUsers(res?.users);

      }
    })

    fetchDataFromApi(`/api/user/getAllReviews`).then((res) => {
      if (res?.error === false) {
        setAllReviews(res?.reviews)
      }
    })
  }, [])

  const getTotalUsersByYear = () => {
    fetchDataFromApi(`/api/order/users`).then((res) => {
      const users = []
      res?.TotalUsers?.length !== 0 &&
        res?.TotalUsers?.map((item) => {
          users.push({
            name: item?.name,
            TotalUsers: parseInt(item?.TotalUsers),
          })
        })
      const uniqueArr = users.filter(
        (obj, index, self) =>
          index === self.findIndex((t) => t.name === obj.name)
      );
      setChartData(uniqueArr);
    })
  }

  const getTotalSalesByYear = () => {
    fetchDataFromApi("/api/order/sales").then((res) => {
          const sales = []
    res?.monthlySales?.length !== 0 &&
      res?.monthlySales?.map((item) => {
        sales.push({
          name: item?.name,
          TotalSales: parseInt(item?.TotalSales),
        })
      })
    
        const uniqueArr = sales.filter(
      (obj, index, self) =>
        index == self.findIndex((t) => t.name === obj.name)
    )
    setChartData(uniqueArr)
    })



  }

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

      {
        productData?.length !== 0 && users?.length !== 0 && allReviews?.length !== 0 && <DashboardBoxes orders={ordersData?.length} products={productData?.length} users={users?.length} reviews={allReviews?.length} category={context?.catData?.length} />
      }


      {/* Tailwind css table..........  */}

      <div className="flex items-center justify-between px-2 py-0 mt-3">
        <h2 className="text-[18px] font-[600]">
          Products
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
                model: "Add Product",
              })
            }
          >
            Add Product
          </Button>
        </div>
      </div>
      <div className="card my-4 py-5 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center w-full justify-between px-5 pr-5">
          {/* .....category .......  */}
          <div className="col w-[15%]">
            <h4 className="font-[600] text-[13px] mb-2">Category By</h4>
            {context?.catData?.length !== 0 && (
              <Select
                style={{ zoom: "80%" }}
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
                    // onClick={() => selectCatByName(cat?.name)}
                    >
                      {cat?.name}
                    </MenuItem>
                  );
                })}
              </Select>
            )}
          </div>

          {/* ...subcategory.........  */}
          <div className="col w-[15%]">
            <h4 className="font-[600] text-[13px] mb-2">Sub Category By</h4>
            {context?.catData?.length !== 0 && (
              <Select
                style={{ zoom: "80%" }}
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
                        // onClick={() => selectSubCatByName(subCat?.name)}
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

          {/* Third Category .........  */}
          <div className="col w-[15%]">
            <h4 className="font-[600] text-[13px] mb-2">
              Third Lavel Category By
            </h4>
            {context?.catData?.length !== 0 && (
              <Select
                style={{ zoom: "80%" }}
                labelId="demo-simple-select-label"
                id="propCatDrop"
                className="w-full"
                size="small"
                value={productThirdLavelCat}
                label="Sub Category"
                onChange={handleChangeProductThirdLavelCat}
              >
                {context?.catData?.map((cat, index) => {
                  return (
                    cat?.children?.length !== 0 &&
                    cat?.children?.map((subCat, index) => {
                      return (
                        subCat.children?.length !== 0 &&
                        subCat.children?.map((thirdLavelCat, index) => {
                          return (
                            <MenuItem
                              key={index}
                              value={thirdLavelCat?._id}
                            // onClick={() =>
                            //   selectSubCatByName(thirdLavelCat?.name)
                            // }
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
                    <Checkbox
                      {...label}
                      size="small"
                      onChange={handleSelectAll}
                      checked={
                        productData?.length > 0
                          ? productData.every((item) => item.checked)
                          : false
                      }
                    />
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
                {isLoading === false ? (
                  <>
                    {productData.length !== 0 &&
                      productData
                        ?.slice(
                          page * rowsPerPage,
                          page * rowsPerPage + rowsPerPage
                        )
                        ?.map((product, index) => {
                          return (
                            <TableRow key={index}>
                              <TableCell style={{ minWidth: columns.minWidth }}>
                                <Checkbox
                                  {...label}
                                  size="small"
                                  checked={
                                    product.checked === true ? true : false
                                  }
                                  onChange={(e) =>
                                    handleCheckboxChange(e, product._id, index)
                                  }
                                />
                              </TableCell>

                              <TableCell>
                                <div className="flex items-center gap-4 w-[350px]">
                                  <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                                    <Link
                                      to={`/product/${product?._id}`}
                                      data-discover="true"
                                    >
                                      <LazyLoadImage
                                        alt={"image"}
                                        effect="blur"
                                        className="w-full group-hover:scale-105 transition-all"
                                        wrapperProps={{
                                          style: { transitionDelay: "1s" },
                                        }}
                                        src={product.images[0]}
                                      />
                                    </Link>
                                  </div>
                                  <div className="info w-[75%] ">
                                    <h3 className="font-[600] text-[12px] leading-4 hover:text-primary-500">
                                      <Link
                                        to={`/product/${product._id}`}
                                        data-discover="true"
                                      >
                                        {product?.name}
                                      </Link>
                                    </h3>
                                    <span className="text-[12px]">
                                      {product?.brand}
                                    </span>
                                  </div>
                                </div>
                              </TableCell>

                              <TableCell style={{ minWidth: columns.minWidth }}>
                                {product?.catName}
                              </TableCell>

                              <TableCell style={{ minWidth: columns.minWidth }}>
                                {product?.subCat}
                              </TableCell>

                              <TableCell style={{ minWidth: columns.minWidth }}>
                                <div className="flex items-center gap-1 flex-col">
                                  <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                                    &#8377;{product?.oldPrice}
                                  </span>
                                  <span className="price text-pink-500 text-[14px]">
                                    &#8377;{product?.price}
                                  </span>
                                </div>
                              </TableCell>

                              <TableCell style={{ minWidth: columns.minWidth }}>
                                <p className="text-[14px] w-[150px] ">
                                  <Rating
                                    name="half-rating"
                                    defaultValue={product?.rating}
                                    precision={0.5}
                                    size="small"
                                  />
                                </p>
                              </TableCell>

                              <TableCell style={{ minWidth: columns.minWidth }}>
                                <p className="text-[14px] w-[150px] ">
                                  <span className="font-[600]">
                                    {" "}
                                    {product?.sale}{" "}
                                  </span>
                                  sale
                                </p>
                              </TableCell>

                              <TableCell style={{ minWidth: columns.minWidth }}>
                                <div className="flex items-center gap-1">
                                  <Button
                                    className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]"
                                    onClick={() =>
                                      context.setIsOpenFullScreenPanel({
                                        open: true,
                                        model: "Edit Product",
                                        id: product?._id,
                                      })
                                    }
                                  >
                                    <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                                  </Button>
                                  <Link to={`/product/${product?._id}`}>
                                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                                      <IoEyeOutline className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                                    </Button>
                                  </Link>

                                  <Button
                                    className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]"
                                    onClick={() => deleteProduct(product?._id)}
                                  >
                                    <LuTrash className="text-[rgba(0,0,0,0.7)] text-[20px]" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                  </>
                ) : (
                  <>
                    {/* <div className="flex items-center justify-center"> */}
                    <CircularProgress
                      color="inherit"
                      className="absolute left-[50%] top-[50%]"
                    />
                    {/* </div> */}
                  </>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25, 100]}
            component="div"
            count={productData?.length}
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
          <div className="w-[25%]">
            <SearchBox searchQuery={searchQuery} setSearchQuery={setSearchQuery} setPageOrder={setPageOrder} />
          </div>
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
              {
                ordersData?.data?.length !== 0 && ordersData?.data?.map((order, index) => {
                  return (
                    <>
                      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                        <td className="px-6 py-4 font-[500]">
                          <Button
                            className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-[#f1f1f1]"
                            onClick={() => isShowOrderProduct(index)}
                          >
                            {isOpenOrderProduct === index ? (
                              <FaAngleDown className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                            ) : (
                              <FaAngleUp className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                            )}
                          </Button>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{order?._id}</span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{order?.paymentId ? order?.paymentId : "Cash on delivery"}</span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{order?.userId?.name}</span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{order?.delivery_address?.mobile}</span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500 block w-[200px] ">
                            {order?.delivery_address?.address_line1}, {order?.delivery_address?.city},{order?.delivery_address?.landmark}, {order?.delivery_address?.state}, {order?.delivery_address?.country}, +{order?.delivery_address?.mobile}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{order?.delivery_address?.pincode}</span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{(order?.totalAmt)?.toLocaleString("en-US", { style: 'currency', currency: "INR" })}</span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{order?.userId?.email}</span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{order?.userId?._id}</span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">
                            <Select
                              labelId="demo-simple-select-helper-label"
                              id="demo-simple-select-helper"
                              value={order?.order_status !== null ? order?.order_status : orderStatus}
                              label="Status"
                              size="small"
                              className="w-full"
                              onChange={(e) => handleChange(e, order?._id)}
                            >

                              <MenuItem value="pending">Pending</MenuItem>
                              <MenuItem value="confirm">Confirm</MenuItem>
                              <MenuItem value="delivered">Delivered</MenuItem>
                            </Select>
                          </span>
                        </td>
                        <td className="px-6 py-4 font-[500]">
                          <span className="text-primary-500">{order?.delivery_address?.createdAt?.split("T")[0]}</span>
                        </td>
                      </tr>

                      {isOpenOrderProduct === index && (
                        <tr>
                          <td className="pl-23" colSpan={6}>
                            <div class="relative overflow-x-auto">
                              <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                  <tr>
                                    <th
                                      scope="col"
                                      class="px-6 py-3 whitespace-nowrap"
                                    >
                                      Product Id
                                    </th>
                                    <th
                                      scope="col"
                                      class="px-6 py-3 whitespace-nowrap"
                                    >
                                      Product Title
                                    </th>
                                    <th
                                      scope="col"
                                      class="px-6 py-3 whitespace-nowrap"
                                    >
                                      Image
                                    </th>
                                    <th
                                      scope="col"
                                      class="px-6 py-3 whitespace-nowrap"
                                    >
                                      Quantity
                                    </th>
                                    <th
                                      scope="col"
                                      class="px-6 py-3 whitespace-nowrap"
                                    >
                                      Price
                                    </th>
                                    <th
                                      scope="col"
                                      class="px-6 py-3 whitespace-nowrap"
                                    >
                                      Subtotal
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {
                                    order?.products?.map((product, index) => {
                                      return (
                                        <>
                                          <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200" key={index}>
                                            <td className="px-6 py-4 font-[500]">
                                              {product?._id}
                                            </td>
                                            <td className="px-6 py-4 font-[500]">
                                              <span className="text-primary-500">
                                                {product?.productTitle}
                                              </span>
                                            </td>
                                            <td className="px-6 py-4 font-[500]">
                                              <img
                                                src={product?.image}
                                                alt=""
                                                className="!w-[80px] !h-[80px] object-cover rounded-md"
                                              />
                                            </td>
                                            <td className="px-6 py-4 font-[500]">
                                              <span className="text-primary-500 font-500">
                                                {product?.quantity}
                                              </span>
                                            </td>
                                            <td className="px-6 py-4 font-[500]">
                                              <span className="text-primary-500">
                                                {(product?.price)?.toLocaleString("en-US", { style: 'currency', currency: "INR" })}
                                              </span>
                                            </td>
                                            <td className="px-6 py-4 font-[500]">
                                              <span className="text-primary-500 block w-[200px] ">
                                                {(product?.price * product?.quantity)?.toLocaleString("en-US", { style: 'currency', currency: "INR" })}
                                              </span>
                                            </td>
                                          </tr></>
                                      )
                                    })
                                  }

                                  <tr>
                                    <td
                                      className="bg-[#f1f1f1]"
                                      colSpan={12}
                                    ></td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  )
                }
                )
              }



            </tbody>
          </table>
        </div>

        {/* <div className="flex items-center justify-center mt-10 pb-5">
                  <Pagination
                    showFirstButton
                    showLastButton
                    count={totalOrderPages}
                    page={pageOrder}
                    onChange={(e, value) => setPageOrder(value)}
                  />
                </div> */}
      </div>

      <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 py-5 pb-0">
          <h2 className="text-[18px] font-[600]">
            Total Users and Total Sales
          </h2>
        </div>

        <div className="flex items-center gap-5 px-5 py-5 pt-0">
          <span className="flex items-center gap-1 text-[15px] cursor-pointer" onClick={getTotalUsersByYear}>
            <span className="block w-[8px] h-[8px] rounded-full bg-primary-500"></span>
            
            Total Users
          </span>

          <span className="flex items-center gap-1 text-[15px] cursor-pointer" onClick={getTotalSalesByYear}>
            <span className="block w-[8px] h-[8px] rounded-full bg-green-600"></span>
            Total Sales
          </span>
        </div>

        {
          chartData?.length !== 0 &&
          <BarChart
            width={context?.windowWidth}
            height={500}
            data={chartData}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >

            <XAxis
              dataKey="name"
              scale="point"
              padding={{ left: 10, right: 10 }}
              tick={{ fontSize: 12 }}
              label={{ positon: "insideBottom", fontSize: 14 }}
              style={{ fill: context?.theme === "dark" ? "white" : "#000" }}
            />
            <YAxis
              tick={{ fontSize: 12 }}
            label={{positon: "insideBottom", fontSize: 14}}
            style={{ fill: context?.theme === "dark" ? "white" : "#000" }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: "#071739",
                color: "white",
              }}

              labelStyle={{color: yellow}}
              itemStyle={{color: "cyan"}}
              cursor={{fill: "white"}}
            />
            <Legend />
            <CartesianGrid
            strokeDasharrays= "3 3"
            horizontal={false}
            vertical={false}
            />

            <Bar dataKey="TotalSales" stackId="a" fill="#16a34a"/>
            <Bar dataKey="TotalUsers" stackId="b" fill="#ff0000"/>
          </BarChart>
        }
      </div>
    </>
  );
};

export default Dashboard;
