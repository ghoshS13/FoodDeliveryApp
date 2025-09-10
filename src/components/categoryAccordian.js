import { useState } from "react";
import ItemList from "./ItemList";
const CatAccordian = (data) => {
  const [showitems, setshowitems] = useState(false);
  console.log(data);
  const handleAccord = () => {
    console.log("clicked");
    setshowitems(!showitems);
  };
  return (
    <div className="w-200  font-Poppins text-lg font-bold">
      <div>
        <div className="flex justify-between">
          <span>
            {data.category.title} ({data.category.itemCards.length})
          </span>

          {showitems ? (
            <i className="fa-solid fa-angle-up" onClick={handleAccord}></i>
          ) : (
            <i className="fa-solid fa-angle-down" onClick={handleAccord}></i>
          )}
        </div>
        {showitems && <ItemList list={data.category.itemCards} />}
      </div>
    </div>
  );
};

export default CatAccordian;
