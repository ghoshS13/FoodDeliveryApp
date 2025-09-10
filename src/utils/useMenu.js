import { useEffect, useState } from "react";
import { MENU_API } from "./constants";

const useMenu = (resid) => {
  useEffect(() => {
    fetchData();
  }, []);

  const [resMenu, setresMenu] = useState(null);

  const fetchData = async () => {
    const data = await fetch(MENU_API + resid);
    const jsonData = await data.json();
    setresMenu(jsonData);
  };

  return resMenu;
};

export default useMenu;
