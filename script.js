// Featured Chinese cultural heritage data
const heritageItems = [
  {
    title: "Traditional Chinese Lacquer Art",
      teaser: "A traditional craft using layers of lacquer to create durable, decorative surfaces.",
    description:
      "Discover the beauty of natural lacquer, built through layers of traditional craftsmanship.",
    imageUrl: "images/大漆daqi.png",
    imageAlt: "Traditional Chinese lacquer art"
  },
  {
    title: "Eggshell Lacquer Art",
      teaser: "Delicate eggshell fragments create intricate textures and patterns.",
    description:
      "Explore delicate eggshell inlay and the intricate patterns created by traditional lacquer artisans.",
    imageUrl: "images/蛋壳漆eggshell-lacquer.png",
    imageAlt: "Traditional eggshell lacquer art"
  },
  {
    title: "Bamboo Filament Inlay",
      teaser: "Fine bamboo strands are woven into detailed decorative designs.",
    description:
      "Discover the delicate bamboo filaments arranged into intricate decorative patterns.",
    imageUrl: "images/竹丝扣瓷bamboo-porcelain.png",
    imageAlt: "Bamboo filament craftsmanship"
  },
    {
    title: "Traditional Woodwork",
        teaser: "Skilled woodworking transforms natural wood into functional and artistic objects.",
    description:
      "Explore traditional Chinese woodworking through intricate carving and skilled craftsmanship.",
imageUrl: "images/woodwork.png",
      imageAlt: "Traditional Chinese woodwork"
  },
    {
    title: "Cashmere Felt",
        teaser: "Soft cashmere fibers are shaped into warm, textured handmade pieces.",
    description:
      "Discover the traditional craft of transforming soft cashmere fibers into beautiful felted textiles.",
    imageUrl: "images/cashmere-felt.png",
    imageAlt: "Traditional cashmere felt craftsmanship"
  },
  {
    title: "Leather Weaving",
      teaser: "Leather strips are interlaced to create distinctive patterns and textures.",
    description:
      "Explore the art of weaving leather strips into intricate patterns and handcrafted objects.",
    imageUrl: "images/leather-weaving.png",
    imageAlt: "Traditional leather weaving craftsmanship"
  }
];

// Find the Featured Heritage container
const container = document.getElementById("heritage-grid");
const status = document.getElementById("heritage-status");
const searchInput = document.getElementById("heritage-search");

let searchText = "";

// openCardTitle: visitors need to know which craft details are currently open
let openCardTitle = null;
// matchesSearch: checks whether a heritage item matches the search text; returns true or false
function matchesSearch(item) {
  const text = (item.title + " " + item.description).toLowerCase();
  return text.includes(searchText.trim().toLowerCase());
}
// render: draws the heritage cards with only the open card's description showing, plus the status message
function render() {
  if (container) {
    if (status) {
  if (openCardTitle === null) {
    status.textContent = "Choose a tradition to explore.";
  } else {
    status.textContent = "Currently exploring: " + openCardTitle;
  }
}
    container.innerHTML = "";
    let shown = 0;

    heritageItems.forEach((item) => {
      if (!matchesSearch(item)) {
  return;
}
      
      shown++;
      
    // Create the card and its content
    const card = document.createElement("article");
    const title = document.createElement("h3");
      const teaser = document.createElement("p");
    const description = document.createElement("p");
   const link = document.createElement("button");
link.type = "button";
link.setAttribute("aria-expanded", "false");

    card.classList.add("heritage-card");

    // Set text content
    title.textContent = item.title;
      teaser.textContent = item.teaser;
teaser.className = "heritage-teaser";
    description.textContent = item.description;
    description.classList.add("is-hidden");
    link.textContent = "Learn More";
      if (openCardTitle === item.title) {
  description.classList.remove("is-hidden");
  link.textContent = "Show Less";
  link.setAttribute("aria-expanded", "true");
}
link.addEventListener("click", () => {
  if (openCardTitle === item.title) {
    openCardTitle = null;
  } else {
    openCardTitle = item.title;
  }

  render();
  
[...container.querySelectorAll(".heritage-card")].find((c) => c.querySelector("h3").textContent === item.title).querySelector("button").focus();});

    if (item.imageUrl) {
      const image = document.createElement("img");
      image.src = item.imageUrl;
      image.alt = item.imageAlt;
      image.classList.add("heritage-image");
      card.appendChild(image);
    }

    // Assemble the card
    card.appendChild(title);
      card.appendChild(teaser);
    card.appendChild(description);
    card.appendChild(link);

    // Add the completed card to the page
    container.appendChild(card);
    });

    if (shown === 0) {
  container.textContent = "No traditions found. Try another keyword.";
}
    if (status && searchText.trim() !== "") {
  status.textContent = shown === 0
    ? "No matching traditions."
    : "Showing " + shown + " matching traditions.";
}
  }
}

render();
if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    searchText = event.target.value;
    render();
  });
}
console.log("script.js is connected");
