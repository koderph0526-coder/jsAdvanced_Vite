import "./style.css";
import axios from "axios";

const view = document.querySelector("#app");

const API_KEY = import.meta.env.VITE_DOG_API_KEY;
const dogBreeds = await axios.get("https://api.thedogapi.com/v1/breeds", {
  headers: { "x-api-key": API_KEY },
});

const tempDog = async (id, name) => {
  const dogData = await dogBreeds.data;
  console.log(dogData);

  //The container to place cards into a grid
  const grid = document.createElement("div");
  //The card elements
  const dogArticle = document.createElement("article");
  const dogTitle = document.createElement("h2");
  dogTitle.textContent = dogData.name;
  console.log(dogTitle);
  const dogDescription = document.createElement("p");
  const dogNote = document.createElement("p");
  const dogImg = document.createElement("img");

  //Fetching the element from html
  const pageView = document.querySelector("#app");

  //Appending'
  dogArticle.append(dogTitle);
  grid.append(dogArticle);

  pageView.append(grid);
};

tempDog();

// const dogBreedsBox = document.createElement("div");
// dogBreedsBox.appendChild();
// view.append(dogBreedsBox);
// console.log(getDogBreeds);

//use create element and append to the view element created above

// setupCounter(document.querySelector("#counter"));
