export async function getPosts(userId) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts?userId=" + userId);

  if (!response.ok) {
    throw new Error("Could not load posts");
  }

  return response.json();
}
