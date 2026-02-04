import supabase from "../supabase";

export async function getProfile(id) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);

  return data;
}

async function getProfiles() {
  let { data: profiles, error } = await supabase.from("profiles").select("*");

  if (error) {
    throw new Error(`can't fetch data : ${error.message}`);
  }

  return profiles;
}

export default getProfiles;
