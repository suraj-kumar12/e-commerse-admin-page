import React, { useContext } from "react";
import { Badge, Button, Chip } from "@mui/material";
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
  { id: "image", label: "CATEGORYIMAGE", minWidth: 250 },
  { id: "catName", label: "CATEGORY NAME", minWidth: 250 },
  { id: "subCatName", label: "SUB CATEGORY NAME", minWidth: 400 },
  { id: "action", label: "Action", minWidth: 100 },
];

const SubCategoryList = () => {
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
          Sub Category List
          <span className="text-[14px] font-[400]">(Material Ui Table)</span>
        </h2>

        <div className="col w-[30%] ml-auto flex items-center justify-end gap-3">
          <Button className="btn !text-white btn-sm !bg-green-600">
            Export
          </Button>
          <Button
            className="btn !text-white btn-sm btn-blue"
            onClick={() =>
              context.setIsOpenFullScreenPanel({
                open: true,
                model: "Add New Sub Category",
              })
            }
          >
            Add New Sub Category
          </Button>
        </div>
      </div>
      <div className="card my-4 py-5 shadow-md sm:rounded-lg bg-white">
        <div class="relative overflow-x-auto mt-5">
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead className="bg-[#ccc">
                <TableRow>
                  <TableCell width={60}>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  {columns.map((column) => (
                    <TableCell
                      width={column.minWidth}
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
                  <TableCell>
                    <Checkbox {...label} size="small" />
                  </TableCell>

                  <TableCell width={100}>
                    <div className="flex items-center gap-4 w-[80px]">
                      <div className="img w-full  object-cover rounded-md overflow-hidden group">
                        <Link to="/product/44567" data-discover="true">
                          <img
                            alt="product image"
                            class="w-full group-hover:scale-105 transition-all"
                            src="https://serviceapi.spicezgold.com/download/1741661061379_foot.png"
                          />
                        </Link>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Chip label="Fashion" />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Chip label="primary" color="primary" />
                      <Chip label="primary" color="primary" />
                      <Chip label="primary" color="primary" />
                    </div>
                  </TableCell>

                  <TableCell width={100}>
                    <div className="flex items-center gap-3">
                      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !rounded-full hover:!bg-[#ccc]">
                        <MdOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[20px]" />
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

export default SubCategoryList;
