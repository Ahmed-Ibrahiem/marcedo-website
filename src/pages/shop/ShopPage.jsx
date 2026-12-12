import Our_banner from "@/components/ui/OurBanner";
import { CollectionsGrid } from "@/features/shop/CollectionsGrid";
import { useLayoutEffect } from "react";

const ShopPage = () => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div>
      <div className="container">
        <Our_banner
          page_data={{
            title: "Shop",
          }}
        />
        <CollectionsGrid />
      </div>
    </div>
  );
};

export default ShopPage;
