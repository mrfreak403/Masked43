import { IoMdAdd } from "react-icons/io";

function AddButton(props) {
  return (
    <button
      className="bg-indigo-700 text-white text-center text-xl sm:text-2xl cursor-pointer p-3 rounded-full fixed bottom-12 sm:bottom-14 right-3 dark:bg-indigo-600 dark:hover:bg-indigo-700"
      {...props}
    >
      <IoMdAdd />
    </button>
  );
}

export default AddButton;
