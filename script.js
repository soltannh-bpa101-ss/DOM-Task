
let form = document.createElement("form");
form.classList.add("form");

let input = document.createElement("input");
input.classList.add("input");
input.type = "text";
input.placeholder = "Add new task";

let submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.textContent = "Add";

form.append(input, submitBtn);
let ul = document.createElement("ul");
ul.classList.add("list-wrapper");

document.body.append(form, ul);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  
  if (input.value.trim() === "") {
      alert("Please enter a task!"); 
            return; 
  }
  
  let listItem = document.createElement("li");
  listItem.classList.add("list-item");
  listItem.style.display = "flex"; 
  listItem.style.gap = "10px";
  listItem.style.marginBottom = "10px";
  let content = document.createElement("p");
  content.classList.add("content");
  content.textContent = input.value;
  let buttons = document.createElement("div");
  buttons.classList.add("buttons");
  let btnDone = document.createElement("button");
  btnDone.classList.add("btn-done");
  btnDone.textContent = "✔️ ";
  let btnRemove = document.createElement("button");
  btnRemove.classList.add("btn-remove");
  btnRemove.textContent = "❌ ";
  btnDone.addEventListener("click", function() {
      if (content.style.textDecoration === "line-through") {
          content.style.textDecoration = "none";
      } else {
          content.style.textDecoration = "line-through";
      }
  });

  btnRemove.addEventListener("click", function() {
      listItem.remove();
  });
  buttons.append(btnDone, btnRemove);
  listItem.append(content, buttons);
  ul.append(listItem);

  input.value = "";
});