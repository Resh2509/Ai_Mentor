
import React from "react";

const ErrorState = ({
  title = "Something went wrong",
  message,
  onRetry,
  retryLabel = "Try again",
  variant = "full-page",
  secondaryActionLabel,
  onSecondaryAction,
  className = "",
}) => {
  const isCompact = variant === "compact";

  return (
    <section
      role="alert"
      className={`flex flex-col items-center justify-center px-4 text-center ${
        isCompact ? "py-8" : "min-h-[calc(100dvh-4rem)] py-12"
      } bg-white dark:bg-[#1A1A1A] ${className}`}
    >
      <div className="mb-4 rounded-full bg-red-100 p-4 dark:bg-red-900/30">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-red-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v3m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
          />
        </svg>
      </div>

      <h2 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white">
        {title}
      </h2>

      {message && (
        <p className="mb-6 max-w-md text-gray-600 dark:text-gray-400">
          {message}
        </p>
      )}

      {(onRetry || (secondaryActionLabel && onSecondaryAction)) && (
        <div className="flex flex-wrap justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-lg bg-[#ff6d34] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#ff6d34]/90 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
              {retryLabel}
            </button>
          )}

          {secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-700 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              {secondaryActionLabel}
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default ErrorState;
