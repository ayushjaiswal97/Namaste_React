import RestaurantCard from "./RestaurantCard"; 
import resLists from "../utils/mockData";
import { useState } from "react";

const Body = () => {

  // Local State Variable - Super powerfull variable
  const [listOfRestaturant , setListOfRestaurant] = useState(
    [
     {
      info: {
        id: "101352",
        name: "Pizza Hut",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/15/62dd3036-9943-4edf-a9dc-f8c17d8ff26d_101352.JPG",
        costForTwo: "₹350 for two",
        cuisines: ["Pizzas"],
        avgRating: 4.3,
        sla: {
          deliveryTime: 34,
        },
      },
     
      
    },
    {
      info: {
        id: "125468",
        name: "Kaka Chicken Biryani",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/26/0ac9af96-94bf-46e4-9d42-a07fd2ccc363_125468.jpg",   
        costForTwo: "₹250 for two",
        cuisines: ["Biryani"],
        avgRating: 3.8,
        sla: {
          deliveryTime: 26,
        },
      },
    },
    {
      info: {
        id: "103731",
        name: "Mansarovar Sweets",
        cloudinaryImageId: "zlbg7ordvuiyavvqrfho",
        costForTwo: "₹250 for two",
        cuisines: ["Sweets", "South Indian", "Tandoor", "Chaat", "Chinese"],
        avgRating: 4.3,
        sla: {
          deliveryTime: 35,
        },
      },
    },
  ])

// Normal JS Variable
  // let listOfRestaturant = [
  //    {
  //     info: {
  //       id: "101352",
  //       name: "Pizza Hut",
  //       cloudinaryImageId:
  //         "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/15/62dd3036-9943-4edf-a9dc-f8c17d8ff26d_101352.JPG",
  //       costForTwo: "₹350 for two",
  //       cuisines: ["Pizzas"],
  //       avgRating: 4.3,
  //       sla: {
  //         deliveryTime: 34,
  //       },
  //     },
     
      
  //   },
  //   {
  //     info: {
  //       id: "125468",
  //       name: "Kaka Chicken Biryani",
  //       cloudinaryImageId:
  //         "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/26/0ac9af96-94bf-46e4-9d42-a07fd2ccc363_125468.jpg",   
  //       costForTwo: "₹250 for two",
  //       cuisines: ["Biryani"],
  //       avgRating: 3.8,
  //       sla: {
  //         deliveryTime: 26,
  //       },
  //     },
  //   },
  //   {
  //     info: {
  //       id: "103731",
  //       name: "Mansarovar Sweets",
  //       cloudinaryImageId: "zlbg7ordvuiyavvqrfho",
  //       costForTwo: "₹250 for two",
  //       cuisines: ["Sweets", "South Indian", "Tandoor", "Chaat", "Chinese"],
  //       avgRating: 4.3,
  //       sla: {
  //         deliveryTime: 35,
  //       },
  //     },
  //   },
  // ]   

  return (
    <div className="body">
      <div className="filter">
          <button 
             className="filter-btn"
             onClick={()=>{
               // Filter logic here
               const filterList = listOfRestaturant.filter(
                    (res) => res.info.avgRating > 4
               );
              setListOfRestaurant(filterList);
             }}
          >
               Top Rated restaurant
          </button>
      </div>
      <div className="res-container">
        {
          listOfRestaturant.map((restaurant) => (
            <RestaurantCard key = {restaurant.info.id} resData={restaurant}/>
          ))}
      </div>
    </div>
  );
};

export default Body;