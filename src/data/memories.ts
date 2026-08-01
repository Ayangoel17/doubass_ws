/**
 * The one file you need to edit.
 *
 * Drop your photos / videos / gifs into `public/media/` and point each entry
 * below at them. Anything that is missing still renders — it falls back to a
 * pretty gradient placeholder with the emoji + caption — so the site is never
 * broken while you're collecting files.
 *
 *   kind: "image"  -> .jpg .png .webp
 *   kind: "gif"    -> .gif  (rendered like an image, badged as GIF)
 *   kind: "video"  -> .mp4 .webm  (autoplays muted + looped in the lightbox)
 */

export type MediaKind = "image" | "gif" | "video";

export interface Memory {
  id: string;
  kind: MediaKind;
  /** Path under /public, e.g. "/media/college-dance.mp4" */
  src: string;
  /** Optional poster frame for videos, e.g. "/media/college-dance.jpg" */
  poster?: string;
  /** Funny caption. Keep it funny. */
  caption: string;
  /** Extra line shown in the lightbox. Optional. */
  subcaption?: string;
  /** Emoji used by the placeholder when the file isn't there yet. */
  emoji: string;
  /** Degrees of polaroid tilt on the memory wall. */
  tilt: number;
}

export const MEMORIES: Memory[] = [
  {
    id: "lab-candid",
    kind: "image",
    src: "/media/lab-candid.jpg",
    caption: "Peak Engineering.",
    subcaption:
      "Computer lab. Nobody is computing. Photo taken without consent, as tradition demands.",
    emoji: "🎓",
    tilt: -4,
  },
  {
    id: "campus-walk",
    kind: "video",
    src: "/media/campus-walk.mp4",
    poster: "/media/campus-walk.jpg",
    caption: "Walking out like the class was optional.",
    subcaption: "It was not optional. She walked out anyway.",
    emoji: "🚶‍♀️",
    tilt: 3,
  },
  {
    id: "formula-e",
    kind: "video",
    src: "/media/formula-e.mp4",
    poster: "/media/formula-e.jpg",
    caption: "Interviewed on camera. Zero preparation.",
    subcaption:
      "Handed a mic at a racing event and simply started talking. Iconic behaviour.",
    emoji: "🎤",
    tilt: -3,
  },
  {
    id: "polaroid-two",
    kind: "image",
    src: "/media/polaroid-two.jpg",
    caption: "Certified physical evidence.",
    subcaption:
      "One instax. Flash did most of the work. Cropped to the two people responsible.",
    emoji: "📸",
    tilt: 2,
  },
  {
    id: "beyonce",
    kind: "image",
    src: "/media/beyonce.jpg",
    caption: "You Look Like Beyonce.",
    subcaption:
      "An app said it. Apps do not lie. This has been quoted ever since.",
    emoji: "🎤",
    tilt: 4,
  },
  {
    id: "salute",
    kind: "image",
    src: "/media/salute.jpg",
    caption: "The standard greeting.",
    subcaption: "0:01 long. Said everything it needed to say.",
    emoji: "🖕",
    tilt: -5,
  },
  {
    id: "dominos",
    kind: "image",
    src: "/media/dominos.jpg",
    caption: "Mask down. Priorities clear.",
    subcaption: "Global pandemic vs garlic bread. Garlic bread won.",
    emoji: "🍕",
    tilt: 3,
  },
  {
    id: "ice-cream",
    kind: "image",
    src: "/media/ice-cream.jpg",
    caption: "Free ice cream. Entire campus mobilised.",
    subcaption: "Vanilla. One tub. Queue management: nonexistent.",
    emoji: "🍦",
    tilt: -4,
  },
  {
    id: "smirk",
    kind: "image",
    src: "/media/smirk.jpg",
    caption: "The face you make before saying something unforgivable.",
    subcaption: "Zero distance from the camera. Maximum smugness.",
    emoji: "😏",
    tilt: 5,
  },
  {
    id: "threat-cat",
    kind: "image",
    src: "/media/threat-cat.jpg",
    caption: "Pitt vitt jayegi kisi din tu mujhse.",
    subcaption:
      "An actual threat, delivered by cat. Issued roughly weekly. Never once acted upon.",
    emoji: "🐱",
    tilt: 4,
  },
  {
    id: "mirror-fit",
    kind: "image",
    src: "/media/mirror-fit.jpg",
    caption: "Mirror. Flared jeans. Unbothered.",
    subcaption: "Fit checked. Fit approved. Nobody asked.",
    emoji: "🪞",
    tilt: -3,
  },

  /*
   * Adding more later? Copy this shape, drop the file in /public/media,
   * and it appears on the wall AND in the emergency button pool.
   * Missing files fall back to a designed placeholder — nothing breaks.
   *
   * {
   *   id: "canteen",
   *   kind: "gif",                       // "image" | "gif" | "video"
   *   src: "/media/canteen.gif",
   *   poster: "/media/canteen.jpg",      // videos only
   *   caption: "The canteen table that funded our entire degree.",
   *   subcaption: "Optional second line, shown in the lightbox.",
   *   emoji: "🍟",
   *   tilt: -3,
   * },
   */
];

