const jokes = [
      { setup: "Why don’t graveyards ever get overcrowded?", punchline: "Because people are dying to get in." },
      { setup: "Why don’t cannibals eat clowns?", punchline: "They taste funny." },
      { setup: "My grandfather has the heart of a lion...", punchline: "and a lifetime ban from the zoo." },
      { setup: "What’s the difference between a snowman and a snowwoman?", punchline: "Snowballs." },
      { setup: "Why don’t blind people skydive?", punchline: "Because it scares the dog." },
      { setup: "The man who invented autocorrect has died.", punchline: "Restaurant in peace." },
      { setup: "I’ll never forget my granddad’s last words:", punchline: "“Stop shaking the ladder!”" },
      { setup: "I used to have a handle on life,", punchline: "but it broke." },
      { setup: "Parallel lines have so much in common.", punchline: "It’s a shame they’ll never meet." },
      { setup: "My therapist says time heals all wounds...", punchline: "so I stabbed my watch." },
      { setup: "Why don’t coffins have Wi-Fi?", punchline: "Because people are dying to disconnect." },
      { setup: "What’s the best thing about being dead?", punchline: "You don’t have to pay taxes." },
      { setup: "Why did the skeleton go to the party alone?", punchline: "He had no body to go with him." },
      { setup: "My grandma’s last words before she kicked the bucket were:", punchline: "“Hey, how far do you think I can kick this bucket?”" },
      { setup: "I told my wife she should embrace her mistakes.", punchline: "She gave me a hug." },
      { setup: "Why do ghosts love elevators?", punchline: "Because it lifts their spirits." },
      { setup: "Why did the vampire read the newspaper?", punchline: "He heard it had great circulation." },
      { setup: "My granddad died because we couldn’t remember his blood type.", punchline: "He kept saying, “Be positive,” but it’s hard without him." },
      { setup: "Why do graveyards have fences?", punchline: "Because people are dying to get out." },
      { setup: "I started crying when my dad cut onions.", punchline: "Onions was a good dog." },
      { setup: "The doctor gave me one year to live, so I shot him.", punchline: "The judge gave me 20 years." },
      { setup: "Why did the cancer patient bring a pencil to chemo?", punchline: "To draw his own conclusions." },
      { setup: "My uncle’s final wish was to have his ashes pressed into a record.", punchline: "That’s his last album." },
      { setup: "Why don’t hospitals have good Wi-Fi?", punchline: "Because they don’t want patients to be cured too quickly." },
      { setup: "Why did the man put his money in the blender?", punchline: "He wanted liquid assets." },
      { setup: "I asked my surgeon if I could perform my own surgery.", punchline: "He said, “Suture self.”" },
      { setup: "A man walked into the ER with a steering wheel in his pants.", punchline: "The doctor said, “That looks like it’s driving you nuts.”" },
      { setup: "They say laughter is the best medicine.", punchline: "That’s why so many hospitals go bankrupt." },
      { setup: "I told my doctor I broke my arm in two places.", punchline: "He said, “Stop going to those places.”" },
      { setup: "Why don’t morticians ever get stressed?", punchline: "Because they deal with it in the graveyard shift." },
      { setup: "Why don’t orphans play baseball?", punchline: "They don’t know where home is." },
      { setup: "I have a step ladder.", punchline: "I never knew my real ladder." },
      { setup: "My parents raised me as an only child.", punchline: "which really annoyed my brother." },
      { setup: "Why did the kid cross the playground?", punchline: "To get to the other slide." },
      { setup: "My dad died when we couldn’t remember his blood type.", punchline: "He kept saying, “Be positive.”" },
      { setup: "My wife and I decided we don’t want children.", punchline: "We’ll tell them tomorrow." },
      { setup: "Why was the baby strawberry crying?", punchline: "Because his parents were in a jam." },
      { setup: "My son asked me to stop impersonating a flamingo.", punchline: "I had to put my foot down." },
      { setup: "Dark humor is like food.", punchline: "Not everyone gets it." },
      { setup: "My ex and I split up over religious differences.", punchline: "She thought she was God and I didn’t." },
      { setup: "What’s red and bad for your teeth?", punchline: "A brick." },
      { setup: "Why was the math book sad?", punchline: "It had too many problems." },
      { setup: "What did the cannibal say after eating a clown?", punchline: "“This tastes funny.”" },
      { setup: "What’s the worst combination?", punchline: "Alzheimer’s and diarrhea. You’re running, but you can’t remember where." },
      { setup: "Why did the picture go to jail?", punchline: "It was framed." },
      { setup: "What’s the hardest part about eating a vegetable?", punchline: "The wheelchair." },
      { setup: "What do you call someone who refuses to fart in public?", punchline: "A private tutor." },
      { setup: "Why don’t graveyards ever get Wi-Fi?", punchline: "Too many dead zones." },
      { setup: "What’s the opposite of irony?", punchline: "Wrinkly." },
      { setup: "Time flies like an arrow.", punchline: "Fruit flies like a banana." },
      { setup: "Why don’t executioners get holidays?", punchline: "They’re always booked solid." },
      { setup: "Why did the scarecrow win an award?", punchline: "He was outstanding in his field." },
      { setup: "My boss told me to have a good day...", punchline: "so I went home." },
      { setup: "Hard work never killed anyone...", punchline: "but why take the chance?" },
      { setup: "Why don’t grave diggers get stressed?", punchline: "They’re down to earth." },
      { setup: "My job is secure.", punchline: "Nobody else wants it." },
      { setup: "I told my boss three companies were after me, so I needed a raise.", punchline: "Turns out it was the electric, gas, and water companies." },
      { setup: "Why did the computer go to therapy?", punchline: "It had a hard drive." },
      { setup: "Why did the employee bring a ladder to work?", punchline: "To reach new heights." },
      { setup: "I quit my job at the helium factory.", punchline: "I won’t be spoken to in that tone." },
      { setup: "Why do couples go to the gym?", punchline: "Because they want their relationships to work out." },
      { setup: "My girlfriend left me because I’m too insecure.", punchline: "No wait, she’s back. She just went to the bathroom." },
      { setup: "My ex’s biggest fear is being alone.", punchline: "That’s why we broke up." },
      { setup: "Love is like a fart.", punchline: "If you have to force it, it’s probably crap." },
      { setup: "Why do women always date tall men?", punchline: "Because they’re looking for something long-term." },
      { setup: "Marriage is just texting each other “Do we need anything from the store?”", punchline: "until one of you dies." },
      { setup: "I asked my wife what she wanted for Christmas.", punchline: "She said, “Nothing would make me happier than a diamond necklace.” So I bought her nothing." },
      { setup: "Why do men find it difficult to make eye contact?", punchline: "Because breasts don’t have eyes." },
      { setup: "What’s the most common operation in a relationship?", punchline: "A removal." },
      { setup: "My girlfriend accused me of cheating.", punchline: "I told her she was starting to sound just like my wife." },
      { setup: "Give a man a match, and he’ll be warm for a minute.", punchline: "Set him on fire, and he’ll be warm for the rest of his life." },
      { setup: "Why don’t grave robbers get caught?", punchline: "Because they dig their own escape routes." },
      { setup: "The inventor of throat lozenges died last week.", punchline: "There was no coffin at his funeral." },
      { setup: "People say money talks.", punchline: "Mine just says goodbye." },
      { setup: "Why do we never see hippos hiding in trees?", punchline: "Because they’re really good at it." },
      { setup: "I wish I could donate my body to science fiction.", punchline: "It would be a novel contribution." },
      { setup: "You don’t need a parachute to skydive.", punchline: "You only need one if you want to skydive twice." },
      { setup: "If you think nobody cares whether you’re alive,", punchline: "try missing a couple of payments." },
      { setup: "Why don’t graveyards ever go out of business?", punchline: "Because death is recession-proof." },
      { setup: "Some relationships are like fat people running.", punchline: "They don’t work out." },
      { setup: "Today is a terrible day to be my liver.", punchline: "It’s had a rough life." },
      { setup: "My suicide note just says:", punchline: "“BRB.”" },
      { setup: "Life is a sexually transmitted disease", punchline: "with a 100 percent fatality rate." },
      { setup: "I bought a coffin for my phone.", punchline: "It keeps dying." },
      { setup: "What do we call an IT guy’s suicide note?", punchline: "A suicide script." },
      { setup: "Why don’t murderers ever win at hide-and-seek?", punchline: "Because good luck hiding a body." },
      { setup: "My friend tried to annoy me with bird puns,", punchline: "but I soon realized that toucan play that game." },
      { setup: "What’s black, white, and red all over?", punchline: "Sunday’s newspaper... and maybe a zebra in a blender." },
      { setup: "I plan to live forever.", punchline: "So far, so good." },
      { setup: "Why did Mozart kill all his chickens?", punchline: "Because when he asked them their favorite composer, they all said, “Bach, Bach, Bach.”" },
      { setup: "Why was the leper hockey game canceled?", punchline: "Because there was a face off in the corner." },
      { setup: "Why don’t graveyards ever need security?", punchline: "Because ghosts patrol for free." },
      { setup: "What is worse than finding a worm in your apple?", punchline: "Finding half a worm." },
      { setup: "I’m on a whiskey diet.", punchline: "I’ve lost three days already." },
      { setup: "Why did the zombie break up with his girlfriend?", punchline: "She just didn’t have enough brains." },
      { setup: "Why was the suicide bomber so bad at math?", punchline: "He kept blowing up his problems." },
      { setup: "What’s the difference between dark humor and a wheelchair?", punchline: "Not everyone gets it." },
      { setup: "My favorite exercise is a cross between a lunge and a crunch.", punchline: "I call it lunch." },
      { setup: "Death is like Wi-Fi.", punchline: "Everyone is connected eventually." },
      { setup: "If at first you don’t succeed...", punchline: "then skydiving isn’t for you." }
    ];

