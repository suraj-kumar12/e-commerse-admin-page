import React, { useRef, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";

const SearchBox = (props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const searchInput = useRef(null);

  const onChangeInput = (e) => {
    setSearchQuery(e.target.value);
    props.setSearchQuery(e.target.value)
    if(searchInput.current.value === ""){
      props.setPageOrder(1);
    }
  }
  return (
    <div className="w-full h-auto  bg-[#f1f1f1] relative overflow-hidden">
      <input
        type="text"
        placeholder="Search here.... "
        className="w-full p-2 pl-8 h-[40px] border border-[rgba(0,0,0,0.1)] bg-[#f1f1f1] focus:outline-none focus:border-[rgba(0,0,0,0.5)] rounded-md text-[13px]" 
        value={searchQuery}
        ref={searchInput}
        onChange={onChangeInput}
      />
      <IoIosSearch className="absolute top-[12px] left-[8px] z-50 pointer-events-none text-[18px] opacity-50" />
    </div>
  );
}; 

export default SearchBox;
