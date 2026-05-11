function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {

  const variants = {
    primary:
      "bg-indigo-600 hover:bg-indigo-700 text-white",

    secondary:
      "bg-white border border-gray-200 hover:bg-gray-50 text-gray-900",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center
        px-5 py-3
        rounded-2xl
        font-medium
        text-sm
        transition-all
        focus:outline-none
        focus:ring-4
        focus:ring-indigo-100
        disabled:opacity-50
        disabled:pointer-events-none
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;