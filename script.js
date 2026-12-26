
"use strict";

/* ==========================================
   EK HASEEN SILSILA ❤️
   Complete website controller
========================================== */

/* ==========================================
   1. HELPERS
========================================== */

const $ = (id) => document.getElementById(id);

function switchPage(hideId, showId) {
  $(hideId).classList.add("hidden");
  $(showId).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================
   2. OPENING LETTER
========================================== */

const openingMessage = `Hey, my girl... ❤️

Ik have vastu pehla jevu nathi. Bau badhu badlai gayu chhe... 🥺

Ik you think ke mari galti chhe, and I accept each and every blame. Aa 4 varas ma kyarek me mari galti accept kari hase, kyarek nahi kari hoy... but this time, I genuinely mean it.

I'm truly sorry, Kuchu Puchu. 💗

For the things I did, the things I couldn't understand, and the times I may have hurt you without realising it.

I don't want to start by explaining myself or defending my actions. I just want you to know that I recognise my faults.

But for now, let's put everything aside for a little while... 🌷

Let's travel back to where it all started.

Back to those beautiful years, the little moments, silly fights, endless conversations, those cute smiles and memories that made our story ours. 🥹

So, Kuchu Puchu...

Are you ready to revisit our little world? 🐼❤️`;

let openingStarted = false;

$("envelopeArea").addEventListener("click", () => {
  if (openingStarted) return;

  openingStarted = true;

  $("envelope").classList.add("open");
  $("openHint").classList.add("hidden");

  // Let the 3D envelope animation begin first.
setTimeout(() => {
  const card = $("letterCard");

  card.style.display = "block";

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      card.classList.add("show-letter");
      typeOpeningMessage();
    });
  });
}, 1100);
});

