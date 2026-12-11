import Our_banner from "../../components/ui/OurBanner";
import style from "./ShopPage.module.css";
import { Collections_grid } from "./components/CollectionsGrid";
import { useLayoutEffect } from "react";

const Shop_page = () => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className={style.shop_area}>
      <div className="container">
        <Our_banner
          page_data={{
            title: "Shop",
          }}
        />
        <Collections_grid />
      </div>
    </div>
  );
};

export default Shop_page;
