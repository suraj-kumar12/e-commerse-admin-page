import { Button } from "@mui/material";
import React, { useState } from "react";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import Badge from "../../Component/Badge";
import SearchBox from "../../Component/SearchBox";
const Orders = () => {
  const [isOpenOrderProduct, setIsOpenProduct] = useState(null);

  const isShowOrderProduct = (index) => {
    if (isOpenOrderProduct === index) {
      setIsOpenProduct(null);
    } else {
      setIsOpenProduct(index);
    }
  };
  return (
    <div className="card my-4 shadow-md sm:rounded-lg bg-white">
      <div className="flex items-center justify-between px-5 py-5">
        <h2 className="text-[18px] font-[600]">Recent Orders</h2>
        <div className="w-[40%]">
          <SearchBox />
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
                            <span className="text-primary-500 font-500">2</span>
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
                            <span className="text-primary-500 font-500">2</span>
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
  );
};

export default Orders;
