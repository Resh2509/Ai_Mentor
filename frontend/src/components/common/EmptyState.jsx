
import React from "react";

const EmptyState = ({
  title = "Nothing here yet",
  description,
  message,
  actionLabel,
  onAction,
  variant = "full-page",
  className = "",
}) => {
  const content = description || message;
  const isCompact = variant === "compact";

  return (
    <section
      className={`flex w-full flex-col items-center justify-center text-center px-4 ${
        isCompact
          ? "py-8"
          : "min-h-[calc(100dvh-4rem)] py-12"
      } ${className}`}
      aria-labelledby="empty-state-title"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/20">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7 text-blue-500 dark:text-blue-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2h7m7-7H4m12-7v4M8 4v4m9 11l2 2 4-4"
          />
        </svg>
      </div>

      <h2
        id="empty-state-title"
        className="mb-2 text-lg font-semibold text-gray-800 dark:text-white"
      >
        {title}
      </h2>

      {content && (
        <p className="mb-5 max-w-md text-sm text-gray-600 dark:text-gray-400">
          {content}
        </p>
      )}

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="rounded-lg bg-[#3867D6] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#2f59bd] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {actionLabel}
        </button>
      )}
    </section>
  );
};

export default EmptyState;
