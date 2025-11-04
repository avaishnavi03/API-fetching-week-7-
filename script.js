const btn = document.getElementById("dogBtn");
const box = document.getElementById("dogContainer");
const error = document.getElementById("error");

btn.onclick = function () {
  error.textContent = "";

  fetch("https://dog.ceo/api/breeds/image/random")
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
     box.innerHTML = "<img src=" + data.message + ">";
    
    })
    .catch(function (error) {
      error.textContent = "Unable to load the dog img";
    });
};
