import { Button, Pagination } from "@mui/material";
import React, { useContext, useState } from "react";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import Badge from "../../Component/Badge";
import SearchBox from "../../Component/SearchBox";
import { useEffect } from "react";
import { fetchDataFromApi } from "../../../../client/src/utils/api";
import { MyContext } from "../../App";
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { editData } from "../../utils/api";
const Orders = () => {
  const [isOpenOrderProduct, setIsOpenProduct] = useState(null);
  const [orderStatus, setOrderStatus] = useState("");
    const [pageOrder, setPageOrder] = useState(1);
    const [searchQuery, setSearchQuery] = useState("");
    const [totalOrdersData, setTotalOrdersData] = useState([]);
    const [ordersData, setOrdersData] = useState([]);
    const [totalOrderPages, setTotalOrderPages] = useState(1);
    
  const context = useContext(MyContext);

  const isShowOrderProduct = (index) => {
    if (isOpenOrderProduct === index) {
      setIsOpenProduct(null);
    } else {
      setIsOpenProduct(index);
    }
  };

       // searching ...... 
      useEffect(() => {
        if (searchQuery.trim() !== "") {
          const filteredOrders = totalOrdersData?.data?.filter((order) =>
            order?._id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order?.userId?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order?.userId?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order?.createdAt?.includes(searchQuery)
          );
      
          setOrdersData(filteredOrders);
        } else {
          setOrdersData(totalOrdersData?.data || []);
        }
      }, [searchQuery, totalOrdersData]);

     useEffect(() => {
        fetchDataFromApi("/api/order/order-list").then((res) => {
          console.log("orders", res);
          setOrdersData(res?.data);
        });
      }, [orderStatus]);

  
     const handleChange = (event,id) => {
      setOrderStatus(event.target.value);
  
      const obj = {
        id:id,
        order_status: event.target.value,
      }

      editData(`/api/order/order-status/${id}`, obj).then((res) => {
        console.log("order-updateres", res);
        if(res?.data?.error===false){
              context?.openAlertBox("success", res?.data?.message);
        }else{
      context?.openAlertBox("error", "res?.data?.message");
    }
      });
    };

 

     useEffect(() => {
        fetchDataFromApi(`/api/order/order-list?page=${pageOrder}&limit=5`).then((res) => {
          if(res?.error === false) {
            setOrdersData(res?.data || []);   // ✅ sirf 5 rows
            // setTotalOrderPages(res?.totalPages || 1);
          }
        });
    
        fetchDataFromApi(`/api/order/order-list`).then((res) => {
          if(res?.error === false) {
            setTotalOrdersData(res);
          }
        })
      }, [pageOrder])

 
  return (
   <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 py-5">
          <h2 className="text-[18px] font-[600]">Recent Orders</h2>
          <div>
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
                      ordersData?.length !== 0 && ordersData?.map((order, index) => {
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
                        <span className="text-primary-500">{(order?.totalAmt)?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}</span>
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
                                  order?.products?.map((product,index) => {
                                    return(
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
                                      {(product?.price)?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4 font-[500]">
                                    <span className="text-primary-500 block w-[200px] ">
                                      {(product?.price * product?.quantity)?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}  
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

              {/* {totalOrderPages > 1 && (
  <div className="flex items-center justify-center mt-10 pb-5">
    <Pagination
      showFirstButton
      showLastButton
      count={totalOrderPages}
      page={pageOrder}
      onChange={(e, value) => setPageOrder(value)}
    />
  </div>
)} */}

      </div>
  );
};

export default Orders;
