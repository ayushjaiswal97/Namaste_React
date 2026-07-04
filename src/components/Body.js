import RestaurantCard from "./RestaurantCard"; 
import resLists from "../utils/mockData";

const Body = () => {
  return (
    <div className="body">
      <div className="search">Serach</div>
      <div className="res-container">
        {
          resLists.map((restaurant) => (
            <RestaurantCard
            key = {restaurant.info.id} 
            resData={restaurant}/>
          ))}
      </div>
    </div>
  );
};

export default Body;