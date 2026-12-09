import { Link, useNavigate } from "react-router-dom";
import {
  FiAlertTriangle,
  FiRefreshCw,
  FiHome,
  FiArrowLeft,
} from "react-icons/fi";

const ErrorPage = ({
  statusCode = "500",
  title = "Something Went Wrong",
  message = "An unexpected error occurred while loading this page. Please try again or return to the home page.",
  errorDetails = null,
  onRetry = null,
  homeTo = "/",
  homeLabel = "Back to Home",
  showBackButton = true,
}) => {
  const navigate = useNavigate();

  const handleRetry = () => {
    if (typeof onRetry === "function") {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <section className="min-h-[75vh] w-full flex-center px-4 py-12 bg-bg">
      <div className="w-full max-w-xl space-y-3.5 bg-white border border-border rounded-sm shadow-sm p-6 sm:p-10 text-center">
        {/* Error Badge & Icon */}
        <div className="mx-auto mb-5 w-16 h-16 rounded-sm bg-orange-lite border border-orange flex-center text-orange">
          <FiAlertTriangle className="w-8 h-8" />
        </div>

        <span className="inline-block px-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-orange-lite text-orange border border-orange/50">
          Error {statusCode}
        </span>

        {/* Title & Description */}
        <h1 className="text-2xl sm:text-3xl font-bold text-black-lite ">
          {title}
        </h1>

        <p className="text-sm sm:text-base my-8 text-gray leading-relaxed max-w-md mx-auto ">
          {message}
        </p>

        {/* Optional Technical Error Details (useful in dev or debugging) */}
        {errorDetails && (
          <div className="mb-6 text-left bg-gray-50 border border-gray-200 rounded-lg p-3.5 overflow-x-auto">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
              Error Details
            </p>
            <pre className="text-xs text-gray font-mono whitespace-pre-wrap wrap-break-word">
              {typeof errorDetails === "string"
                ? errorDetails
                : errorDetails?.message ||
                  JSON.stringify(errorDetails, null, 2)}
            </pre>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex-center-col gap-3">
          <div className="flex-center flex-wrap gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm text-sm font-medium border border-orange bg-orange text-white hover:bg-transparent hover:text-orange transition-colors cursor-pointer"
            >
              <FiRefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>

            <Link
              to={homeTo}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm text-sm font-medium bg-white text-gray border border-border hover:bg-gray-light transition-colors"
            >
              <FiHome className="w-4 h-4" />
              <span>{homeLabel}</span>
            </Link>
          </div>

          {showBackButton && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>Go Back</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;
