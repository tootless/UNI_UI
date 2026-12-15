// first, second picked cards
let card1 = null;
let card2 = null;
let score = 0;
// state variable for when the board is refreshing, working, etc
let locked = false;

// names of pictures that code will use (16 pics, max 32 cards)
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
// picture_names indices
let indices = [];

// prep for creation by randomising picture positions
function randomisePositions(){
    // based on level, create indices array from first 12 or first 16 pics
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
}

// create new random picture cards from template in html
function createBoard(){
    const card_template = document.querySelector("#card-template");
    const card_container = document.querySelector("#card-container");

    card_container.classList.add(`level-${level}`);

    for(let i = 0; i < card_amount; i++){
        const clone = card_template.cloneNode(true);

        clone.removeAttribute("id");

        // store picture index in dataset attr
        clone.dataset.id = indices[i];

        // make everything question mark
        let img = clone.querySelector(".card-pic")
        img.src = `../assets/qmark.jpg`;
        
        // add click event
        clone.querySelector(".card-btn").addEventListener("click", flipPicture);

        card_container.appendChild(clone);
    }

    card_template.remove();
}

// USED AS EVENT
// flips chosen card
function flipPicture() {

    if (locked) return;

    // find closest card
    const card = this.closest(".card");

    // check if matched or already flipped
    if (card.classList.contains("matched")) return;
    if (card === card1) return;

    const pictureIndex = card.dataset.id;
    const img = card.querySelector(".card-pic");

    // reveal picture
    img.src = `../assets/${picture_names[pictureIndex]}`;

    if (card1 === null) {
        card1 = card;
        return;
    }
    card2 = card;

    checkMatch();
}

function checkMatch(){
    // win check
    if(card1.dataset.id == card2.dataset.id){
        card1.classList.add("matched");
        card2.classList.add("matched");

        card1 = null;
        card2 = null;
        score++;
        document.querySelector("#score").textContent = score;
    }
    // lose check, flip cards back to question mark
    else{
        locked = true;
        setTimeout(resetCards, 700);
    }
}

// function for flipping unmatched cards back
function resetCards(){
    card1.querySelector(".card-pic").src = "../assets/qmark.jpg";
    card2.querySelector(".card-pic").src = "../assets/qmark.jpg";

    //unlock
    card1 = null;
    card2 = null;
    locked = false;
}

randomisePositions();
createBoard();