function typeOpeningMessage() {
  const target = $("letterText");
  const panda = $("surprisePanda");
  const button = $("continueBtn");

  target.textContent = "";
  button.classList.add("hidden");

  let index = 0;

  function type() {
    if (index < openingMessage.length) {
      target.textContent += openingMessage.charAt(index);
      index++;
      setTimeout(type, 20);
    } else {
      panda.classList.remove("hidden");
      button.classList.remove("hidden");
      button.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  }

  type();
}

/* ==========================================
   3. ALL 12 MEMORIES
========================================== */

const memories = [
  {
    date: "10 AUGUST 2021 · 9:19 PM",
    title: "Our Very First Picture 📸",
    photos: ["first-picture.jpg"],
    note: `Our first pic together… ❤️

After two days of blushing and being shy, I finally talked to you. Honestly, it took me so much courage to do that. ☺️❤️

Little did I know that this one picture would become the beginning of so many memories I'd want to keep forever.`
  },
  {
    date: "14 AUGUST 2021",
    title: "Our Mangi Tungi Trip 🚌",
    photos: [
      "mangi-tungi-1.jpg",
      "mangi-tungi-2.jpg",
      "mangi-tungi-3.jpg",
      "mangi-tungi-4.jpg",
      "mangi-tungi-5.jpg"
    ],
    note: `Baby, yaad hai na ye din? We were genuinely so happy. ❤️

Your dad was going mad at me because main bus mein tumhari godi mein let raha tha. Ek hi earphone share karke gaane sunna, tumhare kandhe par sir rakhna… those little moments might have looked ordinary to everyone else, but for me, they were everything.

That bus journey, those songs, your shoulder, and just being beside you… I swear, that was one of the best moments of my life.

Those two days brought us so much closer. I wish I could go back and live those moments one more time.

I really miss that Kavya and Riya… truly. 🥹`
  },
  {
    date: "28 APRIL 2022",
    title: "Our First Hug 🫂",
    photos: ["first-hug-1.jpg", "first-hug-2.jpg"],
    note: `Our first hug. ❤️

It had only been ten days since we started our relationship, and this moment became one of the most beautiful memories for me.

Sometimes a hug says things that words cannot. I'll always remember this day. 🥹`
  },
  {
    date: "12 AUGUST 2022",
    title: "Our First Radha Swami Visit 🌸",
    photos: ["radha-swami-1.jpg", "radha-swami-2.jpg"],
    note: `Our first visit to Radha Swami together. ❤️

A simple day, but one that became a part of our little story.

Some places become special because of the person you visit them with. 🌷`
  },
  {
    date: "18 APRIL 2023",
    title: "Our First Anniversary ❤️",
    photos: ["first-anniversary.jpg"],
    note: `One whole year of us. 🥹❤️

I still remember celebrating our first anniversary at my home. It felt so special to complete one year together.

Back then, I used to imagine a future where our relationship would turn into marriage. I don't know what life has planned for us, and everything is in God's hands.

But I will always be grateful for the beautiful memories we made along the way.`
  },
  {
    date: "5 NOVEMBER 2023",
    title: "Our First Marine Lines Visit 🌊",
    photos: ["marine-lines-1.jpg", "marine-lines-2.jpg", "marine-lines-3.jpg"],
    note: `Our first time at Marine Lines together. ❤️

The place, the atmosphere, the little moments and having you beside me made the day so beautiful.

It wasn't just about visiting somewhere new. It was about experiencing something with my favourite person. 🥹`
  },
  {
    date: "26 SEPTEMBER 2024",
    title: "Our First Kiss 💋",
    photos: ["first-kiss-video.mp4", "first-kiss-1.jpg", "first-kiss-2.jpg"],
    note: `And this was the day of our first kiss. 🥹❤️

From that little boomerang of us kissing each other's cheeks to our first proper lip kiss… I still remember how shy and awkward we both were.

It might have been a small moment for someone else, but for me, it was unforgettable. 💗`
  },
  {
    date: "20 DECEMBER 2024",
    title: "Sailing Mumbai ⛵",
    photos: ["sailing-1.jpg", "sailing-2.jpg", "sailing-3.jpg"],
    note: `Our Sailing Mumbai day. ❤️

Another day, another adventure and another memory with my favourite person.

There are some days that you don't want to end. This was one of those days. 🥹`
  },
  {
    date: "18 NOVEMBER 2025",
    title: "Finding Our Way Back 🥹",
    photos: [
      "reunited-1.jpg",
      "reunited-2.jpg",
      "reunited-3.jpg",
      "reunited-4.jpg",
      "reunited-5.jpg"
    ],
    note: `After months of insecurities, anxiety and overthinking, we somehow found our way back to each other.

I remember the relief and happiness I felt. It reminded me how much our little moments meant to me.

I know things were not always easy, but this day will always remind me of a chapter when we got another chance to make better memories. ❤️`
  },
  {
    date: "27 DECEMBER 2025",
    title: "That Beautiful Beach Night 🌙",
    photos: ["beach-night-1.jpg", "beach-night-2.jpg", "beach-night-3.jpg"],
    note: `That beach night. 🌊❤️

The deep talks, the quiet moments, the atmosphere and the feeling of sharing so much with each other.

Sometimes the best memories aren't about doing something extraordinary. They're about sitting together, talking about everything and nothing, and forgetting about the world for a little while. 🥹`
  },
  {
    date: "15 MARCH 2026",
    title: "Our Wet'n'Joy Day 💦",
    photos: [
      "wet-n-joy-kiss.jpg",
      "wet-n-joy-2.jpg",
      "wet-n-joy-3.jpg",
      "wet-n-joy-4.jpg",
      "wet-n-joy-5.jpg"
    ],
    note: `Our Wet'n'Joy trip! 😂❤️

So much fun, so much laughter and so many little moments that made the day memorable.

And yes, that first picture… one of my favourite pictures of us. 🥹

Another beautiful memory that will always stay with me. 💗`
  },
  {
    date: "1 OCTOBER 2026",
    title: "Your Birthday Surprise 🎂",
    photos: [
      "birthday-1.jpg",
      "birthday-2.jpg",
      "birthday-3.jpg",
      "birthday-4.jpg",
      "birthday-5.jpg"
    ],
    note: `Your birthday. ❤️

I still remember planning that surprise for you — decorating the car, arranging balloons, flowers and cake.

Seeing you happy made me genuinely happy. It was the first time I had celebrated someone's birthday like that, and I wanted to make the day feel special.

I hope this memory always stays in a little corner of your mind. 🥹🌷`
  }
];

let currentMemory = 0;

/* ==========================================
   4. MEMORY TIMELINE
========================================== */

$("continueBtn").addEventListener("click", goToJourney);

function goToJourney() {
  switchPage("letterPage", "journeyPage");

  renderRoadmap();
  showMemory(0, false);
}

function renderRoadmap() {
  const roadmap = $("roadmap");
  roadmap.innerHTML = "";

  memories.forEach((memory, index) => {
    const button = document.createElement("button");

    button.className = "road-btn";
    button.type = "button";
    button.textContent = "♡";
    button.title = memory.title;
    button.setAttribute("aria-label", `Open memory ${index + 1}: ${memory.title}`);

    button.addEventListener("click", () => {
      showMemory(index);
    });

    roadmap.appendChild(button);
  });
}

function showMemory(index, shouldScroll = true) {
  if (index < 0 || index >= memories.length) return;

  currentMemory = index;

  const memory = memories[index];

  $("memoryDate").textContent = memory.date;
  $("memoryTitle").textContent = memory.title;
  $("memoryNote").textContent = memory.note;
  $("memoryCounter").textContent =
    `CHAPTER ${index + 1} / ${memories.length}`;

  const gallery = $("memoryGallery");
  gallery.innerHTML = "";

  memory.photos.forEach(filename => {
    const path = "assets/" + filename;
    const isVideo = /\.(mp4|webm|ogg)$/i.test(filename);

    if (isVideo) {
      const video = document.createElement("video");

      video.src = path;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";

      video.addEventListener("error", () => {
        showMissingFile(video, filename);
      });

      gallery.appendChild(video);
    } else {
      const img = document.createElement("img");

      img.src = path;
      img.alt = memory.title;
      img.loading = "lazy";

      img.addEventListener("click", () => openLightbox(path));

      img.addEventListener("error", () => {
        showMissingFile(img, filename);
      });

      gallery.appendChild(img);
    }
  });

  document.querySelectorAll(".road-btn").forEach((button, i) => {
    button.classList.toggle("active", i === index);
  });

  $("previousBtn").disabled = index === 0;
  $("nextBtn").disabled = index === memories.length - 1;

  if (shouldScroll) {
    $("memoryViewer").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

function showMissingFile(element, filename) {
  element.style.objectFit = "contain";
  element.style.padding = "15px";
  element.style.border = "1px dashed #d98eaa";
  element.style.background = "#fff0f6";

  if (element.tagName === "IMG") {
    element.alt = "File not found: " + filename;
  }

  element.title = "Check that this file exists in assets/: " + filename;
}

$("previousBtn").addEventListener("click", () => {
  showMemory(currentMemory - 1);
});

$("nextBtn").addEventListener("click", () => {
  showMemory(currentMemory + 1);
});

/* ==========================================
   5. IMAGE LIGHTBOX
========================================== */

const lightbox = $("lightbox");
const lightboxImage = $("lightboxImage");

function openLightbox(path) {
  lightboxImage.src = path;
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

$("closeLightbox").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});

/* ==========================================
   6. YOUR COMPLETE LONG LETTER
========================================== */

const finalParagraphs = [
`Hey, my girl... ❤️

See this message is going to be too big, soo just hold your tears and read… and if u cry, please that should be a happy cry. 🥹❤️`,

`Khbrrr nai kya thi start karu idkk… as always i am blank, i am numb. Idk hu kem aa badhu karu chu. Maybe I just want to prove my love myself towards you because I agree what u think u are correct, maybe from your side, but I dont think u are correct from my side. Idk i have acceptance etle ajj tane java dau chu. I wantt u from every piece of my heart. My each droplet of tear, my each particle of blood needs u. 🥺❤️`,

`I honestly don't know how long I can keep carrying this pain. I love you so much and I miss you terribly every single day. There's an emptiness inside me, so loud that only I can hear it. I miss you every night, I love you every night. 🌙❤️`,

`Idk how will I survive this. I am hurting more than I know how to explain, but I am trying to take things one day at a time. I just need one thing from u that u be happy anyways. I have not given up on u, I am just exhausted from carrying everything inside me. Maybe what u want is something I am not capable of giving you. I have tried my best to make myself the person you wanted me to be, but I can't take it more. Like i can do as u told for 3 to 4 months but after that maybe I am not doing enough or u are unable. Idk what's the issue, but the thing is i gonna miss you from every corner of my heart, every nerve of my brain. 🫂❤️‍🩹`,

`I know I've hurt you a lot, maybe even more today. But please believe me, I never did it intentionally. You are, and have always been, my priority. 💗 I am sorry for not being there when you needed me the most. I ruined so many things with my anxiety, insecurities and overthinking. I am sorry for not being emotionally available when you needed me. I am sorry for every single time you cried because of me, for every single time I hurt you. 😔💔`,

`I am just making this idk we should patch up or not, maybe I also dont want too because I want to see you happy. I put restrictions on you, i have snatch away your bonds with romil but my insecurities was never fake. Me suffering from that was never fake. Every feeling I said you about my insecurities was never fake riyaa. Never. I have feeled it from inch inch of my heart and I am tired of this insecurities. Idk why am not able to cope up with this.`,

`And I also know that I haven't told you everything that happened to me in the last days of our relationship. There are things I kept inside me, things I couldn't explain properly, and maybe one day I'll be able to tell you everything calmly. 💭`,

`Maybe I am undeserving, maybe I never deserved you. And thanks for all that things u gave to me. Your love, care, excitement. Really I feel excited for anything but with you I feel excited for some things. You were with me at my worst phase many times. Sometimes u weren't because of my isolation, that's not your fault. And i was never there for you and if I was there idk why I never understood u. Maybe u are correct because who knows your feeling better then you.`,

`I am sorry for training myself in the past to not feel too much, to not cry, to not share my pain. Maybe that's why I never knew how to express myself properly. But with you, I tried. I did share things with you, yet somehow the comfort wasn't the same anymore. 🥺`,

`When you started sharing your feelings with others, it broke my trust. Because of my past, I take time to trust people, and I am not very expressive. Still, I tried. Yes, I am deeply hurt, and sometimes I genuinely don't know how to handle everything inside me. I feel like I have nobody… or maybe I just don't want anyone else. 💔`,

`At some point mane bhi eevu lage yrr ki tu nathi samjhi rai. Idk means mostly jetli vare hurt thyo chu mai chodi didhu che, let ho karyu che. But jyaree kau ne tane ee time ee jagado behes ma convert thai jayee. Last year kidhu tu badhu tane khbr che te su karyu tu, aa year kidhu similar ajj thyu che. Means hu jyare bhi kau ki aa vastu hurt thai rai che tu shyd understand nath kari rai. But chd thik che.`,

`I genuinely wanted that u put efforts because i was hurt but maybe u have put efforts but i didn't see that. Butt i have forgive u riya. If u are not sorry then to ik ee vastu bass tara mate ek photo ajj hase but mara mate nayo riya. Nato last 2 divas thi tara sambe jetlo radyo chu etlo tara pachad bhi radyo chu but amra aa lakhta bhi Radu ajj chu because idk u can see that those things really affected my mental health. 🥺`,

`Etle mai kidhi thi bass mane koi shock nathi tane rokine rakhvavno, control karvano. Bass mai chahu tu mane choose kare, mari vaat ni Mann rakhe. Bass ee chahyu tu kii tuu ee photo padva na decision ne choose na kare. Idk te Sema avine karyu che aa jidd ma ya idk. Bass sache riyaa sacheee nath bhuli pai rayo. Jevo tara thi close aau chu eejj vastu yaad avv aavv kare che. Jyare sochu ki vastu thik karyu ek ajj vaat Mann ma Ave ki jab ene khbr hati aa vastu hurt thase eye kari tho tare kem thik karvu che? 😔`,

`Riyaaa i missed u. I missed that riya that was with me 2 years before. Sachee i really missed u. Atyare bhi hu hurt chu kanke hu tane java dau chu. Mare nath java devu sache butt situation eevi che ke mara Mann ma darr besi gayo che. Pote hurt thavano, tane hurt karvano. Bass mai efforts tho nakhya che riya, tu acknowledge kar na karr. Haa etla nai nakhya hoi but nakhyaa che. ❤️‍🩹`,

`I am sorry for leaving you alone at night when you wanted me by your side. I will always regret that. I know there were nights when you needed me and I wasn't there the way you wanted me to be. I wish I had understood your feelings better at those moments. 🥺`,

`Kai shyd tane kyare reassurance, time, care kai ajj nath apyu jetlu tane jotu tu. Aa relationship ma te bhi bou sacrifice karya che mai bhi and shyd bev ee bev nu best apyu chee. But ig bhagwan ni icha kaii biji chee. Shyd bhagwan ek bija ne janava mate apane sathe lavyu. Mai pota ma janyu ke hu perfect bf nathi, infact saro bf bhi nathi. Huu insecure bandu chu bouuu, ajj toxic chu, emotionally unavailable chu. Je je tane lagyu che hu nathi ee badhu ajj chu. And sorryy that i could be that better person for you. ❤️`,

`Thank you for being with me through all these years. They were truly beautiful, full of joy, love and excitement. 🌸✨ I might not have expressed it properly every time, but I genuinely felt so happy with you. Thank you for your love, your care, your excitement and all the little things you did for me.`,

`Uk u have my whole family backed u. Each and every member of my family that knows about our relationship loves u more than me and maybe that the happiest things I can do for u. Tane kyare tara Dada dadi Nana Nani no prem nath madyo but my Nani is your Nani, my mom is your second mom, my dad is your second dad. My mama mami loves you more then me and that's True riyaa. Maybe i haven't give u anything but i have give u a new family that loves you. ❤️🫂`,

`Mane Taro 2027 and agad na varas nath khrb karva tho. Aa time je Taro decision hase ejj maro hasee. Mane lagtu tu hu attached nathi butt hu bouu ajj attached chuu. Feel thai rayu che mane 2 divas thi. Bass thya raine mind divert kari rayo tho potanu, exam ma dhyan dai rayo. And mai kyaree formality nath karii yrr. Naa amra karu chuu literally 30 40 min thi Radu chu and tu shyd Bahar sui rai che. 🥺`,

`But sache riya ardhi raatre tane uthine jou tho eevu lage chee kii jati rais bass. Haji 2 divas mara pase idk hu ee divas bitava pachi tara vagar kevi rite kadis idk. I hope you know that I am hurting, but I am going to take care of myself and find a way through this. I never judged your character. Ek bf kem ajj eevu sochse ya jova chahse ki ee koi bija banda ne kiss kare che riyaa. Ee sapnu hatuu ik ee vastu bou hurt kari che tane. Tu nathi bhuli pai rayi but the thing is Sapna mai kai bhi thaii sake che. And just tane hurt thyu che Ena mate I am sorryyy. But mai sache aavu kai natu vicharyu. Bass insecurities hadd parr thai rai thi tho avi gayu hase and mare bass ee share karvu tu kanke samjhee kii ee vaat ketli hurt kari rai che mane. Shyd ajj ratre ya tari matches patva pachi tane aa batau but jyare bhi batavis hu tara sathe ajj hoiss. Sorryyy. ❤️`,

`I know I have made mistakes, and I know you have been hurt too. I don't want us to keep hurting each other or repeating the same situations. I want us to understand each other better, acknowledge each other's feelings and learn how to handle things differently. I don't want our conversations to always turn into arguments. I just want us to be able to listen to each other. 🤍`,

`Just remeber kyare bhi kyaree bhi help joti hooii huu chuu. Andd tuu jevu chahe che have evu ajj thase aa relationship ma. Sorryy mara galat behavior matee. Shyd bouu ajj dil tuti gayu tu Maru etle aavu react kari didhu. Abandoned thavano darr hato, have thai jais but tyare sathe hata tho.`,

`And please remember, I don't want to see you as just a past memory. I don't want to lose contact with you. I know we promised that we'd stay friends if we ever broke up, but honestly, I don't know how I would manage to see you only as a friend because my feelings are still so deep. I don't want to force anything on you. I just want you to know what you mean to me. ❤️‍🩹`,

`Anywayss kyaree tanee mari yaad avi gayi thoo aa website joi sakee chee. Hu tane baatvi dais kevi rite jovanu che, code kevi eite nakhvano che and all. U have the song of our love story, now u have this website. U can get now a little tour of our love life. 🐼💗`,

`Nath chodine jau yrr tane, nath chodine jauu. Khbr nai hu su lakhi rayo chu, hosh ma chu bhi ya naii. Bass je je avi rayu che mann ma lakhu chuu. Shyd ana thi vadhar kai nathi atayre tho mara maann ma.`,

`Hope soo u stay happy with me. Just stay happy, that's all I want from youu. U were the best, u are the best and u will be the best gf, best friend, everything. Tane yaad hoi na hoi vut we promised that we stay friends if we ever broke up. ❤️`,

`I don't know what the future holds for us, but I genuinely hope we can understand each other better. I don't want to erase what we have shared or pretend these years meant nothing. Whatever happens, I will always be grateful for the love, the memories and the person you have been in my life.`,

`Byee byee, eme tho tara samne ajj chu but aa msg nu byee byee. Take care, love you baby. Miss youu soo. muchh. ❤️‍🩹🫂😘`
];

/* ==========================================
   7. FINAL LETTER NAVIGATION
========================================== */

$("finalPageBtn").addEventListener("click", openFinalPage);
$("openFinalBtn").addEventListener("click", openFinalLetter);

function openFinalPage() {
  switchPage("journeyPage", "finalPage");

  $("finalPopup").classList.remove("hidden");
  $("finalLetter").classList.add("hidden");
}

function openFinalLetter() {
  $("finalPopup").classList.add("hidden");
  $("finalLetter").classList.remove("hidden");

  renderFinalMessage();

  window.scrollTo({ top: 0, behavior: "smooth" });

  setTimeout(updateProgress, 250);
}

/* ==========================================
   8. RENDER LONG MESSAGE
========================================== */

function renderFinalMessage() {
  const container = $("finalMessage");

  container.innerHTML = "";

  finalParagraphs.forEach((paragraph, index) => {
    const p = document.createElement("p");

    p.className = "message-paragraph";
    p.textContent = paragraph;
    p.style.transitionDelay = `${Math.min(index * 0.025, 0.3)}s`;

    container.appendChild(p);
  });

  observeParagraphs();
}

let paragraphObserver = null;

function observeParagraphs() {
  if (paragraphObserver) paragraphObserver.disconnect();

  const paragraphs = document.querySelectorAll(".message-paragraph");

  if (!("IntersectionObserver" in window)) {
    paragraphs.forEach(p => p.classList.add("visible"));
    return;
  }

  paragraphObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        paragraphObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px 40px 0px"
  });

  paragraphs.forEach(p => paragraphObserver.observe(p));
}

