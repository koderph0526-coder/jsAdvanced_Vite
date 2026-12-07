import "./style.css";
import axios from "axios";

const view = document.querySelector("#app");

function getDogBreeds(url) {
  return axios.get("https://api.thedogapi.com/v1/breeds/");
}
console.log(getDogBreeds);

// const dogBreedsBox = document.createElement("div");
// dogBreedsBox.appendChild();
// view.append(dogBreedsBox);
// console.log(getDogBreeds);

//use create element and append to the view element created above

setupCounter(document.querySelector("#counter"));
