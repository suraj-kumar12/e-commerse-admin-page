import React, { useContext, useState } from "react";
import { Button } from "@mui/material";
import { BiSolidDashboard } from "react-icons/bi";
import { FaAngleDown, FaImage } from "react-icons/fa";
import { LuUsers } from "react-icons/lu";
import { IoBagCheckOutline } from "react-icons/io5";
import { IoMdLogOut } from "react-icons/io";
import { RiProductHuntLine } from "react-icons/ri";
import { TbCategory2 } from "react-icons/tb";
import { Collapse } from "react-collapse";
import { MyContext } from "../../App";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [submenuIndex, setSubMenuIndex] = useState(null);

  const isOpenSubMenu = (index) => {
    if (submenuIndex === index) {
      setSubMenuIndex(null);
    } else {
      setSubMenuIndex(index);
    }
  };

  const context = useContext(MyContext);
  return (
    <>
      <div
        className={`sidebar fixed z-50 top-0 left-0 !bg-[#fff] ${
          context.isSidebarOpen === true ? "w-[16%]" : "w-[0]"
        }  h-full border-r !border-[rgba(0,0,0,0.1)] py-2 px-4 transition-all`}
      >
        <div className="py-2 w-full">
          <img
            src="https://isomorphic-doc.vercel.app/images/logo.svg"
            alt=""
            className="w-[150px]"
          />
        </div>

        <ul className="mt-4">
          {/* >>>>>>>>>>>>>>>>> Dashboard >>>>>>>>>>>>>>>>  */}
          <li>
            <Link to="/">
              <Button className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]">
                <BiSolidDashboard className="text-[20px]" />
                <span>Dashboard</span>
              </Button>
            </Link>
          </li>

          {/* >>>>>>>>>>>>>>>>>>>> Home Slides >>>>>>>>>>>>>>>>>>  */}

          <li>
            <Button
              className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]"
              onClick={() => isOpenSubMenu(1)}
            >
              <FaImage className="text-[20px]" />
              <span>Home Slides</span>
              <span className="ml-auto w-[30px] h-[30px] flex items-center justify-center">
                <FaAngleDown
                  className={`transition-all ${
                    submenuIndex === 1 ? "rotate-180" : ""
                  }`}
                />
              </span>
            </Button>

            <Collapse isOpened={submenuIndex === 1 ? true : false}>
              <ul className="w-full">
                <li className="w-full">
                  <Link to={"/homeSlider/list"}>
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      Home Banners List
                    </Button>
                  </Link>
                </li>

                <li className="w-full">
                  <Button
                    className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3"
                    onClick={() =>
                      context.setIsOpenFullScreenPanel({
                        open: true,
                        model: "Add Home Slide",
                      })
                    }
                  >
                    <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                    Add Home Slide
                  </Button>
                </li>
              </ul>
            </Collapse>
          </li>

          {/* > ............ user >>>>>>>>>>>>>>>>  */}
          <li>
            <Link to="/users">
              <Button className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]">
                <LuUsers className="text-[20px]" /> <span>Users</span>
              </Button>
            </Link>
          </li>
          {/* for Product >>>>>>>>>>>>>>>> */}
          <li>
            <Button
              className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]"
              onClick={() => isOpenSubMenu(3)}
            >
              <RiProductHuntLine className="text-[20px]" />
              <span>Products </span>
              <span className="ml-auto w-[30px] h-[30px] flex items-center justify-center">
                <FaAngleDown
                  className={`transition-all ${
                    submenuIndex === 3 ? "rotate-180" : ""
                  }`}
                />
              </span>
            </Button>

            <Collapse isOpened={submenuIndex === 3 ? true : false}>
              <ul className="w-full">
                <li className="w-full">
                  <Link to="/products">
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      Product List
                    </Button>
                  </Link>
                </li>

                <li className="w-full">
                  <Button
                    className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3"
                    onClick={() =>
                      context.setIsOpenFullScreenPanel({
                        open: true,
                        model: "Add Product",
                      })
                    }
                  >
                    <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                    Product Upload
                  </Button>
                </li>
                {/* ....................Product RAMS ................  */}

                <li className="w-full">
                  <Link to={"/product/addRams"}>
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      Add Product RAMS
                    </Button>
                  </Link>
                </li>

                {/* >>>>>>>>>>>>>>>>> Add Product Weight >>>>>>>>>>>>>>>>>>>>>>> */}
                <li className="w-full">
                  <Link to={"/product/addWeight"}>
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      Add Product WEIGHT
                    </Button>
                  </Link>
                </li>

                {/* >>>>>>>>>>>>>>>>>>>>>>> Add Product Size >>>>>>>>>>>>>>>>>>>>>>>>> */}
                <li className="w-full">
                  <Link to={"/proudct/addSize"}>
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      Add Product SIZE
                    </Button>
                  </Link>
                </li>
              </ul>
            </Collapse>
          </li>
          {/* for Category .......................  */}
          <li>
            <Button
              className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]"
              onClick={() => isOpenSubMenu(4)}
            >
              <TbCategory2 className="text-[20px]" /> <span>Category List</span>
              <span className="ml-auto w-[30px] h-[30px] flex items-center justify-center">
                <FaAngleDown
                  className={`transition-all ${
                    submenuIndex === 4 ? "rotate-180" : ""
                  }`}
                />
              </span>
            </Button>

            <Collapse isOpened={submenuIndex === 4 ? true : false}>
              <ul className="w-full">
                <li className="w-full">
                  <Link to={"/category/list"}>
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      Category List
                    </Button>
                  </Link>
                </li>

                <li className="w-full">
                  <Button
                    className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3"
                    onClick={() =>
                      context.setIsOpenFullScreenPanel({
                        open: true,
                        model: "Add New Category",
                      })
                    }
                  >
                    <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                    Add A Category
                  </Button>
                </li>

                <li className="w-full">
                  <Link to={"/subCategory/list"}>
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      Sub Category List
                    </Button>
                  </Link>
                </li>

                <li className="w-full">
                  <Button
                    className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3"
                    onClick={() =>
                      context.setIsOpenFullScreenPanel({
                        open: true,
                        model: "Add New Sub Category",
                      })
                    }
                  >
                    <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                    Add New Sub Category
                  </Button>
                </li>
              </ul>
            </Collapse>
          </li>

          {/* >>>>>>>>>>>>>>>>>>>> order >>>>>>>>>>>>>>>>>  */}
          <li>
            <Link to={"/orders"}>
              <Button className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]">
                <IoBagCheckOutline className="text-[20px]" />{" "}
                <span>Orders</span>
              </Button>
            </Link>
          </li>

          {/* >>>>>>>>>>>>>>>>>>>>>>>>> Banner >>>>>>>>>>>>>>>>>>>>>>>>>>>  */}
          <li>
            <Button
              className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]"
              onClick={() => isOpenSubMenu(5)}
            >
              <RiProductHuntLine className="text-[20px]" />
              <span>Banners </span>
              <span className="ml-auto w-[30px] h-[30px] flex items-center justify-center">
                <FaAngleDown
                  className={`transition-all ${
                    submenuIndex === 5 ? "rotate-180" : ""
                  }`}
                />
              </span>
            </Button>

            <Collapse isOpened={submenuIndex === 5 ? true : false}>
              <ul className="w-full">
                <li className="w-full">
                  <Link to="/bannerV1/list">
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      banner V1 List
                    </Button>
                  </Link>
                </li>

                <li className="w-full">
                  <Button
                    className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3"
                    onClick={() =>
                      context.setIsOpenFullScreenPanel({
                        open: true,
                        model: "Add BannerV1",
                      })
                    }
                  >
                    <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                    Add Banner V1
                  </Button>
                </li>
              </ul>
            </Collapse>
          </li>

          {/* >>>>>>>>>>>>>>>>>>>>>>>>>>>>> Blog List >>>>>>>>>>>>>>>>>>>>>>>>  */}
          <li>
            <Button
              className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]"
              onClick={() => isOpenSubMenu(6)}
            >
              <RiProductHuntLine className="text-[20px]" />
              <span>Blog </span>
              <span className="ml-auto w-[30px] h-[30px] flex items-center justify-center">
                <FaAngleDown
                  className={`transition-all ${
                    submenuIndex === 5 ? "rotate-180" : ""
                  }`}
                />
              </span>
            </Button>

            <Collapse isOpened={submenuIndex === 6 ? true : false}>
              <ul className="w-full">
                <li className="w-full">
                  <Link to="/blog/list">
                    <Button className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3">
                      <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                      blog List
                    </Button>
                  </Link>
                </li>

                <li className="w-full">
                  <Button
                    className="!text-[rgba(0,0,0,0.7)] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-10 flex gap-3"
                    onClick={() =>
                      context.setIsOpenFullScreenPanel({
                        open: true,
                        model: "Add Blog",
                      })
                    }
                  >
                    <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.2)]"></span>
                    Add Blog
                  </Button>
                </li>
              </ul>
            </Collapse>
          </li>
          <li>
            <Button className="w-full !capitalize !justify-start gap-3 !text-[14px] !text-[rgba(0,0,0,0.8)] !font-[600] !py-2 hover:bg-[#f1f1f1]">
              <IoMdLogOut className="text-[20px]" /> <span>Logout</span>
            </Button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
