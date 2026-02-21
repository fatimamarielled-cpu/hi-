// ==========================
// ELEMENTS
// ==========================
const typingElement = document.getElementById("typing");
const nextBtn = document.getElementById("nextBtn");

const choiceButtons = document.getElementById("choiceButtons");
const choiceA = document.getElementById("choiceA");
const choiceB = document.getElementById("choiceB");

const sceneImage = document.getElementById("sceneImage");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const genreChecklist = document.getElementById("genreChecklist");
const confirmGenres = document.getElementById("confirmGenres");

// ==========================
// INITIAL STATE
// ==========================
choiceButtons.style.display = "none";
popup.style.display = "none";
genreChecklist.style.display = "none";
nextBtn.style.display = "none";

// ==========================
// STORY TEXTS
// ==========================
const texts = [
  "HAIII PO GOOD AFTERNOON/EVENING MY AYA!!\nidk when my future self sent this to u help",
  "hehe ang cool nito diba 😎😎 this took like way longer than i expected",
  "this was supposed to be a belated valentines day celebration\nbut i thought id wait until i asked you",
  "sooooooooo......", 
  "Will you go on an (online) date with me?",
  "YAYYYY im so glad u picked yes\ni was starting to get worried baka magno ka.",
  "soooo like i know ur indecisive when it comes to picking movies",
  "so i prepared some options w summaries based on the genres u pick:P",
  "oke pili ka na po pls",
  "YAYYYYYYYYYYYY\nthank you po aya for saying yes and picking<3 sana magenjoy ka ahuhuhu\nlove, pinakamaganda at pinakamatangkad (arie)"
];

// ==========================
// IMAGES
// ==========================
const images = [
  "cat.jpg",
  "rose.jpg",
  "tomato.jpg",
  "bag.jpg",
  "angry.jpg",
  "crying.jpg",
  "yay.jpg"
];

// ==========================
// OPTION B TEXT CHANGES
// ==========================
const optionBTexts = [
  "NO",
  "????",
  "Hello bat ka nagno",
  "ayaw mo n ba sakin:(((",
  "WTF DO U HATE ME",
  "hindi na'ko natutuwa.",
  "parang sinasaksak moko FYI!!",
  "wala no choice ka.",
  "STOP PRESSING THIS",
  "oy:(",
];

// ==========================
// MOVIE DATABASE (WITH YOUR SUMMARIES)
// ==========================
const moviesByGenre = {
  romance: [
    { title: "10 Things I Hate About You", summary: "A guy is paid to woo a rebellious girl, enemies to lovers" },
    { title: "Flipped", summary: "Two childhood neighbors experience first love from different perspectives." },
    { title: "Notting Hill", summary: "A bookstore owner falls in love with a famous actress." },
    { title: "When Harry Met Sally", summary: "Two people discuss whether men and women can js stay friends, then they meet again 10 yrs later" },
    { title: "The Half of It", summary: "A guy asks a girl to write love letters for the girl he likes, not knowing she likes the girl too" },
    { title: "Love, Rosie", summary: "Childhood friends w/ long-hidden feelings struggle with timing, love, and missed chances." },
    { title: "Billie & Emma", summary: "(wlw) Two college roommates slowly develop feelings for each other." },
    { title: "My Perfect You", summary: "Heartbroken and unemployed man finds comfort in a resort owned by a bright woman" },
    { title: "I Love Lizzy", summary: "Young seminarian falls in love w a tour guide, conflicted between love and his commitment to priesthood" }
  ],

  horror: [
    { title: "The Conjuring Franchise", summary: "Paranormal investigators face terrifying supernatural cases." },
    { title: "Shake, Rattle & Roll", summary: "Filipino horror anthology rooted in folklore." },
    { title: "The Exorcist", summary: "Demonic possession" },
    { title: "Heart Eyes", summary: "Masked killer returns every valentines to slaughter couples." },
    { title: "Jennifer's Body", summary: "A possessed teen lures boys and eats them (implied yuri?)" },
    { title: "Feng Shui", summary: "A cursed mirror brings death to its owners." },
    { title: "The Road", summary: "An unsolved case is reopened after teens go missing on a road where murders took place 12 yrs ago" }
  ],

  mystery: [
    { title: "Friday the 13th", summary: "A masked killer stalks a cursed summer camp" },
    { title: "Halloween", summary: "Michael Myers terrorizes a small town" },
    { title: "Unfriended", summary: "A deadly haunting unfolds through a video call, like watching a screen recording" },
    { title: "Knives Out 3", summary: "A detective uncovers secrets after a suspicious death" }
  ],

  fantasy: [
    { title: "Enchanted", summary: "A fairy-tale princess lands in modern New York" },
    { title: "Alice in Wonderland", summary: "A girl enters a magical and bizarre world." },
    { title: "Wicked", summary: "The untold story of the witches of Oz (yuri!!!)" },
    { title: "Maleficent", summary: "The origin story of a misunderstood villain" }
  ],

  animated: [
    { title: "Ponyo", summary: "A magical fish-girl longs to become human" },
    { title: "Raya and the Last Dragon", summary: "A warrior searches for the last dragon and missing gem pieces to save her land" },
    { title: "Whisper of the Heart", summary: "A coming-of-age story about love, books, and discovering purpose" },
    { title: "The Book of Life", summary: "A love triangle guided by gods, childhood friends to lovers" }
  ]
};

