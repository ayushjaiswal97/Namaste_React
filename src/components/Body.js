import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

const Body = () => {
  // Local State Variable - Super powerfull variable
  const [listRestaurant, setListOfRestaurant] = useState([]);
 const [filterRestaurant, setFilterRestaurant] = useState([]);

  const [searchText, setSearchText] = useState("");

  // Whenever satate variables updates, react triggers a recomciliation cycle(re-render the component)

  console.log("Body Rendered");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.692664&lng=86.1661311&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );

    const json = await data.json();
    // Optional chaining
    setListOfRestaurant(
      json.data.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setFilterRestaurant(json.data.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
  };

  // Conditional rendering
  return listRestaurant.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input 
           type="text"
           placeholder="search"
           className="search-box"
           value={searchText}
           onChange={(e)=>{
            setSearchText(e.target.value)
           }}
           />
           <button className="search-btn"
           onClick={()=>{
            // filters the restaurant cards and update the UI
            // searchText
            console.log(searchText)

            const filteredRestaurants = listRestaurant.filter((res) => 
            res.info.name.toLowerCase().includes(searchText.toLowerCase()));
            setFilterRestaurant(filteredRestaurants);
           }}>Search</button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            // Filter logic here
            const filterList = listRestaurant.filter(
              (res) => res.info.avgRating > 4.3,
            );
            setFilterRestaurant(filterList);
            console.log(filterList);
          }}
        >
          Top Rated restaurant
        </button>
      </div>
      <div className="res-container">
        {filterRestaurant.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;