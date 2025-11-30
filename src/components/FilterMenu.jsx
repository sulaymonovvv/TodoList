import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const FilterMenu = () => {
  const { state, dispatch } = useContext(TodoContext);

  return (
    <div className="mt-4">
      <select
        value={state.filter}
        onChange={(e) =>
          dispatch({ type: "SET_FILTER", payload: e.target.value })
        }
        className="bg-gray-800 text-white rounded px-4 py-2 border border-gray-600 
                   focus:outline-none focus:ring-2 focus:ring-red-400 
                   hover:border-red-400 transition"
      >
        <option value="ALL" className="bg-gray-800 text-white">
          ALL
        </option>
        <option value="ACTIVE" className="bg-gray-800 text-white">
          ACTIVE
        </option>
        <option value="COMPLETED" className="bg-gray-800 text-white">
          COMPLETED
        </option>
      </select>
    </div>
  );
};

export default FilterMenu;
