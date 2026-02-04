import supabase from "../supabase";

export async function updateConfession({ id, data }) {
  const { data: updatedData, error } = await supabase
    .from("confessions")
    .update(data)
    .eq("id", id)
    .select();

  if (error) {
    console.error(error);
    throw new Error("Confession could not be updated");
  }

  return updatedData;
}

export async function getConfessions({ pageParam = 1 }) {
  let query = supabase.from("confessions").select("*");

  // Sorting
  query = query.order("created_at", { ascending: false });

  // Pagination
  const from = (pageParam - 1) * 10;
  const to = from + 10 - 1;
  query = query.range(from, to);

  const { data: confessions, error } = await query;

  if (error) {
    throw new Error(`can't fetch the confessions data . ${error.message}`);
  }

  return confessions;
}

export async function addConfession(data) {
  const { data: newConfession, error } = await supabase
    .from("confessions")
    .insert(data)
    .select();

  if (error) {
    console.error(error);
    throw new Error("Confession could not be submitted");
  }

  return newConfession;
}