const els = {
  setup: document.getElementById("setup"),
  punchline: document.getElementById("punchline"),
  revealBtn: document.getElementById("revealBtn"),
  nextBtn: document.getElementById("nextBtn"),
  drawerToggle: document.getElementById("drawerToggle"),
  drawer: document.getElementById("drawer"),
  categorySelect: document.getElementById("categorySelect"),
  bleakOnly: document.getElementById("bleakOnly"),
  tagUrlOut: document.getElementById("tagUrlOut"),
  copyTagUrl: document.getElementById("copyTagUrl"),
  counter: document.getElementById("counter"),
  remaining: document.getElementById("remaining"),
  toast: document.getElementById("toast")
};

const params = new URLSearchParams(location.search);
let state = {
  cat: params.get("cat") || "all",
  bleak: params.get("bleak") === "1",
  index: -1,
  revealed: false,
  seen: 0,
  deck: []
};

let toastTimer;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 1800);
}

function animate(el) {
  el.classList.remove("fade-in");
  void el.offsetWidth;
  el.classList.add("fade-in");
}

function pool() {
  return JOKES
    .map((j, i) => ({ ...j, i }))
    .filter(j => (state.cat === "all" || j.cat === state.cat) && (!state.bleak || j.bleak));
}

function refillDeck() {
  const list = pool().map(j => j.i);
  for (let i = list.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [list[i], list[k]] = [list[k], list[i]];
  }
  state.deck = list;
}

