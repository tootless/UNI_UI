// pictures that code will use (16 pics, max 32 cards)
const picture_names = [
    "peppercat.jpg",
    "applecat.jpg",
    "applecat1.jpg",
    "orangecat.jpg",
    "mangocat.jpg",
    "grapecat.jpg",
    "strawberrycat.jpg",
    "titanic.jpg",
    "kiwicat.jpg",
    "blueberrycat.jpg",
    "meowl.jpg",
    "breadcat.jpg",
    "eggplantcat.jpg",
    "peachcat.jpg",
    "cherrycat.jpg",
    "beercat.jpg"
]

// difficulty (amount of cards)
let level = 1;
const card_amount = (level === 1) ? 24 : 32;

// based on level, create indices array from first 12 or first 16 pics
let indices = [];

for (let i = 0; i < card_amount/2; i++) {
    indices.push(i);
}

// duplicate indices
indices = [...indices, ...indices];

// randomly swap indices between 0 and 11 or 0 and 15
for (let i = indices.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));

    //swap
    [indices[i], indices[j]] = [indices[j], indices[i]];
}

// create picture cards
const card_template = document.querySelector("#card-template");
const card_container = document.querySelector("#card-container");

card_container.classList.add(`level-${level}`);

for(let i = 0; i < card_amount-1; i++){
    const clone = card_template.cloneNode(true);

    clone.removeAttribute("id");

    let img = clone.querySelector(".card-pic");

    img.src = `../assets/${picture_names[indices[i]]}`;

    card_container.appendChild(clone);
}
card_template.querySelector(".card-pic").src = `../assets/${picture_names[indices[indices.length-1]]}`;
card_template.removeAttribute("id");
card_container.appendChild(card_template);

