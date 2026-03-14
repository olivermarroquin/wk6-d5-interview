"use strict";

const outputEl = document.querySelector("#output");

async function getUsers() {
  try {
    const url = "https://jsonplaceholder.typicode.com/users";
    const res = await fetch(url);
    console.log(res);
    if (!res.ok) {
      throw new Error("Error fetching response");
    }
    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
  }
}
// getUsers();

function render(data) {
  const p = document.createElement("p");
  p.textContent = data[0].name;
  outputEl.appendChild(p);
}

async function main() {
  const data = await getUsers();
  render(data);
}

main();