/**
 * Inside jokes shown by the Emergency Button between memories.
 * Swap these for your actual college nonsense.
 */
export const INSIDE_JOKES: string[] = [
  "Remember when you said you'd sleep early. In 2019.",
  "Your dance move. You know the one. The elbow thing.",
  '"5 minutes" — a unit of time invented by you, equal to 45 minutes.',
  '"Haan dekhte hain." Translation: absolutely not, ever.',
  "An app once told you that you look like Beyoncé. You never recovered.",
  "Your greeting is a middle finger. It has been for years. It's fine.",
  '"Pitt vitt jayegi kisi din tu mujhse." Still waiting. Zero follow-through.',
  "You bullied an entire canteen and they still gave you extra fries.",
  "The group project you 'helped' with by supervising loudly.",
  "One (1) brownie. Still outstanding. Interest compounding.",
  "Gluten: your final boss. Still undefeated.",
  "Delhi saw you coming and immediately started raining.",
  "You once cried at an ad. An AD.",
  "Your phone battery: permanently 4%.",
  "Attendance shortage handled purely through negotiation skills.",
  "The playlist. Volume 100. Windows down. 30km/h.",
  "You have a new house and my invite is still 'in drafts'.",
  "2:14 AM. One reel. No context. Absolute psychological warfare.",
  "You typing for 4 minutes and sending 'hmm'.",
  "Your Maps ETA is a suggestion and everybody knows it.",
  "'I'm outside' — sent from home. Still getting ready.",
  "You've explained the same story three times. It got better each time.",
  "Every restaurant menu scanned for 20 minutes. You order the same thing.",
  "The one lab file we both copied from the same wrong source.",
  "Your voice notes have chapters.",
  "You saved 400 reels 'to watch together'. We watched none.",
  "Hot chocolate in peak summer. 41°C outside. No hesitation.",
];

/** Polaroid used on the P.S. page. */
export const PS_PHOTO = {
  src: "/media/polaroid-two.jpg",
  emoji: "🙂",
};

/**
 * Short one-liners the Emergency Button can also serve — no image needed.
 * Keep them light. Nothing heavy, nothing that asks for a reply.
 */
export const RANDOM_MESSAGES: string[] = [
  "Reminder: you are still the funniest person in every room you enter.",
  "This is your daily notification to stop overthinking. It won't work. Try anyway.",
  "Somewhere, a canteen is still recovering from you.",
  "Go drink water. Hot chocolate is not water. I checked.",
  "You survived engineering. Everything after this is honestly a side quest.",
  "Put on the song. You know the song. Dance badly.",
  "Your CGPA has not come up once since graduation. Nobody asked. Ever.",
  "Whatever you're replaying in your head at 2am — it was not that deep.",
  "Certified update: you are still extremely annoying. Nothing was lost.",
  "You are allowed to be unproductive for one entire evening. Signed, engineering.",
  "Somebody laughed today because of something you said. Statistically guaranteed.",
];
