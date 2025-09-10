import RestaurantCard, { PromotedCard } from "./Restaurant";
import resList from "../utils/mockData";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
const Body = () => {
  const [listRes, setlistRes] = useState([]);
  const PromotedRes = PromotedCard(RestaurantCard);

  //whenever state variable updates React triggers a reconciliation cycle(re-renders the component)
  console.log("body rendered");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.406498&lng=78.47724389999999&collection=80475&tags=&sortBy=&filters=&type=rcv2&offset=0&page_type=null"
    );
    const jsonData = await data.json();
    console.log(jsonData);
    const [zero, one, ...rest] = jsonData?.data?.cards;
    setlistRes(rest);
  };
  //conditonal rendering
  return listRes.length === 0 ? (
    <Shimmer />
  ) : (
    <div id="body" className="py-2 px-30 ">
      <div>
        <button
          id="top-rated"
          className="bg-white text-sm font-bold font-Roboto p-2 mx-2 rounded-2xl shadow-sm"
          onClick={() => {
            setlistRes(
              listRes.filter((res) => res.card.card.info.avgRating > 4)
            );
          }}
        >
          {" "}
          <i className="fa-solid fa-filter"></i>
          <span>Top rated</span>
        </button>
      </div>
      <div id="res-contaner" className="flex  justify-around flex-wrap  mt-2">
        {listRes.map((restaurant) => (
          <Link
            to={"/restaurant/" + restaurant.card.card.info.id}
            key={restaurant.card.card.info.id}
          >
            {restaurant.card.card.info.promoted ? (
              <PromotedRes resData={restaurant} />
            ) : (
              <RestaurantCard resData={restaurant} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
