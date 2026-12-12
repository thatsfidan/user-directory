import { getUsers } from "./api.js";
import { getPosts } from "./posts.js";
import { load, save } from "./storage.js";
import { showUsers, showPosts, hidePosts, showMessage } from "./ui.js";
import { filterUsers } from "./filter.js";

const search = document.getElementById("search");
const sort = document.getElementById("sort");

let users = [];

function render() {
  const result = filterUsers(users, search.value);

  if (sort.value === "name") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    result.sort((a, b) => a.address.city.localeCompare(b.address.city));
  }

  showUsers(result, togglePosts);
}

async function togglePosts(user, li) {
  if (li.querySelector("ul")) {
    hidePosts(li);
    return;
  }

  const key = "posts-" + user.id;
  let posts = load(key);

  if (!posts) {
    try {
      posts = await getPosts(user.id);
      save(key, posts);
    } catch (error) {
      showMessage(error.message);
      return;
    }
  }

  showPosts(li, posts);
}

async function start() {
  users = load("users");

  if (!users) {
    try {
      users = await getUsers();
      save("users", users);
    } catch (error) {
      users = [];
      showMessage(error.message);
    }
  }

  render();
}

search.addEventListener("input", render);
sort.addEventListener("change", render);

start();
