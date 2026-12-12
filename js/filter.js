export function filterUsers(users, text) {
  const search = text.trim().toLowerCase();
  return users.filter((user) => user.name.toLowerCase().includes(search));
}
