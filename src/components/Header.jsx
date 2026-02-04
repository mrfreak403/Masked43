import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import IconButton from "./ui/IconButton";
import { GiDualityMask } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../store/theme/themeSlice";
import { useEffect } from "react";
import { Link } from "react-router";
import Logout from "../features/authentication/Logout";
import { useUser } from "../hooks/useUser";

function Header() {
  const dispatch = useDispatch();
  const { mode } = useSelector((state) => state.theme);
  const { isAuthenticated } = useUser();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
  }, [mode]);

  return (
    <div className="w-full p-2 flex items-center justify-between bg-zinc-100 fixed top-0 left-0 dark:bg-zinc-800">
      <Link
        to={"/"}
        className="logo text-lg font-semibold uppercase text-indigo-700 flex items-center gap-0.5 dark:text-indigo-500"
      >
        <span>
          <GiDualityMask />
        </span>
        <span>Masked-43</span>
      </Link>
      <div className="flex items-center justify-end">
        <IconButton color={"indigo"} onClick={() => dispatch(toggleTheme())}>
          {mode === "light" ? <HiOutlineMoon /> : <HiOutlineSun />}
        </IconButton>
        {isAuthenticated && <Logout />}
      </div>
    </div>
  );
}

export default Header;
