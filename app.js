const jokes = [
  { setup: "Why don’t graveyards ever get overcrowded?", punchline: "Because people are dying to get in.", cat: "death", bleak: false },
  { setup: "Why don’t cannibals eat clowns?", punchline: "They taste funny.", cat: "wordplay", bleak: false },
  { setup: "My grandfather has the heart of a lion...", punchline: "and a lifetime ban from the zoo.", cat: "family", bleak: false },
  { setup: "What’s the difference between a snowman and a snowwoman?", punchline: "Snowballs.", cat: "wordplay", bleak: false },
  { setup: "Why don’t blind people skydive?", punchline: "Because it scares the dog.", cat: "bleak", bleak: true },
  { setup: "The man who invented autocorrect has died.", punchline: "Restaurant in peace.", cat: "wordplay", bleak: false },
  { setup: "I’ll never forget my granddad’s last words:", punchline: "“Stop shaking the ladder!”", cat: "death", bleak: true },
  { setup: "I used to have a handle on life,", punchline: "but it broke.", cat: "bleak", bleak: true },
  { setup: "Parallel lines have so much in common.", punchline: "It’s a shame they’ll never meet.", cat: "wordplay", bleak: false },
  { setup: "My therapist says time heals all wounds...", punchline: "so I stabbed my watch.", cat: "medical", bleak: true },
  { setup: "Why don’t coffins have Wi-Fi?", punchline: "Because people are dying to disconnect.", cat: "death", bleak: false },
  { setup: "What’s the best thing about being dead?", punchline: "You don’t have to pay taxes.", cat: "death", bleak: false },
  { setup: "Why did the skeleton go to the party alone?", punchline: "He had no body to go with him.", cat: "death", bleak: false },
  { setup: "My grandma’s last words before she kicked the bucket were:", punchline: "“Hey, how far do you think I can kick this bucket?”", cat: "death", bleak: false },
  { setup: "I told my wife she should embrace her mistakes.", punchline: "She gave me a hug.", cat: "relationships", bleak: false },
  { setup: "Why do ghosts love elevators?", punchline: "Because it lifts their spirits.", cat: "death", bleak: false },
  { setup: "Why did the vampire read the newspaper?", punchline: "He heard it had great circulation.", cat: "wordplay", bleak: false },
  { setup: "My granddad died because we couldn’t remember his blood type.", punchline: "He kept saying, “Be positive,” but it’s hard without him.", cat: "family", bleak: true },
  { setup: "Why do graveyards have fences?", punchline: "Because people are dying to get out.", cat: "death", bleak: false },
  { setup: "I started crying when my dad cut onions.", punchline: "Onions was a good dog.", cat: "family", bleak: true },
  { setup: "The doctor gave me one year to live, so I shot him.", punchline: "The judge gave me 20 years.", cat: "medical", bleak: true },
  { setup: "Why did the cancer patient bring a pencil to chemo?", punchline: "To draw his own conclusions.", cat: "medical", bleak: true },
  { setup: "My uncle’s final wish was to have his ashes pressed into a record.", punchline: "That’s his last album.", cat: "death", bleak: false },
  { setup: "Why don’t hospitals have good Wi-Fi?", punchline: "Because they don’t want patients to be cured too quickly.", cat: "medical", bleak: false },
  { setup: "Why did the man put his money in the blender?", punchline: "He wanted liquid assets.", cat: "wordplay", bleak: false },
  { setup: "I asked my surgeon if I could perform my own surgery.", punchline: "He said, “Suture self.”", cat: "medical", bleak: false },
  { setup: "A man walked into the ER with a steering wheel in his pants.", punchline: "The doctor said, “That looks like it’s driving you nuts.”", cat: "medical", bleak: false },
  { setup: "They say laughter is the best medicine.", punchline: "That’s why so many hospitals go bankrupt.", cat: "medical", bleak: true },
  { setup: "I told my doctor I broke my arm in two places.", punchline: "He said, “Stop going to those places.”", cat: "medical", bleak: false },
  { setup: "Why don’t morticians ever get stressed?", punchline: "Because they deal with it in the graveyard shift.", cat: "work", bleak: false },
  { setup: "Why don’t orphans play baseball?", punchline: "They don’t know where home is.", cat: "family", bleak: true },
  { setup: "I have a step ladder.", punchline: "I never knew my real ladder.", cat: "family", bleak: false },
  { setup: "My parents raised me as an only child.", punchline: "which really annoyed my brother.", cat: "family", bleak: false },
  { setup: "Why did the kid cross the playground?", punchline: "To get to the other slide.", cat: "wordplay", bleak: false },
  { setup: "My dad died when we couldn’t remember his blood type.", punchline: "He kept saying, “Be positive.”", cat: "family", bleak: true },
  { setup: "My wife and I decided we don’t want children.", punchline: "We’ll tell them tomorrow.", cat: "family", bleak: true },
  { setup: "Why was the baby strawberry crying?", punchline: "Because his parents were in a jam.", cat: "wordplay", bleak: false },
  { setup: "My son asked me to stop impersonating a flamingo.", punchline: "I had to put my foot down.", cat: "family", bleak: false },
  { setup: "Dark humor is like food.", punchline: "Not everyone gets it.", cat: "bleak", bleak: true },
  { setup: "My ex and I split up over religious differences.", punchline: "She thought she was God and I didn’t.", cat: "relationships", bleak: false },
  { setup: "What’s red and bad for your teeth?", punchline: "A brick.", cat: "wordplay", bleak: false },
  { setup: "Why was the math book sad?", punchline: "It had too many problems.", cat: "wordplay", bleak: false },
  { setup: "What did the cannibal say after eating a clown?", punchline: "“This tastes funny.”", cat: "wordplay", bleak: false },
  { setup: "What’s the worst combination?", punchline: "Alzheimer’s and diarrhea. You’re running, but you can’t remember where.", cat: "medical", bleak: true },
  { setup: "Why did the picture go to jail?", punchline: "It was framed.", cat: "wordplay", bleak: false },
  { setup: "What’s the hardest part about eating a vegetable?", punchline: "The wheelchair.", cat: "medical", bleak: true },
  { setup: "What do you call someone who refuses to fart in public?", punchline: "A private tutor.", cat: "wordplay", bleak: false },
  { setup: "Why don’t graveyards ever get Wi-Fi?", punchline: "Too many dead zones.", cat: "death", bleak: false },
  { setup: "What’s the opposite of irony?", punchline: "Wrinkly.", cat: "wordplay", bleak: false },
  { setup: "Time flies like an arrow.", punchline: "Fruit flies like a banana.", cat: "wordplay", bleak: false },
  { setup: "Why don’t executioners get holidays?", punchline: "They’re always booked solid.", cat: "work", bleak: true },
  { setup: "Why did the scarecrow win an award?", punchline: "He was outstanding in his field.", cat: "wordplay", bleak: false },
  { setup: "My boss told me to have a good day...", punchline: "so I went home.", cat: "work", bleak: false },
  { setup: "Hard work never killed anyone...", punchline: "but why take the chance?", cat: "work", bleak: false },
  { setup: "Why don’t grave diggers get stressed?", punchline: "They’re down to earth.", cat: "work", bleak: false },
  { setup: "My job is secure.", punchline: "Nobody else wants it.", cat: "work", bleak: false },
  { setup: "I told my boss three companies were after me, so I needed a raise.", punchline: "Turns out it was the electric, gas, and water companies.", cat: "work", bleak: false },
  { setup: "Why did the computer go to therapy?", punchline: "It had a hard drive.", cat: "wordplay", bleak: false },
  { setup: "Why did the employee bring a ladder to work?", punchline: "To reach new heights.", cat: "work", bleak: false },
  { setup: "I quit my job at the helium factory.", punchline: "I won’t be spoken to in that tone.", cat: "work", bleak: false },
  { setup: "Why do couples go to the gym?", punchline: "Because they want their relationships to work out.", cat: "relationships", bleak: false },
  { setup: "My girlfriend left me because I’m too insecure.", punchline: "No wait, she’s back. She just went to the bathroom.", cat: "relationships", bleak: false },
  { setup: "My ex’s biggest fear is being alone.", punchline: "That’s why we broke up.", cat: "relationships", bleak: false },
  { setup: "Love is like a fart.", punchline: "If you have to force it, it’s probably crap.", cat: "relationships", bleak: false },
  { setup: "Why do women always date tall men?", punchline: "Because they’re looking for something long-term.", cat: "relationships", bleak: false },
  { setup: "Marriage is just texting each other “Do we need anything from the store?”", punchline: "until one of you dies.", cat: "relationships", bleak: true },
  { setup: "I asked my wife what she wanted for Christmas.", punchline: "She said, “Nothing would make me happier than a diamond necklace.” So I bought her nothing.", cat: "relationships", bleak: false },
  { setup: "Why do men find it difficult to make eye contact?", punchline: "Because breasts don’t have eyes.", cat: "relationships", bleak: false },
  { setup: "What’s the most common operation in a relationship?", punchline: "A removal.", cat: "relationships", bleak: false },
  { setup: "My girlfriend accused me of cheating.", punchline: "I told her she was starting to sound just like my wife.", cat: "relationships", bleak: false },
  { setup: "Give a man a match, and he’ll be warm for a minute.", punchline: "Set him on fire, and he’ll be warm for the rest of his life.", cat: "bleak", bleak: true },
  { setup: "Why don’t grave robbers get caught?", punchline: "Because they dig their own escape routes.", cat: "death", bleak: false },
  { setup: "The inventor of throat lozenges died last week.", punchline: "There was no coffin at his funeral.", cat: "death", bleak: false },
  { setup: "People say money talks.", punchline: "Mine just says goodbye.", cat: "bleak", bleak: false },
  { setup: "Why do we never see hippos hiding in trees?", punchline: "Because they’re really good at it.", cat: "wordplay", bleak: false },
  { setup: "I wish I could donate my body to science fiction.", punchline: "It would be a novel contribution.", cat: "wordplay", bleak: false },
  { setup: "You don’t need a parachute to skydive.", punchline: "You only need one if you want to skydive twice.", cat: "bleak", bleak: true },
  { setup: "If you think nobody cares whether you’re alive,", punchline: "try missing a couple of payments.", cat: "bleak", bleak: true },
  { setup: "Why don’t graveyards ever go out of business?", punchline: "Because death is recession-proof.", cat: "death", bleak: false },
  { setup: "Some relationships are like fat people running.", punchline: "They don’t work out.", cat: "relationships", bleak: true },
  { setup: "Today is a terrible day to be my liver.", punchline: "It’s had a rough life.", cat: "medical", bleak: false },
  { setup: "My suicide note just says:", punchline: "“BRB.”", cat: "bleak", bleak: true },
  { setup: "Life is a sexually transmitted disease", punchline: "with a 100 percent fatality rate.", cat: "bleak", bleak: true },
  { setup: "I bought a coffin for my phone.", punchline: "It keeps dying.", cat: "death", bleak: false },
  { setup: "What do we call an IT guy’s suicide note?", punchline: "A suicide script.", cat: "bleak", bleak: true },
  { setup: "Why don’t murderers ever win at hide-and-seek?", punchline: "Because good luck hiding a body.", cat: "bleak", bleak: true },
  { setup: "My friend tried to annoy me with bird puns,", punchline: "but I soon realized that toucan play that game.", cat: "wordplay", bleak: false },
  { setup: "What’s black, white, and red all over?", punchline: "Sunday’s newspaper... and maybe a zebra in a blender.", cat: "bleak", bleak: true },
  { setup: "I plan to live forever.", punchline: "So far, so good.", cat: "bleak", bleak: false },
  { setup: "Why did Mozart kill all his chickens?", punchline: "Because when he asked them their favorite composer, they all said, “Bach, Bach, Bach.”", cat: "wordplay", bleak: true },
  { setup: "Why was the leper hockey game canceled?", punchline: "Because there was a face off in the corner.", cat: "medical", bleak: true },
  { setup: "Why don’t graveyards ever need security?", punchline: "Because ghosts patrol for free.", cat: "death", bleak: false },
  { setup: "What is worse than finding a worm in your apple?", punchline: "Finding half a worm.", cat: "wordplay", bleak: false },
  { setup: "I’m on a whiskey diet.", punchline: "I’ve lost three days already.", cat: "medical", bleak: false },
  { setup: "Why did the zombie break up with his girlfriend?", punchline: "She just didn’t have enough brains.", cat: "death", bleak: false },
  { setup: "Why was the suicide bomber so bad at math?", punchline: "He kept blowing up his problems.", cat: "bleak", bleak: true },
  { setup: "What’s the difference between dark humor and a wheelchair?", punchline: "Not everyone gets it.", cat: "bleak", bleak: true },
  { setup: "My favorite exercise is a cross between a lunge and a crunch.", punchline: "I call it lunch.", cat: "wordplay", bleak: false },
  { setup: "Death is like Wi-Fi.", punchline: "Everyone is connected eventually.", cat: "death", bleak: false },
  { setup: "If at first you don’t succeed...", punchline: "then skydiving isn’t for you.", cat: "bleak", bleak: true }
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
  if (!els.toast) return;
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 1800);
}

