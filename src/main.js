import "./style.css";
import axios from "axios";

const view = document.querySelector("#app");

const API_KEY = import.meta.env.VITE_DOG_API_KEY;
const DogBreeds = await axios.get("https://api.thedogapi.com/v1/breeds", {
  headers: {
    "x-api-key": API_KEY,
  },
});
console.log(DogBreeds.data);

// const dogBreedsBox = document.createElement("div");
// dogBreedsBox.appendChild();
// view.append(dogBreedsBox);
// console.log(getDogBreeds);

//use create element and append to the view element created above

// setupCounter(document.querySelector("#counter"));
