function showMenu(sectionId, button) {
  console.log("Clicked:", sectionId);

  const menus = document.querySelectorAll(".menu-list");
  const buttons = document.querySelectorAll(".tab-btn");
  const placeholder = document.getElementById("menu-placeholder");

  menus.forEach(function(menu) {
    menu.classList.remove("active-menu");
  });

  buttons.forEach(function(btn) {
    btn.classList.remove("active");
  });

  const selectedMenu = document.getElementById(sectionId);

  if (selectedMenu) {
    selectedMenu.classList.add("active-menu");
  } else {
    console.log("No menu found with id:", sectionId);
  }

  if (placeholder) {
    placeholder.style.display = "none";
  }

  button.classList.add("active");
}