import { useQuery } from "@tanstack/react-query";
import getProfiles from "../services/apiProfiles";

function UseProfiles() {
  const { data: profiles, error } = useQuery({
    queryKey: ["profiles"],
    queryFn: async () => getProfiles(),
    staleTime: 60,
  });

  return { profiles, error };
}

export default UseProfiles;
