const menuBtn = document.getElementById("menuBtn");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categories = document.querySelectorAll(".category");
const videoCards = document.querySelectorAll(".video-card");
const noResults = document.getElementById("noResults");
const sidebar = document.getElementById("sidebar");

// SIDEBAR TOGGLE
menuBtn.addEventListener("click", () => {
 const currentClass = sidebar.getAttribute("data-open");

  if (currentClass == "true") {
    sidebar.setAttribute("data-open", false);
  } else {
    sidebar.setAttribute("data-open", true);
  }
});

// CATEGORY FILTER
categories.forEach(button => {
    button.addEventListener("click", () => {

        categories.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedCategory = button.dataset.category;

        filterVideos(searchInput.value, selectedCategory);
    });
});

// SIDE LINK CLICK
document.querySelectorAll(".side-link[data-category]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const categoryButton = document.querySelector(
            `.category[data-category="${link.dataset.category}"]`
        );
        categoryButton.click();
    });
});

// VIDEO SHORTCUTS
const video = document.getElementById("myVideo");

  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "f") {
      if (!document.fullscreenElement) {
        event.preventDefault();
        video.requestFullscreen();
      } else {
        event.preventDefault();
        document.exitFullscreen();
      }
    }
    else if (event.key === ' ') {
        event.preventDefault();
        video.paused ? video.play() : video.pause();
        }
    else if (event.key === 'ArrowRight') {
        event.preventDefault();
        video.currentTime += 5;
    }
    else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        video.currentTime -= 5;
    }
  });