/* ==========================================
   9. READING PROGRESS
========================================== */

function updateProgress() {
  const finalLetter = $("finalLetter");

  if (finalLetter.classList.contains("hidden")) return;

  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const percent = scrollHeight > 0
    ? Math.min(100, Math.max(0,
        (window.scrollY / scrollHeight) * 100
      ))
    : 100;

  $("readingProgress").style.width = percent + "%";

  $("readingLabel").textContent =
    `A message from my heart · ${Math.round(percent)}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);

/* ==========================================
   10. BACK TO MEMORIES
========================================== */

$("backBtn").addEventListener("click", () => {
  switchPage("finalPage", "journeyPage");
});

/* ==========================================
   11. FLOATING PETALS
========================================== */

const petalLayer = $("petalLayer");
const petalSymbols = ["♡", "✿", "🌸", "♥"];

function createPetal() {
  if (!petalLayer) return;

  const petal = document.createElement("span");

  petal.className = "petal";

  petal.textContent =
    petalSymbols[Math.floor(Math.random() * petalSymbols.length)];

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (10 + Math.random() * 15) + "px";
  petal.style.animationDuration = (7 + Math.random() * 6) + "s";

  petalLayer.appendChild(petal);

  setTimeout(() => petal.remove(), 14000);
}

setInterval(createPetal, 1100);

/* ==========================================
   12. FLOATING PANDAS & CATS 🐼🐱
========================================== */

const animalLayer = document.createElement("div");

animalLayer.className = "animal-layer";
document.body.appendChild(animalLayer);

const animalData = [
  { emoji: "🐼", className: "panda-one" },
  { emoji: "🐱", className: "cat-one" },
  { emoji: "🐼", className: "panda-two" },
  { emoji: "🐈", className: "cat-two" }
];

animalData.forEach(item => {
  const animal = document.createElement("div");

  animal.className = `animal ${item.className}`;
  animal.textContent = item.emoji;

  animalLayer.appendChild(animal);
});

/* Floating paw prints */

function createPawPrint() {
  const paw = document.createElement("span");

  paw.className = "paw-print";
  paw.textContent = "🐾";

  paw.style.left = Math.random() * 95 + "vw";
  paw.style.bottom = "-30px";

  animalLayer.appendChild(paw);

  setTimeout(() => paw.remove(), 13000);
}

setInterval(createPawPrint, 2800);

/* ==========================================
   13. INITIAL STATE
========================================== */

window.addEventListener("load", () => {
  $("letterPage").classList.remove("hidden");
  $("journeyPage").classList.add("hidden");
  $("finalPage").classList.add("hidden");

  $("letterCard").style.display = "none";
  $("continueBtn").classList.add("hidden");
  $("surprisePanda").classList.add("hidden");
});
