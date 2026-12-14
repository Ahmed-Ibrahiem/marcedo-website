import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";

const CheckoutItem = ({ data }) => {
  return (
    <div className="flex-between gap-5 w-full">
      <div className="flex-start gap-5 w-full">
        {/* Thumbnail with quantity badge */}
        <div className="relative flex-center shrink-0 w-15 h-15 md:w-18.75 md:h-18.75 border border-[#ccc] bg-white rounded-[10px]">
          <img
            src={optimizeCloudinaryUrl(data.thumbnail, 500)}
            alt=""
            loading="lazy"
            className="max-w-[90%] max-h-[90%]"
          />
          <div className="absolute -top-2.5 -right-2.5 flex-center w-5 h-5 md:w-6.25 md:h-6.25 rounded-[5px] bg-(--black-color) text-(--white-color) text-[10px] md:text-[13px]">
            {data.quantity}
          </div>
        </div>

        {/* Product name and variants */}
        <div className="flex-col-start gap-1 text-sm">
          <h1 className="text-sm font-normal line-clamp-1">{data.name}</h1>
          {data.variants &&
            Object.entries(data.variants.attributes).map(([key, value]) => {
              return (
                <p key={key}>
                  <strong>{key}</strong> : {value}
                </p>
              );
            })}
        </div>
      </div>

      {/* Price */}
      <div className="price flex-start gap-1.5">
        <p>{data.currency} </p>
        {Math.round(
          +data.quantity *
            (data.variants ? +data.variants.price : +data.current_price),
        )}
      </div>
    </div>
  );
};

export default CheckoutItem;
