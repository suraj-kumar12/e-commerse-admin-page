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
import { MdOutgoingMail, MdOutlineEdit } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { LuTrash } from "react-icons/lu";

import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import SearchBox from "../../Component/SearchBox";
import { MyContext } from "../../App";
import { BiLogoGmail } from "react-icons/bi";
import { FaPhoneAlt, FaRegCalendarAlt } from "react-icons/fa";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const columns = [
  { id: "userImg", label: "USER IMAGE", minWidth: 80 },
  { id: "userName", label: "USER NAME", minWidth: 100 },
  {
    id: "useEmail",
    label: "USER EMAIL",
    minWidth: 150,
  },
  {
    id: "userPh",
    label: "USER PHONE NO",
    minWidth: 130,
  },
  {
    id: "createdDate",
    label: "CREATED",
    minWidth: 130,
  },
];

const Users = () => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const context = useContext(MyContext);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  return (
    <>
      <div className="card my-4 py-5 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 pr-5">
          <h2 className="text-[18px] font-[600]">
            Users List
            <span className="text-[14px] font-[400]">(Material Ui Table)</span>
          </h2>

          <div className="col w-[40%]">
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
                    <div className="flex items-center gap-4 w-[70px]">
                      <div className="img w-[45px] h-[45px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://mui.com/static/images/avatar/1.jpg"
                          />
                        </Link>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    David
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <MdOutgoingMail className="text-[20px]" />
                      david@gmail.com
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaPhoneAlt className="text-[14px]" />
                      +91 ......
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaRegCalendarAlt className="text-[14px]" />
                      5-5-2025
                    </span>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[70px]">
                      <div className="img w-[45px] h-[45px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://mui.com/static/images/avatar/1.jpg"
                          />
                        </Link>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    David
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <MdOutgoingMail className="text-[20px]" />
                      david@gmail.com
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaPhoneAlt className="text-[14px]" />
                      +91 ......
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaRegCalendarAlt className="text-[14px]" />
                      5-5-2025
                    </span>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[70px]">
                      <div className="img w-[45px] h-[45px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://mui.com/static/images/avatar/1.jpg"
                          />
                        </Link>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    David
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <MdOutgoingMail className="text-[20px]" />
                      david@gmail.com
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaPhoneAlt className="text-[14px]" />
                      +91 ......
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaRegCalendarAlt className="text-[14px]" />
                      5-5-2025
                    </span>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[70px]">
                      <div className="img w-[45px] h-[45px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://mui.com/static/images/avatar/1.jpg"
                          />
                        </Link>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    David
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <MdOutgoingMail className="text-[20px]" />
                      david@gmail.com
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaPhoneAlt className="text-[14px]" />
                      +91 ......
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaRegCalendarAlt className="text-[14px]" />
                      5-5-2025
                    </span>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[70px]">
                      <div className="img w-[45px] h-[45px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://mui.com/static/images/avatar/1.jpg"
                          />
                        </Link>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    David
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <MdOutgoingMail className="text-[20px]" />
                      david@gmail.com
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaPhoneAlt className="text-[14px]" />
                      +91 ......
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaRegCalendarAlt className="text-[14px]" />
                      5-5-2025
                    </span>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[70px]">
                      <div className="img w-[45px] h-[45px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://mui.com/static/images/avatar/1.jpg"
                          />
                        </Link>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    David
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <MdOutgoingMail className="text-[20px]" />
                      david@gmail.com
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaPhoneAlt className="text-[14px]" />
                      +91 ......
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaRegCalendarAlt className="text-[14px]" />
                      5-5-2025
                    </span>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-4 w-[70px]">
                      <div className="img w-[45px] h-[45px] rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://mui.com/static/images/avatar/1.jpg"
                          />
                        </Link>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    David
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <MdOutgoingMail className="text-[20px]" />
                      david@gmail.com
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaPhoneAlt className="text-[14px]" />
                      +91 ......
                    </span>
                  </TableCell>

                  <TableCell style={{ minWidth: columns.minWidth }}>
                    <span className="flex items-center gap-2">
                      <FaRegCalendarAlt className="text-[14px]" />
                      5-5-2025
                    </span>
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

export default Users;
