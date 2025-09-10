import { CDN_URL, LOGO_URL } from "../utils/constants";
const RestaurantCard = ({
  resData: {
    card: {
      card: {
        info: { name, cloudinaryImageId, cuisines, costForTwo, avgRating },
      },
    },
  },
}) => {
  return (
    <div
      className=" w-70 h-80 px-2  bg-white truncate hover:scale-95"
      id="restaurant-card"
    >
      <div
        id="card-image-container"
        className=" flex relative rounded-lg overflow-x-hidden"
      >
        <img
          className="h-40 w-full object-cover"
          src={CDN_URL + cloudinaryImageId}
          alt="card image"
        />
        <div
          className="absolute bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent w-full p-2 text-xl font-Poppins font-bold text-white"
          id="price-for-two"
        >
          <span className="font-Roboto font-extrabold text-gray-100">
            {" "}
            {costForTwo}
          </span>
        </div>
      </div>
      <div id="card-info" className="flex flex-col gap-1.5 flex-wrap ">
        <h3 id="restaurant-name" className="text-xl font-bold font-Roboto">
          {name}
        </h3>
        <p
          id="cuisine"
          className="text-sm font-medium font-Roboto text-gray-600"
        >
          {cuisines.join(",")}
        </p>
        <div id="id-details">
          <div id="rating-time" className="flex gap-1.5 ">
            <i
              className="fa-solid fa-star h-5 w-5 bg-green-700 text-white text-xm font-medium p-0.5 rounded-full"
              id="rating-icon"
            ></i>
            <span className="font-medium font-Poppins">{avgRating}</span>
            <span className="font-semibold font-Poppins">30-35 Mins</span>
          </div>
        </div>
      </div>
    </div>
  );
};

//Higher order component
//Input - RestaurantCard ==> RestaurantCardPromoted

export const PromotedCard = (RestaurantCard) => {
  return (props) => {
    return (
      <div
        className="flex relative rounded-lg overflow-x-hidden"
        id="card-image-container"
      >
        <label
          id="promoted-label"
          className="absolute top-0 left-2 bg-gradient-to-t from-black/80 to-transparent w-20 p-2 text-sm font-Poppins font-bold text-white z-1"
        >
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
