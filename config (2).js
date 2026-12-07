/* ============================================================
   EDIT ME — everything personal lives here
   ============================================================ */
var PASSWORD='afia';                 // the password on the locked page (not case-sensitive)

// cute thoughts shown under the bouquets (tap a bouquet for another one)
var Q=["You're my favourite coincidence.","I love you more than my code compiles on the first try.","Out of every universe, I'd still choose you.","My heart has only one return value: you.","Every day with you is my favourite day.","If I could loop one thing forever, it'd be your laugh.","Home is wherever you are.","In a world of 404s, you're my 200 OK.","You make ordinary days feel like magic.","Even the stars are jealous of how you shine.","I love you in every language, even the ones I don't speak.","You're the best thing I never planned for."];

var SNIP='const love = you => forever;\nbloom(love(you));';   // the little code typed on the first page

var LETTER={
  title:"to my sweetest girl, my once-in-an-eternity kind of love",
  paras:[
  "I don't think the universe could ever explain how two people find their way into each other's lives and somehow become such an integral part of one another's existence. Out of all the people, all the places, all the possibilities this enormous universe had to offer, it gave me you. And if there is anything remotely divine about this life, I think it is the fact that I got to know you.",
  "Sometimes I wish I could borrow the language of the stars, the poetry of distant galaxies, or perhaps the words of someone who has spent centuries trying to describe something indescribable, just to tell you what you mean to me. Because ordinary words seem so terribly inadequate when it comes to you.",
  "You are not simply someone I love. You are someone whose existence has become a beautiful part of my understanding of life. Your little habits, your voice, your laughter, your silly moments, even the things you probably consider insignificant — they all occupy a place in my heart that nobody else could ever replicate.",
  "I wish you could see yourself through my eyes, even for a moment. Not because I think you need to change anything, but because perhaps then you'd understand why I find so much beauty in simply having you around.",
  "And darling, I don't want a love that exists only in beautifully written paragraphs or grand declarations. I want the ordinary days with you. The mundane conversations, the ridiculous arguments, the spontaneous laughter, the quiet moments, the growing pains, and all the little chapters that make a lifetime.",
  "I want to keep discovering new versions of you as we grow older. I want to know the person you become, celebrate the things you accomplish, listen to the dreams you haven't told anyone about, and remind you that you deserve every beautiful thing life has to offer.",
  "If I could make one wish, it wouldn't be for an extraordinary life. It would be for an ordinary life in which you're always somewhere in the picture.",
  "Perhaps somewhere, in some other universe, there is another version of me who never met you. I hope he finds something beautiful too. But I wouldn't trade this universe, this timeline, or this version of my life for anything.",
  "You are my favourite coincidence, my sweetest certainty, and a little piece of forever that I get to call mine.",
  "I love you, beyond what these words could ever hold."
],
  sig:"Always yours. ♡"
};

var MUSIC_BPM=58;    // piano speed: lower = slower, more romantic
var MUSIC_VOL=.7;    // 0 to 1
var DETAIL=(innerWidth<600||(navigator.hardwareConcurrency||8)<=4)?58:72;   // how many code letters per flower (lower = lighter on old phones)
