document.addEventListener("DOMContentLoaded", () => {
      if (window.innerWidth < 800) {
        document.getElementById("home-background").src =
            "https://ik.imagekit.io/qvbmi5bdp/Mobile-Background";
      }
    });

    function updateHomeBackground() {
       const image = document.getElementById("home-background");

       if (window.innerWidth < 800) {
          image.src = "https://ik.imagekit.io/qvbmi5bdp/Mobile-Background";
       } else {
          image.src = "https://ik.imagekit.io/qvbmi5bdp/background-1.png?updatedAt=1782948541949";
       }
    }

updateHomeBackground();
window.addEventListener("resize", updateHomeBackground);