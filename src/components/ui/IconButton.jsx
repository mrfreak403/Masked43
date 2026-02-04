function IconButton({ children, onClick, color = "indigo" }) {
  const colorVariants = {
    indigo:
      "text-indigo-800 hover:bg-indigo-100 dark:text-indigo-400 dark:hover:bg-indigo-700",
    rose: "text-rose-800 hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-700",
  };

  const selectedColor = colorVariants[color];
  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-full cursor-pointer ${selectedColor} sm:text-lg`}
    >
      {children}
    </button>
  );
}

export default IconButton;