function syncTagUrl() {
  const url = new URL(location.href);
  url.searchParams.delete("j");
  if (state.cat === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", state.cat);
  if (!state.bleak) url.searchParams.delete("bleak"); else url.searchParams.set("bleak", "1");
  if (state.index >= 0) url.searchParams.set("j", String(state.index));
  els.tagUrlOut.value = url.toString();
}

function renderJoke(idx) {
  const joke = JOKES[idx] || JOKES[0];
  state.index = JOKES.indexOf(joke);
  state.revealed = false;
  els.setup.textContent = joke.setup;
  els.punchline.textContent = "";
  els.punchline.className = "hidden";
  els.revealBtn.disabled = false;
  els.revealBtn.textContent = "Reveal punchline";
  animate(els.setup);
  updateFooter();
  syncTagUrl();
}

function nextJoke() {
  const list = pool();
  if (!list.length) {
    els.setup.textContent = "No jokes match those filters.";
    els.punchline.className = "hidden";
    els.revealBtn.disabled = true;
    return;
  }
  if (!state.deck.length) refillDeck();
  let candidate = state.deck.pop();
  if (list.length > 1 && candidate === state.index) {
    candidate = state.deck.length ? state.deck.pop() : list[0].i;
  }
  renderJoke(candidate);
}

function revealPunchline() {
  if (state.revealed || state.index < 0) return;
  els.punchline.textContent = JOKES[state.index].punchline;
  els.punchline.className = "";
  animate(els.punchline);
  state.revealed = true;
  state.seen += 1;
  els.revealBtn.disabled = true;
  els.revealBtn.textContent = "Revealed";
  updateFooter();
}

function updateFooter() {
  const count = pool().length;
  els.counter.textContent = `${state.seen} revealed`;
  els.remaining.textContent = `${count} in vault`;
}

els.revealBtn.addEventListener("click", revealPunchline);
els.nextBtn.addEventListener("click", nextJoke);
els.drawerToggle.addEventListener("click", () => {
  const open = els.drawer.classList.toggle("hidden") === false;
  els.drawerToggle.setAttribute("aria-expanded", String(open));
});
els.categorySelect.addEventListener("change", e => {
  state.cat = e.target.value;
  refillDeck();
  nextJoke();
});
els.bleakOnly.addEventListener("change", e => {
  state.bleak = e.target.checked;
  refillDeck();
  nextJoke();
});
els.copyTagUrl.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(els.tagUrlOut.value);
    showToast("Tag URL copied");
  } catch {
    els.tagUrlOut.select();
    showToast("Select & copy URL");
  }
});

els.categorySelect.value = state.cat;
els.bleakOnly.checked = state.bleak;
refillDeck();

const pinned = Number(params.get("j"));
if (Number.isInteger(pinned) && pinned >= 0 && pinned < JOKES.length) {
  renderJoke(pinned);
} else {
  nextJoke();
}
