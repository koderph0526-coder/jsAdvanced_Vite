import "./style.css";
import axios from "axios";

const view = document.querySelector("#app");

const API_KEY = import.meta.env.VITE_DOG_API_KEY;
const dogBreeds = await axios.get("https://api.thedogapi.com/v1/breeds", {
  headers: { "x-api-key": API_KEY },
});

//Fetching the element from html
const pageView = document.querySelector("#app");

const tempDog = async () => {
  const dogData = await dogBreeds.data;
  console.log(dogData);

  //Filter, to fecth only the breeds of interest.
  //realistic = dogs actually considered
  const realisticDog = ["", "", ""];
  const activeFilter = dogData.filter((dog) => realisticDog.includes(dog.name));
  //dream = wishful thinking
  const dreamDog = ["Akita", "Siberian Husky", "Alaskan Husky"];

  const dreamFilter = dogData.filter((dog) => dreamDog.includes(dog.name));

  //The container to place cards into a grid
  const realGrid = document.createElement("div");
  realGrid.className = "displayGrid";
  const dreamGrid = document.createElement("div");
  dreamGrid.className = "displayGrid";

  //The card elements for realistic dogs
  activeFilter.forEach((dog) => {
    const dogArticle = document.createElement("article");
    const dogTitle = document.createElement("h2");
    dogTitle.textContent = dog.name;
    const dogSubtitle = document.createElement("h3");
    dogSubtitle.textContent = dog.alt_names;
    const dogDescription = document.createElement("p");
    dogDescription.textContent = dog.description;
    const dogNote = document.createElement("p");
    //Add styling in css or inline css?
    dogNote.textContent = dog.temperament;
    const dogImg = document.createElement("img");
    dogImg.src = dog.image;
  });

  //The card elements for dream dogs
  dreamFilter.forEach((dog) => {
    const dogArticle = document.createElement("article");
    const dogTitle = document.createElement("h2");
    dogTitle.textContent = dog.name;
    const dogSubtitle = document.createElement("h3");
    dogSubtitle.textContent = dog.alt_names;
    // console.log(dogTitle);
    const dogDescription = document.createElement("p");
    dogDescription.textContent = dog.description;
    const dogNote = document.createElement("p");
    //Add styling in css or inline css?
    dogNote.textContent = dog.temperament;
    const dogImg = document.createElement("img");
    dogImg.src = dog.image.url;

    //Appending'
    dogArticle.append(dogTitle, dogSubtitle, dogDescription, dogImg, dogNote);
    // activeGrid.append(dogArticle);
    dreamGrid.append(dogArticle);
  });

  pageView.append(dreamGrid);
};

tempDog();

// const dogBreedsBox = document.createElement("div");
// dogBreedsBox.appendChild();
// view.append(dogBreedsBox);
// console.log(getDogBreeds);

//use create element and append to the view element created above

// setupCounter(document.querySelector("#counter"));
