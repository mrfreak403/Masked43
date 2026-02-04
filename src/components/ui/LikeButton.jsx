function LikeButton({ onClick, children, color }) {
  const colorVariants = {
    indigo: "text-indigo-800 dark:text-indigo-400 ",
    rose: "text-rose-800 dark:text-rose-400 ",
  };

  const selectedColor = colorVariants[color] || colorVariants.indigo;
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1 cursor-pointer text-lg ${selectedColor}`}
    >
      {children}
    </button>
  );
}

export default LikeButton;
