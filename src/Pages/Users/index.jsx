import React, { useContext, useEffect, useState } from "react";
import { Badge, Button } from "@mui/material";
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
import { deleteMultipleData, fetchDataFromApi } from "../../utils/api";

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
    id: "verifyemail",
    label: "Email Verify",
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
  const [userData, setUserData] = useState([])
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("")
  const [userTotalData, setUserTotalData] = useState([])
  const [sortedIds, setSortedIds] = useState([])

  const context = useContext(MyContext);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  useEffect(() => {
    getUsers();

  }, [])

  const getUsers = () => {
    setIsLoading(true)
    fetchDataFromApi(`/api/user/getAllUsers`).then((res) => {
      setUserData(res?.users)
      setUserTotalData(res?.users)
      setIsLoading(false)
    })
  }

  useEffect(() => {
    if (searchQuery !== 0) {
      const filteredItems = userTotalData?.filter((user) =>
        user?._id?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
        user?.name?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
        user?.email?.toLowerCase().includes(searchQuery?.toLowerCase())
        // user?.mobile?.include(searchQuery)
      )
      setUserData(filteredItems)
    } else {
      fetchDataFromApi(`/api/user/getAllUsers`).then((res) => {
        if (res?.error === false) {
          setUserData(res?.users)
          setIsLoading(false)
        }
      })
    }
  }, [searchQuery])


  const hadleSellectAll = (e) => {
    const isChecked = e.target.checked;

    const updatedItems = userData?.map((item) => ({
      ...item,
      checked: isChecked,
    }))

    setUserData(updatedItems)

    if (isChecked) {
      const ids = updatedItems.map((item) => item?._id).sort((a, b) => a - b)
      setSortedIds(ids)
    }
    else {
      setSortedIds([])
    }
  }

  // handle to toggle indivisual  checkbox
  const handleCheckboxChange = (e, id, index) => {
    const updatedItems = userData.map((item) =>
      item._id === id ? { ...item, checked: !item.checked } : item
    )
    setUserData(updatedItems)

    const selectedIds = updatedItems.filter((item) => item.checked).map((item) => item._id).sort((a, b) => a - b); setSortedIds(selectedIds)
  }

  const deleteMultiple = () => {
    if (sortedIds.length === 0) {
      context.alertBox('error', 'Please select items to delete.')
      return;
    }

    try {
      deleteMultipleData(`/api/user/deleteMultiple`, {
        data: { ids: sortedIds },
      }).then((res) => {
        getUsers()
        context?.oprnAlertBox("success", "user Deleted")
        setSortedIds([])
      })
    } catch (error) {
      context?.oprnAlertBox('error', "Error Deleting Items")
    }

  }

  return (
    <>
      <div className="card my-4 py-5 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-5 pr-5">
          <div className="col w-[40%]">
            <h2 className="text-[18px] font-[600]">
              Users List
            </h2>
          </div>
          

          <div className="col w-[40%] ml-auto flex items-center gap-3">
            {
            sortedIds?.length !== 0 && <Button variant="contained" className="btn-sm" size="small" color="error" onClick={deleteMultiple}>Delete</Button>
          }
            <SearchBox
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}

            />
          </div>
        </div>
        <br />
        <div class="relative overflow-x-auto mt-5">
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead className="bg-[#ccc">
                <TableRow>
                  <TableCell>
                    <Checkbox {...label} size="small" onChange={hadleSellectAll} checked={userData?.length > 0 ? userData.every((item) => item?.checked) : false} />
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
                {
                  !isLoading && userData?.length !== 0 ? (
                    [...userData]
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .reverse()
                      .map((user, index) => (
                        <TableRow key={user?._id || index}>
                          <TableCell>
                            <Checkbox {...label} size="small" checked={user.checked === true ? true : false} onChange={(e) => handleCheckboxChange(e, user._id, index)} />
                          </TableCell>

                          <TableCell>
                            <div className="flex items-center gap-4 w-[70px]">
                              <div className="img w-[45px] h-[45px] rounded-md overflow-hidden group">
                                <img
                                  className="w-full group-hover:scale-105 transition-all"
                                  src={
                                    user?.avatar
                                      ? user.avatar
                                      : "/user img.png"
                                  }
                                  alt="user"
                                />
                              </div>
                            </div>
                          </TableCell>

                          <TableCell>{user?.name}</TableCell>

                          <TableCell>
                            <span className="flex items-center gap-2">
                              <MdOutgoingMail />
                              {user?.email}
                            </span>
                          </TableCell>

                          <TableCell>
                            <span className="flex items-center gap-2">
                              <FaPhoneAlt />
                              {user?.mobile}
                            </span>
                          </TableCell>

                          <TableCell>
                            {
                              user?.verify_email === false ? <span
                                className={`flex items-center justify-center py-1 px-2 text-[12px] capitalize bg-red-500`}
                              >
                                Not Verify
                              </span> : <span
                                className={`flex items-center justify-center py-1 px-2 text-[12px] capitalize text-white font-[500] !bg-green-500`}
                              >
                                Verified
                              </span>
                            }
                          </TableCell>

                          <TableCell>
                            <span className="flex items-center gap-2">
                              <FaRegCalendarAlt />
                              {user?.createdAt?.split("T")[0]}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} align="center">
                        No users found
                      </TableCell>
                    </TableRow>
                  )
                }
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25, 100]}
            component="div"
            count={userData?.length}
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
