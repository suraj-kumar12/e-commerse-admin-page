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
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import CircularProgress from "@mui/material/CircularProgress";
import Rating from "@mui/material/Rating";

import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import SearchBox from "../../Component/SearchBox";
import { MyContext } from "../../App";
import {
  deleteData,
  deleteMultipleData,
  fetchDataFromApi,
} from "../../utils/api";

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

const Products = () => {
  const [productCat, setProductCat] = useState("");
  const [productThirdLavelCat, setProductThirdLavelCat] = useState("");
  const [productSubCat, setProductSubCat] = useState("");
  const [categoryFilterVal, setCategoryFilterVal] = React.useState("");
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [productData, setProductData] = useState([]);
  const [SortedIds, setSortedIds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState()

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
    getProducts();
  }, [context?.setIsOpenFullScreenPanel]);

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
  //  ...........handleCheckbox .......
  const handleCheckboxChange = (e, id, index) => {
    const updateItems = productData.map((item) =>
      item._id === id ? { ...item, checked: !item.checked } : item
    );
    setProductData(updateItems);

    // update the sorted IDs state
    const selectedIds = updateItems
      .filter((item) => item.checked)
      .map((item) => item._id)
      .sort((a, b) => a - b);

    setSortedIds(selectedIds);
  };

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

  const handleChangeCatFilter = (event) => {
    setCategoryFilterVal(event.target.value);
  };

  // row ...
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // .........row ..........
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  // delete product .........
  const deleteProduct = (id) => {
    deleteData(`/api/product/${id}`).then((res) => {
      getProducts();
      context.openAlertBox("success", "product deleted successfully");
    });
  };

  // delete Multiple product ............
  const deleteMultipleProduct = () => {
    if (SortedIds.length === 0) {
      context.openAlertBox("error", "Please select items to delete");
      return;
    }

    deleteMultipleData(`/api/product/deleteMultiple`, { ids: SortedIds })
      .then((res) => {
        getProducts();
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
                                    readOnly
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
    </>
  );
};

export default Products;