function animate(el) {
  if (!el) return;
  el.classList.remove("fade-in");
  void el.offsetWidth;
  el.classList.add("fade-in");
}

function pool() {
  if (!Array.isArray(jokes)) return [];
  return jokes
    .map((j, i) => ({
      ...j,
      cat: j.cat || "all",
      bleak: Boolean(j.bleak),
      i
    }))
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
  if (!els.tagUrlOut) return;
  const url = new URL(location.href);
  url.searchParams.delete("j");
  if (state.cat === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", state.cat);
  if (!state.bleak) url.searchParams.delete("bleak"); else url.searchParams.set("bleak", "1");
  if (state.index >= 0) url.searchParams.set("j", String(state.index));
  els.tagUrlOut.value = url.toString();
}

function renderJoke(idx) {
  const joke = jokes[idx] || jokes[0];
  if (!joke) return;
  state.index = jokes.indexOf(joke);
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
    updateFooter();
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
  if (state.revealed || state.index < 0 || !jokes[state.index]) return;
  els.punchline.textContent = jokes[state.index].punchline;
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

if (!Array.isArray(jokes) || jokes.length === 0) {
  els.setup.textContent = "Vault failed to load.";
  els.revealBtn.disabled = true;
  els.nextBtn.disabled = true;
} else {
  els.revealBtn.addEventListener("click", revealPunchline);
  els.nextBtn.addEventListener("click", nextJoke);
  els.drawerToggle?.addEventListener("click", () => {
    const open = els.drawer.classList.toggle("hidden") === false;
    els.drawerToggle.setAttribute("aria-expanded", String(open));
  });
  els.categorySelect?.addEventListener("change", e => {
    state.cat = e.target.value;
    refillDeck();
    nextJoke();
  });
  els.bleakOnly?.addEventListener("change", e => {
    state.bleak = e.target.checked;
    refillDeck();
    nextJoke();
  });
  els.copyTagUrl?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(els.tagUrlOut.value);
      showToast("Tag URL copied");
    } catch {
      els.tagUrlOut.select();
      showToast("Select & copy URL");
    }
  });

  if (els.categorySelect) els.categorySelect.value = state.cat;
  if (els.bleakOnly) els.bleakOnly.checked = state.bleak;
  refillDeck();

  const pinned = Number(params.get("j"));
  if (Number.isInteger(pinned) && pinned >= 0 && pinned < jokes.length) {
    renderJoke(pinned);
  } else {
    nextJoke();
  }
}
