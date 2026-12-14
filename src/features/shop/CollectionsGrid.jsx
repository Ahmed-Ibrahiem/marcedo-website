import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { motion } from "framer-motion";
import { RiArrowRightUpLongLine } from "react-icons/ri";
import ErrorPage from "@/components/ui/ErrorPage";
import { FaBoxOpen } from "react-icons/fa6";
import { getAllCategories } from "@/features/products-listing/services/CategoriesServices";
import LoadingScreen from "@/components/ui/loading/LoadingScreen";
import PaginationBtns from "@/components/ui/PaginationBtns";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";

export const CollectionsGrid = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [displayData, setDisplayData] = useState([]);

  // State to store all collections data
  const [all_collections, set_all_collections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  // Ref used to prevent multiple API calls (simulate componentDidMount behavior)
  const is_render_done = useRef(false);

  // Fetch collections data once when the component mounts
  useEffect(() => {
    // Prevent re-running the effect on re-renders
    if (is_render_done.current) return;

    is_render_done.current = true;

    // Async function to fetch data from API
    const get_data = async () => {
      setLoading(true);
      try {
        const data = await getAllCategories();

        // Check if request is successful
        if (data) {
          // Update state with fetched data
          set_all_collections(data);
        }
      } catch (error) {
        console.log(error);
        setIsError(true);
      } finally {
        setLoading(false);
      }
    };
    // Call the async function
    get_data();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (isError) return <ErrorPage />;

  if (all_collections?.length === 0) {
    return (
      <div className="w-full py-20 px-5 flex-center-col gap-8">
        <div className="flex-center-col">
          <FaBoxOpen className="text-orange text-8xl!" />
          <h2 className="text-4xl font-semibold">Oops...!</h2>
        </div>
        <p className="text-lg text-gray">Something Went Wrong</p>
        <Link
          className="px-5 py-2.5 rounded-sm text-white! bg-orange border-2 border-orange hover:bg-transparent hover:text-orange! font-semibold"
          to={"/home"}
        >
          Go Back Home
        </Link>
      </div>
    );
  }

  if (all_collections.length > 0) {
    return (
      <>
        <motion.div className="grid grid-cols-[repeat(auto-fill,minmax(30.33%,1fr))] max-[768px]:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-10 mt-12.5 mb-7.5 w-full">
          {/* Render collections only if display data exists */}
          {displayData &&
            displayData.map((data) => {
              return (
                <motion.div
                  initial={{ opacity: 0, y: -30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.3, once: true }}
                  key={data.id}
                  className="group/card"
                >
                  <Link
                    to={`/shop/${data.slug}`}
                    className="relative flex-center-col aspect-square rounded-[5px] bg-(--gray-light-color) cursor-pointer"
                  >
                    {/* Image skeleton (shown until the image loads) */}
                    {!imageLoaded && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/5 h-3/5">
                        <Skeleton height="100%" width="100%" />
                      </div>
                    )}

                    {/* Collection image */}
                    <div className="flex-center w-3/5 h-3/5">
                      <img
                        loading="lazy"
                        className={`relative max-w-full max-h-full object-contain transition-all duration-500! ease-out group-hover/card:scale-115 ${
                          imageLoaded ? "opacity-100" : "opacity-0"
                        }`}
                        onLoad={() => setImageLoaded(true)}
                        src={optimizeCloudinaryUrl(data.icon, 500)}
                        alt={`This Image Of ${data.name}`}
                      />
                    </div>

                    {/* Collection title (fades out on hover) */}
                    <span className="absolute bottom-12.5 max-[768px]:bottom-7.5 m-auto px-8.75 py-2.5 rounded-lg bg-(--white-color) text-(--black-color) text-lg max-[768px]:text-base transition-opacity duration-400! ease-out group-hover/card:opacity-0">
                      {data.name}
                    </span>

                    {/* Action button (appears on hover) */}
                    <button className="action absolute m-auto flex-center w-12.5 h-12.5 rounded-full border-none outline-none bg-white opacity-0 scale-0 transition-all duration-400! ease-out group-hover/card:opacity-100 group-hover/card:scale-100 hover:bg-(--three-color) hover:text-white!">
                      <RiArrowRightUpLongLine size={25} />
                    </button>
                  </Link>
                </motion.div>
              );
            })}
        </motion.div>

        <PaginationBtns
          setDisplayProducts={setDisplayData}
          sortedProducts={all_collections}
          defaultRowsNumber={9}
        />
      </>
    );
  }
};

export default React.memo(CollectionsGrid);
