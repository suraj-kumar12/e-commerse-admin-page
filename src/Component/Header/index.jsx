import React, { createContext, useContext, useState } from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import { Avatar, Button, Divider, Menu } from "@mui/material";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import { CiBellOn, CiUser } from "react-icons/ci";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import { IoMdLogOut } from "react-icons/io";
import { MyContext } from "../../App";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { fetchDataFromApi } from "../../utils/api";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
  },
}));

const Header = () => {
  const [anchorMyAcc, setAnchorMyAcc] = useState(null);
  const openMyAcc = Boolean(anchorMyAcc);

  const handleClickMyAcc = (event) => {
    setAnchorMyAcc(event.currentTarget);
  };

  const handleCloseMyAcc = () => {
    setAnchorMyAcc(null);
  };

  const context = useContext(MyContext);
  const navigate = useNavigate();

  const logout = async () => {
    setAnchorMyAcc(null);
    try {
      const res = await fetchDataFromApi(
        `/api/user/logout?token=${localStorage.getItem("accesstoken")}`,
        { withCredentials: true }
      );
      console.log(res);

      if (res?.error !== true) {
        localStorage.removeItem("accesstoken");
        localStorage.removeItem("refreshtoken");
        context.setIsLogin(false);
        context.openAlertBox("success", res?.message);
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      return error.response.data?.message || error.message;
    }
  };

  return (
    <header
      className={`w-full h-auto shadow-md ${
        context.isSidebarOpen === true ? "pl-64" : "pl-5"
      }  pr-7 bg-[#fff] border-b border-[rgba(0,0,0,0.1)] py-2 flex items-center justify-between transition-all`}
    >
      <div className="part1">
        <Button
          className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !text-[rgba(0,0,0,0.8)]"
          onClick={() => context.setIsSidebarOpen(!context.isSidebarOpen)}
        >
          <HiMenuAlt1 className="text-[18px] text-[rgba(0,0,0,0.8)]" />
        </Button>
      </div>

      <div className="part2 w-[40%] flex items-center justify-end gap-4">
        <IconButton aria-label="cart">
          <StyledBadge badgeContent={4} color="secondary">
            <CiBellOn />
          </StyledBadge>
        </IconButton>

        {context.isLogin === true ? (
          <div className="relative">
            <div
              className="rounded-full w-[35px] h-[35px] overflow-hidden cursor-pointer"
              onClick={handleClickMyAcc}
            >
              <img
                src="https://wallpapers.com/images/hd/sai-pallavi-in-floral-123o2qp8pypkfttp.jpg"
                className="w-full h-full object-cover"
                alt="asdf"
              />
            </div>

            <Menu
              anchorEl={anchorMyAcc}
              id="account-menu"
              open={openMyAcc}
              onClose={handleCloseMyAcc}
              onClick={handleCloseMyAcc}
              slotProps={{
                paper: {
                  elevation: 0,
                  sx: {
                    overflow: "visible",
                    filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                    mt: 1.5,
                    "& .MuiAvatar-root": {
                      width: 32,
                      height: 32,
                      ml: -0.5,
                      mr: 1,
                    },
                    "&::before": {
                      content: '""',
                      display: "block",
                      position: "absolute",
                      top: 0,
                      right: 14,
                      width: 10,
                      height: 10,
                      bgcolor: "background.paper",
                      transform: "translateY(-50%) rotate(45deg)",
                      zIndex: 0,
                    },
                  },
                },
              }}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <MenuItem onClick={handleCloseMyAcc} className="!bg-white">
                <div className="flex items-center gap-3">
                  <div className="rounded-full w-[35px] h-[35px] overflow-hidden cursor-pointer">
                    <img
                      src="https://wallpapers.com/images/hd/sai-pallavi-in-floral-123o2qp8pypkfttp.jpg"
                      className="w-full h-full object-cover"
                      alt=""
                    />
                  </div>
                  <div className="info">
                    <h3 className="text-[15px] font-[500] leading-4">
                      {context.userData?.name}
                    </h3>
                    <p className="text-[12px] font-[400] opacity-70">
                      {context.userData?.email}
                    </p>
                  </div>
                </div>
              </MenuItem>
              <Divider />
              <Link to={"/profile"}>
                <MenuItem
                  onClick={handleCloseMyAcc}
                  className="flex items-center gap-3"
                >
                  <CiUser className="text-[18px]" /> <span>Profile</span>
                </MenuItem>
              </Link>

              <MenuItem onClick={logout} className="flex items-center gap-3">
                <IoMdLogOut className="text-[18px]" /> <span>Sign Out</span>
              </MenuItem>
            </Menu>
          </div>
        ) : (
          <Link to={"/login"}>
            <Button className="btn-blue btn-sm !rounded-full">Sign in</Button>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
