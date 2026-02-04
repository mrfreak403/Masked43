import { HiOutlineLogout } from "react-icons/hi";
import IconButton from "../../components/ui/IconButton";
import { useLogout } from "../../hooks/useLogout";

function Logout() {
  const { logout, isLoading } = useLogout();

  return (
    <IconButton color={"rose"} disabled={isLoading} onClick={logout}>
      <HiOutlineLogout />
    </IconButton>
  );
}

export default Logout;
