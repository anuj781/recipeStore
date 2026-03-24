import { Search, Zap } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ handleSearch }) => {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();

    if (input.trim()) {
      handleSearch(input.trim());
      navigate(`/search/${input}`);
      setInput("");
    }
  };
  return (
    <div className="flex items-center justify-between gap-4 h-[50px] px-6 fixed top-0 left-0 right-0 bg-black z-10">
      <div className="flex items-center">
        <Zap className="text-orange-600" />
        <h1 className="font-bold text-2xl">
          <span className="text-blue-500">Pro</span>chef
        </h1>
      </div>
      <form
        onSubmit={searchHandler}
        className="flex items-center bg-blue-600 max-w-full lg:w-[400px]  rounded-2xl h-[30px]"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="search dishes, ingredients,or cuisines..."
          className="bg-gray-900 w-full h-[30px] outline-none px-4 rounded-l-2xl"
          id="search"
        />
        <button type="submit" htmlFor="search" className="px-1">
          <Search />
        </button>
      </form>
    </div>
  );
};

export default Navbar;
