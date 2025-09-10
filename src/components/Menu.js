import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useMenu from "../utils/useMenu";
import CatAccordian from "./categoryAccordian";

const Menu = () => {
  const { resid } = useParams();
  console.log(resid);
  const menuList = useMenu(resid); //use menu will return a State Variable

  if (menuList === null) return <Shimmer />;

  console.log(menuList);

  const { name, areaName, costForTwoMessage, cuisines, avgRating } =
    menuList?.data?.cards[2]?.card?.card?.info;

  const { itemCards } =
    menuList?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[4]?.card
      ?.card;

  console.log(menuList?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR);

  const categoryItems =
    menuList?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR;

  const filteredCategoryItems = categoryItems.cards.filter(
    (cat) =>
      cat.card?.card["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  );

  console.log(filteredCategoryItems);

  return (
    <div className="menu-page-body">
      <div id="menu-container" className="flex flex-col items-center">
        <header
          id="restaurant-header"
          className=" w-180 my-6 p-3 shadow-xl flex justify-between"
        >
          <div id="restaurant-info" className="flex flex-col leading-1">
            <h1 className="font-Poppins text-2xl font-extrabold ">{name}</h1>
            <p className="font-Poppins text-sm font-medium text-orange-500">
              {cuisines.join(",")}
            </p>
            <p className="font-Roboto text-sm font-medium text-gray-500">
              {areaName}
            </p>
          </div>
          <div
            id="restaurant-rating"
            className="h-full p-4 border flex flex-col gap-3 rounded-md items-start "
          >
            <div className="rating-value">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={30}
                height={30}
                viewBox="0 0 48 48"
              >
                <circle cx={24} cy={24} r={21} fill="#36f46f"></circle>
                <path
                  fill="#fff"
                  d="m24 11l3.9 7.9l8.7 1.3l-6.3 6.1l1.5 8.7l-7.8-4.1l-7.8 4.1l1.5-8.7l-6.3-6.1l8.7-1.3z"
                ></path>
              </svg>
              <h2 className="text-md font-Roboto font-medium text-md">
                {avgRating}
              </h2>
            </div>
            <div className="rating-count">
              <h3>10k ratings</h3>
            </div>
          </div>
        </header>

        <div id="delivery-info" className="w-100 flex justify-around mb-10">
          <div>
            {" "}
            <i className="fa-solid fa-motorcycle"></i>
            <span className="font-medium">10 MINS</span>
          </div>

          <span className="font-Roboto font-medium text-md">
            {costForTwoMessage}
          </span>
        </div>
        <div id="menu-caregories" className="flex flex-col gap-2">
          {filteredCategoryItems.map((category) => (
            <CatAccordian
              category={category?.card?.card}
              bg="blue"
              key={category?.card?.card?.categoryId}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
