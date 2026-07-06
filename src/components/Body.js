import RestaurantCard from "./RestaurantCard";
import resLists from "../utils/mockData";
import { useEffect, useState } from "react";

const Body = () => {
  // Local State Variable - Super powerfull variable
  const [listOfRestaturant, setListOfRestaurant] = useState(resLists);

  useEffect(() => {
    console.log("UseEffect called")
  },[]);

  console.log("Body render")

  return (
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            // Filter logic here
            const filterList = listOfRestaturant.filter(
              (res) => res.info.avgRating > 4.3,
            );
            setListOfRestaurant(filterList);
          }}
        >
          Top Rated restaurant
        </button>
      </div>
      <div className="res-container">
        {listOfRestaturant.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