// ==========================
// STATE
// ==========================
let textIndex = 0;
let charIndex = 0;
let optionAScale = 1;
let optionBClicks = 0;
let showPopupAfterOptionA = false;

// ==========================
// IMAGE CHANGE
// ==========================
function changeImage(index) {
  sceneImage.src = images[index];
}

// ==========================
// TYPING EFFECT
// ==========================
function typeEffect() {
  const text = texts[textIndex];

  if (charIndex < text.length) {
    typingElement.textContent += text.charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 70);
  } else {
    if (textIndex < 4) {
      nextBtn.style.display = "block";
    } 
    else if (textIndex === 4) {
      nextBtn.style.display = "none";
      choiceButtons.style.display = "flex";

      // reset option states
      optionAScale = 1;
      optionBClicks = 0;
      choiceA.style.transform = "scale(1)";
      choiceB.textContent = optionBTexts[0];
    } 
    else {
      nextBtn.style.display = "block";
    }

    if (text === "oke pili ka na po pls") {
      nextBtn.style.display = "none";
      genreChecklist.style.display = "block";
    }

    if (textIndex === texts.length - 1) {
      nextBtn.style.display = "none";
    }
  }
}

// ==========================
// NEXT BUTTON
// ==========================
nextBtn.onclick = () => {

  if (textIndex === texts.length - 2) {
    typingElement.textContent = "";
    typingElement.classList.add("closing");

    sceneImage.style.display = "block";
    sceneImage.classList.add("closing");
    sceneImage.src = "apple.jpg";

    charIndex = 0;
    textIndex++;
    typeEffect();
    return;
  }

  if (showPopupAfterOptionA) {
    popup.style.display = "flex";
    showPopupAfterOptionA = false;
    return;
  }

  nextBtn.style.display = "none";
  typingElement.textContent = "";
  charIndex = 0;
  textIndex++;

  if (textIndex === 4) changeImage(1);
  typeEffect();
};

// ==========================
// OPTION A
// ==========================
choiceA.onclick = () => {
  choiceButtons.style.display = "none";
  changeImage(6);

  typingElement.textContent = "";
  charIndex = 0;
  textIndex = 5;

  showPopupAfterOptionA = true;
  typeEffect();
};

// ==========================
// OPTION B (TEXT + IMAGE + GROWTH)
// ==========================
choiceB.onclick = () => {
  optionBClicks++;

  optionAScale += 0.15;
  choiceA.style.transform = `scale(${optionAScale})`;

  const txtIndex = Math.min(optionBClicks, optionBTexts.length - 1);
  choiceB.textContent = optionBTexts[txtIndex];

  const imgIndex = Math.min(2 + optionBClicks, images.length - 2);
  changeImage(imgIndex);
};

// ==========================
// POPUP CLOSE
// ==========================
closePopup.onclick = () => {
  popup.style.display = "none";
  sceneImage.style.display = "none";

  typingElement.textContent = "";
  charIndex = 0;
  textIndex = 6;
  typeEffect();
};

// ==========================
// GENRE CONFIRM → MOVIE SELECTION
// ==========================
confirmGenres.onclick = () => {
  const checked = document.querySelectorAll("#genreChecklist input:checked");
  if (!checked.length) return alert("Please select at least one genre.");

  genreChecklist.style.display = "none";
  typingElement.innerHTML =
    "<strong>SELECT ONE MOVIE PER GENRE:</strong><br><br>";

  checked.forEach(box => {
    const genre = box.value;

    typingElement.innerHTML += `
      <div class="movie-group">
        <div class="genre-title">${genre.toUpperCase()}</div>
    `;

    moviesByGenre[genre].forEach(movie => {
      typingElement.innerHTML += `
        <div class="movie-option">
          <input type="radio" name="${genre}" value="${movie.title}">
          <div>
            <span>${movie.title}</span>
            <div class="movie-summary">${movie.summary}</div>
          </div>
        </div>
      `;
    });

    typingElement.innerHTML += "</div>";
  });

  typingElement.innerHTML += `<button id="finalConfirm">FINAL CONFIRM</button>`;
  document.getElementById("finalConfirm").onclick = showSummary;
};

// ==========================
// SUMMARY
// ==========================
function showSummary() {
  const selected = document.querySelectorAll('input[type="radio"]:checked');
  if (!selected.length) return alert("Pick one movie per genre.");

  typingElement.innerHTML = "<strong>YOUR FINAL PICKS:</strong><br><br>";

  selected.forEach(s => {
    typingElement.innerHTML += `${s.name.toUpperCase()} → ${s.value}<br>`;
  });

  nextBtn.style.display = "block";
}

// ==========================
// START
// ==========================
changeImage(0);
typeEffect();