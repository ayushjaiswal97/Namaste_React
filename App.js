import React from "react";
import ReactDOM from "react-dom/client";

const Title = () => (
  <h1 className="heading" tabIndex="5">
    This is a Title component.
  </h1>
);

/**
 * Food ordering Application
 *
 * Header
 * -Logo
 * -nav Items
 * Body
 * - Serach
 * - Serach btn
 * - Restaurant Container
 * - Restaurant card
 * Footer
 * Copy Right
 * - Links (social media)
 * - Address
 * - Contact
 *
 */

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          src="https://s3.amazonaws.com/logosnap/logos/2026/Jul/small-7032-6a4656260b220.png"
          alt=""
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About us</li>
          <li>Contact us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const RestaurantCard = (props) => {
  const { resData } = props;

  const { name, cuisines, costForTwo, avgRating, sla ,cloudinaryImageId } = resData.info;

  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img
        className="res-logo"
        alt="res-logo"
        src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + cloudinaryImageId}
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{costForTwo}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{sla.deliveryTime} mintues</h4>
    </div>
  );
};

const resLists = [
    {
      info: {
        id: "101352",
        name: "Pizza Hut",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/15/62dd3036-9943-4edf-a9dc-f8c17d8ff26d_101352.JPG",
        locality: "Bokaro Steel City",
        areaName: "Bokaro Mall",
        costForTwo: "₹350 for two",
        cuisines: ["Pizzas"],
        avgRating: 4.3,
        parentId: "721",
        avgRatingString: "4.3",
        totalRatingsString: "5.3K+",
        sla: {
          deliveryTime: 34,
          lastMileTravel: 5.8,
          serviceability: "SERVICEABLE",
          slaString: "30-35 mins",
          lastMileTravelString: "5.8 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 23:59:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "70% OFF",
          subHeader: "UPTO ₹130",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/pizza-hut-steel-city-bokaro-mall-rest101352",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "125468",
        name: "Kaka Chicken Biryani",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/26/0ac9af96-94bf-46e4-9d42-a07fd2ccc363_125468.jpg",
        locality: "Sector 3C",
        areaName: "City Center",
        costForTwo: "₹250 for two",
        cuisines: ["Biryani"],
        avgRating: 4,
        parentId: "113665",
        avgRatingString: "4.0",
        totalRatingsString: "13K+",
        sla: {
          deliveryTime: 26,
          lastMileTravel: 5.8,
          serviceability: "SERVICEABLE",
          slaString: "25-30 mins",
          lastMileTravelString: "5.8 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:30:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "60% OFF",
          subHeader: "UPTO ₹120",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/kaka-chicken-biryani-sector-3c-city-center-rest125468",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "103731",
        name: "Mansarovar Sweets",
        cloudinaryImageId: "zlbg7ordvuiyavvqrfho",
        locality: "City Centre",
        areaName: "City Centre",
        costForTwo: "₹250 for two",
        cuisines: ["Sweets", "South Indian", "Tandoor", "Chaat", "Chinese"],
        avgRating: 4.3,
        parentId: "132287",
        avgRatingString: "4.3",
        totalRatingsString: "15K+",
        sla: {
          deliveryTime: 35,
          lastMileTravel: 4.7,
          serviceability: "SERVICEABLE",
          slaString: "35-45 mins",
          lastMileTravelString: "4.7 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 21:59:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "70% OFF",
          subHeader: "UPTO ₹130",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/mansarovar-sweets-city-centre-rest103731",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "104046",
        name: "Shri Hari Hotel",
        cloudinaryImageId: "fpz8zp12s9wo4vo7ltss",
        locality: "City Centre",
        areaName: "City Center",
        costForTwo: "₹250 for two",
        cuisines: ["North Indian", "Chinese", "Indian", "Fast Food"],
        avgRating: 4.3,
        parentId: "186478",
        avgRatingString: "4.3",
        totalRatingsString: "3.2K+",
        sla: {
          deliveryTime: 31,
          lastMileTravel: 4.5,
          serviceability: "SERVICEABLE",
          slaString: "30-35 mins",
          lastMileTravelString: "4.5 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:15:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "ITEMS",
          subHeader: "AT ₹45",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/shri-hari-hotel-city-centre-city-center-rest104046",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "387739",
        name: "Nut Khut Sweets",
        cloudinaryImageId: "sxrpbdju2kg8oqfmf8zr",
        locality: "Nutkhat Road",
        areaName: "City Centre",
        costForTwo: "₹300 for two",
        cuisines: ["Sweets", "Snacks", "Chinese"],
        avgRating: 4.5,
        veg: true,
        parentId: "251980",
        avgRatingString: "4.5",
        totalRatingsString: "2.0K+",
        sla: {
          deliveryTime: 31,
          lastMileTravel: 4.4,
          serviceability: "SERVICEABLE",
          slaString: "30-35 mins",
          lastMileTravelString: "4.4 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 21:30:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "70% OFF",
          subHeader: "UPTO ₹130",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/nut-khut-sweets-nutkhat-road-city-centre-rest387739",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "103733",
        name: "Kozy Sweets",
        cloudinaryImageId: "hr5rl9y9z3s39nlx17ef",
        locality: "City Centre",
        areaName: "City Center",
        costForTwo: "₹300 for two",
        cuisines: ["Sweets", "South Indian", "Pizzas", "Chinese", "Bakery"],
        avgRating: 4.3,
        veg: true,
        parentId: "120451",
        avgRatingString: "4.3",
        totalRatingsString: "22K+",
        sla: {
          deliveryTime: 36,
          lastMileTravel: 5,
          serviceability: "SERVICEABLE",
          slaString: "35-40 mins",
          lastMileTravelString: "5.0 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:00:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "₹125 OFF",
          subHeader: "ABOVE ₹299",
          discountTag: "FLAT DEAL",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/kozy-sweets-city-centre-city-center-rest103733",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "610471",
        name: "Hitchki Thela",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/22/0d5dcac3-749a-46c3-a4cb-897f05558c76_610471.jpg",
        locality: "Sector-4",
        areaName: "City Center",
        costForTwo: "₹250 for two",
        cuisines: ["North Indian", "rolls", "Momos", "Indian", "Tandoor"],
        avgRating: 4.3,
        parentId: "96206",
        avgRatingString: "4.3",
        totalRatingsString: "3.3K+",
        sla: {
          deliveryTime: 33,
          lastMileTravel: 4.8,
          serviceability: "SERVICEABLE",
          slaString: "30-35 mins",
          lastMileTravelString: "4.8 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:45:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "55% OFF",
          discountTag: "FLAT DEAL",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/hitchki-thela-sector-4-city-center-rest610471",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "464799",
        name: "Dakshin",
        cloudinaryImageId: "tfikpnsfcsmaeq1fct47",
        locality: "Sector-4",
        areaName: "City Center",
        costForTwo: "₹400 for two",
        cuisines: ["South Indian"],
        avgRating: 4.5,
        veg: true,
        parentId: "745145",
        avgRatingString: "4.5",
        totalRatingsString: "1.4K+",
        sla: {
          deliveryTime: 30,
          lastMileTravel: 4.6,
          serviceability: "SERVICEABLE",
          slaString: "30-35 mins",
          lastMileTravelString: "4.6 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:30:00",
          opened: true,
        },
        badges: {
          imageBadges: [
            {
              imageId: "v1695133679/badges/Pure_Veg111.png",
              description:
                "Serves only 100% vegetarian food, with no non-veg items.",
            },
          ],
        },
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {
              badgeObject: [
                {
                  attributes: {
                    description:
                      "Serves only 100% vegetarian food, with no non-veg items.",
                    imageId: "v1695133679/badges/Pure_Veg111.png",
                    theme: "",
                  },
                },
              ],
            },
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "₹50 OFF",
          subHeader: "ABOVE ₹449",
          discountTag: "FLAT DEAL",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/dakshin-sector-4-city-center-rest464799",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "103659",
        name: "Khatta Meetha",
        cloudinaryImageId: "fo7lijha0jyq0o4oazam",
        locality: "Sector 4B",
        areaName: "City Centre",
        costForTwo: "₹300 for two",
        cuisines: ["Sweets", "South Indian", "Tandoor", "Chaat", "Chinese"],
        avgRating: 4.3,
        veg: true,
        parentId: "117669",
        avgRatingString: "4.3",
        totalRatingsString: "11K+",
        sla: {
          deliveryTime: 34,
          lastMileTravel: 5,
          serviceability: "SERVICEABLE",
          slaString: "30-40 mins",
          lastMileTravelString: "5.0 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 21:45:00",
          opened: true,
        },
        badges: {
          imageBadges: [
            {
              imageId: "v1695133679/badges/Pure_Veg111.png",
              description:
                "Serves only 100% vegetarian food, with no non-veg items.",
            },
          ],
        },
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {
              badgeObject: [
                {
                  attributes: {
                    description:
                      "Serves only 100% vegetarian food, with no non-veg items.",
                    imageId: "v1695133679/badges/Pure_Veg111.png",
                    theme: "",
                  },
                },
              ],
            },
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "70% OFF",
          subHeader: "UPTO ₹130",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/khatta-meetha-sector-4b-city-centre-rest103659",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "608173",
        name: "Aami Bangali",
        cloudinaryImageId: "m5qzbwhzexvx3whkjhfc",
        locality: "Sector-4",
        areaName: "Bokaro Locality",
        costForTwo: "₹350 for two",
        cuisines: [
          "rolls",
          "Biryani",
          "North Indian",
          "Snacks",
          "Tandoor",
          "Indian",
          "South Indian",
        ],
        avgRating: 4.3,
        parentId: "24",
        avgRatingString: "4.3",
        totalRatingsString: "2.1K+",
        sla: {
          deliveryTime: 31,
          lastMileTravel: 4.9,
          serviceability: "SERVICEABLE",
          slaString: "30-35 mins",
          lastMileTravelString: "4.9 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:30:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        aggregatedDiscountInfoV2: {},
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/aami-bangali-sector-4-bokaro-locality-rest608173",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "380495",
        name: "Shahi Darbar",
        cloudinaryImageId: "op7bhgi8ydhpuwv26g8e",
        locality: "Sector-4",
        areaName: "City Center",
        costForTwo: "₹300 for two",
        cuisines: ["Biryani", "rolls", "Tandoor", "Hyderabadi", "Kebabs"],
        avgRating: 4.1,
        parentId: "180675",
        avgRatingString: "4.1",
        totalRatingsString: "6.9K+",
        sla: {
          deliveryTime: 35,
          lastMileTravel: 4.9,
          serviceability: "SERVICEABLE",
          slaString: "35-45 mins",
          lastMileTravelString: "4.9 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:30:00",
          opened: true,
        },
        badges: {
          imageBadges: [
            {
              imageId: "Health%20Hub/RX%20BADGE/BADGE2.png",
              description:
                "Meals with high protein, low calorie and no added sugar",
            },
          ],
        },
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {
              badgeObject: [
                {
                  attributes: {
                    description:
                      "Meals with high protein, low calorie and no added sugar",
                    imageId: "Health%20Hub/RX%20BADGE/BADGE2.png",
                    theme: "",
                  },
                },
              ],
            },
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "60% OFF",
          subHeader: "UPTO ₹120",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/shahi-darbar-sector-4-city-center-rest380495",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "699422",
        name: "Wow! China",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/22/83180abf-ab7e-40fc-9e97-b1e183314716_699422.JPG",
        locality: "Sector 3",
        areaName: "Bokaro Mall",
        costForTwo: "₹300 for two",
        cuisines: ["Chinese", "Asian", "fastfood", "Beverages", "Snacks"],
        avgRating: 4.3,
        parentId: "226836",
        avgRatingString: "4.3",
        totalRatingsString: "1.4K+",
        sla: {
          deliveryTime: 35,
          lastMileTravel: 5.8,
          serviceability: "SERVICEABLE",
          slaString: "35-40 mins",
          lastMileTravelString: "5.8 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 23:59:00",
          opened: true,
        },
        badges: {
          imageBadges: [
            {
              imageId: "Rxawards/_CATEGORY-Chinese.png",
              description: "Top-rated for Chinese, based on user votes.",
            },
          ],
        },
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {
              badgeObject: [
                {
                  attributes: {
                    description: "Top-rated for Chinese, based on user votes.",
                    imageId: "Rxawards/_CATEGORY-Chinese.png",
                    theme: "",
                  },
                },
              ],
            },
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "70% OFF",
          subHeader: "UPTO ₹130",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/wow-china-sector-3-bokaro-mall-rest699422",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "136438",
        name: "New Hotel Prabhat",
        cloudinaryImageId: "lbwimpjrhns3edrrsdny",
        locality: "Shivpuri Colony",
        areaName: "City Centre",
        costForTwo: "₹350 for two",
        cuisines: ["North Indian", "Chinese", "Kebabs", "Biryani", "Tandoor"],
        avgRating: 4.4,
        parentId: "146745",
        avgRatingString: "4.4",
        totalRatingsString: "6.5K+",
        sla: {
          deliveryTime: 50,
          lastMileTravel: 9.1,
          serviceability: "SERVICEABLE",
          slaString: "45-55 mins",
          lastMileTravelString: "9.1 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:15:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "ITEMS",
          subHeader: "AT ₹135",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/new-hotel-prabhat-shivpuri-colony-city-centre-rest136438",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "105852",
        name: "AK Food Court",
        cloudinaryImageId: "w9rdtr5kzhxpierrjilj",
        locality: "Sultan Nagar",
        areaName: "City Centre",
        costForTwo: "₹300 for two",
        cuisines: ["Biryani", "Chinese", "Indian", "Tandoor", "Kebabs"],
        avgRating: 4.1,
        parentId: "28426",
        avgRatingString: "4.1",
        totalRatingsString: "9.6K+",
        sla: {
          deliveryTime: 52,
          lastMileTravel: 7.5,
          serviceability: "SERVICEABLE",
          slaString: "50-60 mins",
          lastMileTravelString: "7.5 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 22:45:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "70% OFF",
          subHeader: "UPTO ₹140",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/ak-food-court-sultan-nagar-city-centre-rest105852",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "97934",
        name: "Domino's Pizza",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/14/bbd9048c-6934-45c7-ae8e-324130cdc5a5_97934.JPG",
        locality: "City Centre",
        areaName: "Bokaro Locality",
        costForTwo: "₹400 for two",
        cuisines: ["Pizzas", "Italian", "Pastas", "Desserts"],
        avgRating: 4.4,
        parentId: "2456",
        avgRatingString: "4.4",
        totalRatingsString: "6.0K+",
        sla: {
          deliveryTime: 25,
          lastMileTravel: 5,
          serviceability: "SERVICEABLE",
          slaString: "20-25 mins",
          lastMileTravelString: "5.0 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 23:59:00",
          opened: true,
        },
        badges: {
          textExtendedBadges: [
            {
              iconId: "Ratnesh_Badges/free%20del%20icon.png",
              shortDescription: "Free Delivery",
              fontColor: "#7E808C",
            },
          ],
        },
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {
              badgeObject: [
                {
                  attributes: {
                    description: "",
                    fontColor: "#7E808C",
                    iconId: "Ratnesh_Badges/free%20del%20icon.png",
                    shortDescription: "Free Delivery",
                  },
                },
              ],
            },
          },
        },
        aggregatedDiscountInfoV3: {
          header: "ITEMS",
          subHeader: "AT ₹59",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/dominos-pizza-city-centre-bokaro-locality-rest97934",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "806699",
        name: "KFC",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2026/7/1/b223e684-a34d-40b2-862b-0994e12e6cca_806699.JPG",
        locality: "Bokaro Sadar",
        areaName: "City Centre",
        costForTwo: "₹400 for two",
        cuisines: ["Burgers", "Fast Food", "Rolls & Wraps"],
        avgRating: 4.3,
        parentId: "547",
        avgRatingString: "4.3",
        totalRatingsString: "3.0K+",
        sla: {
          deliveryTime: 29,
          lastMileTravel: 4.8,
          serviceability: "SERVICEABLE",
          slaString: "25-30 mins",
          lastMileTravelString: "4.8 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 23:59:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "50% OFF",
          discountTag: "FLAT DEAL",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/kfc-sadar-city-centre-rest806699",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "401864",
        name: "La Pino'z Pizza",
        cloudinaryImageId: "wqvhjjou83ifdmgvjbx4",
        locality: "City Centre",
        areaName: "Sector 4",
        costForTwo: "₹300 for two",
        cuisines: ["Pizzas", "Pastas", "Italian", "Desserts", "Beverages"],
        avgRating: 4.4,
        parentId: "4961",
        avgRatingString: "4.4",
        totalRatingsString: "3.5K+",
        sla: {
          deliveryTime: 33,
          lastMileTravel: 4.7,
          serviceability: "SERVICEABLE",
          slaString: "30-35 mins",
          lastMileTravelString: "4.7 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 23:00:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "ITEMS",
          subHeader: "AT ₹109",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/la-pinoz-pizza-city-centre-sector-4-rest401864",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "699421",
        name: "Wow! Momo",
        cloudinaryImageId:
          "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/25/0f71311d-daff-420c-81fd-9204217b3393_699421.JPG",
        locality: "Sector 3",
        areaName: "Bokaro Mall",
        costForTwo: "₹300 for two",
        cuisines: ["Momos", "Chinese", "fastfood", "Asian", "Beverages"],
        avgRating: 4.3,
        parentId: "1776",
        avgRatingString: "4.3",
        totalRatingsString: "1.3K+",
        sla: {
          deliveryTime: 36,
          lastMileTravel: 5.8,
          serviceability: "SERVICEABLE",
          slaString: "35-45 mins",
          lastMileTravelString: "5.8 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 23:59:00",
          opened: true,
        },
        badges: {
          imageBadges: [
            {
              imageId: "Rxawards/_CATEGORY-Chinese.png",
              description: "Top-rated for Chinese, based on user votes.",
            },
          ],
        },
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {
              badgeObject: [
                {
                  attributes: {
                    description: "Top-rated for Chinese, based on user votes.",
                    imageId: "Rxawards/_CATEGORY-Chinese.png",
                    theme: "",
                  },
                },
              ],
            },
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "70% OFF",
          subHeader: "UPTO ₹130",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/wow-momo-sector-3-bokaro-mall-rest699421",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "103771",
        name: "Hotel Ananda",
        cloudinaryImageId: "piiwkc4x6suhcawznoun",
        locality: "Sector-4",
        areaName: "City Center",
        costForTwo: "₹500 for two",
        cuisines: ["Biryani", "Chinese", "Indian", "Tandoor", "Kebabs"],
        avgRating: 4.3,
        parentId: "16897",
        avgRatingString: "4.3",
        totalRatingsString: "2.9K+",
        sla: {
          deliveryTime: 46,
          lastMileTravel: 5,
          serviceability: "SERVICEABLE",
          slaString: "45-55 mins",
          lastMileTravelString: "5.0 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 23:15:00",
          opened: true,
        },
        badges: {
          imageBadges: [
            {
              imageId: "Rxawards/_CATEGORY-Chinese.png",
              description: "Top-rated for Chinese, based on user votes.",
            },
          ],
        },
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {
              badgeObject: [
                {
                  attributes: {
                    description: "Top-rated for Chinese, based on user votes.",
                    imageId: "Rxawards/_CATEGORY-Chinese.png",
                    theme: "",
                  },
                },
              ],
            },
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "70% OFF",
          subHeader: "UPTO ₹130",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/hotel-ananda-sector-4-city-center-rest103771",
        type: "WEBLINK",
      },
    },
    {
      info: {
        id: "328952",
        name: "The Hungrella",
        cloudinaryImageId: "v2zvqea3g8pbb3afgxgq",
        locality: "City Centre",
        areaName: "City Center",
        costForTwo: "₹400 for two",
        cuisines: ["Chinese", "Biryani", "South Indian", "sandwich", "Momos"],
        avgRating: 4.2,
        parentId: "439962",
        avgRatingString: "4.2",
        totalRatingsString: "20K+",
        sla: {
          deliveryTime: 32,
          lastMileTravel: 3,
          serviceability: "SERVICEABLE",
          slaString: "30-40 mins",
          lastMileTravelString: "3.0 km",
          iconType: "ICON_TYPE_EMPTY",
        },
        availability: {
          nextCloseTime: "2026-07-03 23:45:00",
          opened: true,
        },
        badges: {},
        isOpen: true,
        type: "F",
        badgesV2: {
          entityBadges: {
            imageBased: {},
            textBased: {},
            textExtendedBadges: {},
          },
        },
        aggregatedDiscountInfoV3: {
          header: "60% OFF",
          subHeader: "UPTO ₹120",
        },
        differentiatedUi: {
          displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
          differentiatedUiMediaDetails: {
            lottie: {},
            video: {},
          },
        },
        reviewsSummary: {},
        displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
        restaurantOfferPresentationInfo: {},
        externalRatings: {
          aggregatedRating: {
            rating: "--",
          },
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      analytics: {
        context: "seo-data-17aa8b40-8118-4091-b4b4-2f5cdecc2ea8",
      },
      cta: {
        link: "https://www.swiggy.com/city/bokaro/the-hungrella-city-centre-city-center-rest328952",
        type: "WEBLINK",
      },
    },
];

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

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
      {/* Footer */}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);
