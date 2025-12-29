fetch("https://ipapi.co/country/")
  .then((response) => response.text())
  .then((country) => {
    if (country.trim() !== "US") {
      document.querySelectorAll(".financing-module").forEach((el) => {
        el.style.display = "none";
      });
    }
  })
  .catch(() => {
    document.querySelectorAll(".financing-module").forEach((el) => {
      el.style.display = "none";
    });
  });