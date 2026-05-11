function Input({ label, className = "", ...props }) {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}

      <input
        className={`
          w-full
          rounded-2xl
          border border-gray-200
          bg-white
          px-4 py-3
          text-sm
          text-gray-900
          outline-none
          transition-all
          placeholder:text-gray-400
          focus:border-indigo-400
          focus:ring-4
          focus:ring-indigo-100
          ${className}
        `}
        {...props}
      />
    </div>
  );
}

export default Input;