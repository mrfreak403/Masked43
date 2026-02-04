export async function updateComment({ id, data }) {
  const { data: updatedData, error } = await supabase
    .from("comments")
    .update(data)
    .eq("id", id)
    .select();

  if (error) {
    console.error(error);
    throw new Error("Comment could not be updated");
  }

  return updatedData;
}
import supabase from "../supabase";

export async function getComments(confessionId) {
  let { data: comments, error } = await supabase
    .from("comments")
    .select("*")
    .eq("confession_id", confessionId);

  if (error) {
    throw new Error(`can't fetch the comments data`);
  }

  return comments;
}

export async function addComment(data) {
  const { data: newComment, error } = await supabase
    .from("comments")
    .insert(data)
    .select();

  if (error) {
    console.error(error);
    throw new Error("Comment could not be submitted");
  }

  return newComment;
}
