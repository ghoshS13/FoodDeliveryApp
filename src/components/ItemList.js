import { CDN_URL2 } from "../utils/constants";
const ItemList = (listMenu) => {
  console.log(listMenu);
  return listMenu.list.map((menu) => (
    <div
      id="item-list-container"
      key={menu.card.info.id}
      className="my-2 flex justify-between p-4  border-b border-gray-400"
    >
      <div id="item-description" className="h-50 max-w-lg flex flex-col gap-4">
        <span className="font-Poppins font-bold">{menu.card.info.name}</span>
        <span className="font-Roboto font-semibold text-sm" id="item-price">
          ₹
          {menu.card.info.price
            ? menu.card.info.price / 100
            : menu.card.info.defaultPrice / 100}
        </span>
        <span className="font-medium text-xs">
          <i className="fa-solid fa-star text-green-700 font-medium"></i>
          {menu.card.info.ratings.aggregatedRating.rating}(
          {menu.card.info.ratings.aggregatedRating.ratingCount})
        </span>
        <p
          className="font-Poppins font-medium text-sm text-gray-500"
          id="item-description"
        >
          {menu.card.info.description === null
            ? ""
            : menu.card.info.description}
        </p>
      </div>
      {menu.card.info.imageId && (
        <div id="item-image-container" className="relative">
          <img
            src={
              menu.card.info.imageId === null
                ? ""
                : CDN_URL2 + menu.card.info.imageId
            }
            alt="card-image"
            className="w-40 h-35 object-cover rounded-lg "
          ></img>
          <div className="absolute bottom-10 left-8 ">
            <button
              type="button"
              className="bg-white p-1 w-25 text-green-600 font-bold font-Roboto rounded-xl shadow-md hover:-translate-y-1 hover:bg-gray-300 transition ease-in-out "
            >
              ADD
            </button>
          </div>
        </div>
      )}
    </div>
  ));
};

export default ItemList;
