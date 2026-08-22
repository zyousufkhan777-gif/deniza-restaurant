import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { IoCloseSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Search = ({ search, setSearch }) => {
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();

  // =========================
  // Submit Search
  // =========================
  const searchHandler = (e) => {
    e.preventDefault();

    const value = searchValue.trim();

    if (!value) return;

    // Send search to Menu page
    navigate(`/menu?search=${encodeURIComponent(value)}`);

    // Clear input
    setSearchValue("");

    // Close search
    setSearch(false);

    // Scroll to top
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // Close Search
  // =========================
  const closeSearch = () => {
    setSearchValue("");
    setSearch(false);
  };

  return (
    <div
      className={`
        fixed
        left-0
        right-0
        top-0
        z-50
        flex
        h-24
        items-center
        bg-gray-900
        transform
        transition-transform
        duration-300
        ${search ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <form
        onSubmit={searchHandler}
        className="
          flex
          w-full
          items-center
          gap-3
          px-4
          sm:gap-5
          sm:px-8
          md:px-16
          lg:px-32
          xl:px-40
        "
      >
        {/* Search Input */}
        <div className="relative flex-1">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search food..."
            autoFocus={search}
            className="
              h-12
              w-full
              rounded-2xl
              border
              border-gray-700
              bg-gray-800
              px-4
              pr-12
              text-white
              outline-none
              placeholder:text-gray-400
              transition
              focus:border-orange-500
            "
          />

          {/* Search Button */}
          <button
            type="submit"
            disabled={!searchValue.trim()}
            className="
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              cursor-pointer
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
            aria-label="Search"
          >
            <CiSearch
              className="
                text-3xl
                text-white
                transition
                hover:text-orange-500
              "
            />
          </button>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={closeSearch}
          className="
            flex
            h-11
            w-11
            shrink-0
            cursor-pointer
            items-center
            justify-center
            rounded-full
            text-2xl
            text-white
            transition
            hover:bg-gray-800
            hover:text-orange-500
          "
          aria-label="Close Search"
        >
          <IoCloseSharp />
        </button>
      </form>
    </div>
  );
};

export default Search;
