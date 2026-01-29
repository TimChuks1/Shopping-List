const formItem = document.querySelector("form");
const inputItem = document.querySelector(".enter");
const itemList = document.querySelector(".items");
const clearBtn = document.querySelector(".clear");

// Adding items to the lists via the form

function addItem(e) {
    e.preventDefault();
    
    const newItem = inputItem.value;
    
    if (newItem === "") {
        alert("Please add an item");
    } else {
        console.log("Item successfully added")
    }
  const li = document.createElement("li");
  li.appendChild(document.createTextNode(newItem));

  const btn = createBtn("delete");
  li.appendChild(btn);

    itemList.appendChild(li);
}

function createBtn(classes) {
  const btn = document.createElement("button");
  btn.className = classes;
  const icon = createIcon("fa-solid fa-xmark");
  btn.appendChild(icon);

  return btn;
}

function createIcon(classes) {
  const icon = document.createElement("i");
  icon.className = classes;

  return icon;
}

// Remove items from list by clicking the "X"
function removeItem(e) {
    if (e.target.parentElement.classList.contains("delete")) {
        e.target.parentElement.parentElement.remove();
        console.log("Item successfully removed");
    }
}

// Clear all items with "clear all" button
function clearAll() {
    while (itemList.firstChild) {
        itemList.removeChild(itemList.firstChild)
    }
}



formItem.addEventListener("submit", addItem);
itemList.addEventListener("click", removeItem);
clearBtn.addEventListener("click", clearAll);
