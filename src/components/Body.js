import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

const Body = () => {
  // Local State Variable - Super powerfull variable
  const [listOfRestaturant, setListOfRestaurant] = useState([]);

  useEffect(() => {
    fetchData();
  },[]);

  const fetchData = async () => {
    const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.692664&lng=86.1661311&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    // Optional chaining
    setListOfRestaurant(json.data.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
  };

  // Conditional rendering
  if(listOfRestaturant.length === 0){
    return <Shimmer />
  }

  return listOfRestaturant.length === 0 ? <Shimmer /> 
    :(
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
