$(document).ready(function () {
  const $menuToggle = $("#menuToggle");
  const $navMenu = $("#navMenu");

  $menuToggle.on("click", function () {
    $navMenu.toggleClass("active");
  });

  $navMenu.find("a").on("click", function () {
    $navMenu.removeClass("active");
  });
});
