import Our_banner from "../../components/ui/our-banner/OurBanner";
import style from "./ShopPage.module.css";
import Bubbles from "../../components/ui/bubbles/Bubbles";
import { Collections_grid } from "./components/CollectionsGrid";
import { useLayoutEffect } from "react";
import PaginationProvider from "../../context/PaginationProvider";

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
        <PaginationProvider>
          <Collections_grid />
          <Bubbles />
        </PaginationProvider>
      </div>
    </div>
  );
};

export default Shop_page;
