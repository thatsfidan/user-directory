const list = document.getElementById("users");
const msg = document.getElementById("msg");

export function showUsers(users, onNameClick) {
  list.innerHTML = "";

  for (const user of users) {
    const li = document.createElement("li");

    const name = document.createElement("span");
    name.textContent = user.name;
    name.classList.add("name");
    name.addEventListener("click", function () {
      onNameClick(user, li);
    });

    li.append(name, " - " + user.address.city);
    list.append(li);
  }
}

export function showPosts(li, posts) {
  hidePosts(li);

  const ul = document.createElement("ul");

  for (const post of posts) {
    const item = document.createElement("li");
    item.textContent = post.title;
    ul.append(item);
  }

  li.append(ul);
}

export function hidePosts(li) {
  const ul = li.querySelector("ul");
  if (ul) {
    ul.remove();
  }
}

export function showMessage(text) {
  msg.textContent = text;
}
