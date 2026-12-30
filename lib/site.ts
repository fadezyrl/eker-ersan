export const PHOTOS = {
  about: "/assets/images/about.jpg",
  workBrunette: "/assets/images/work.jpg",
  workBlonde: "/assets/images/blonde-back.jpg",
  workDetail: "/assets/images/blonde-glasses.jpg",
  workStyle: "/assets/images/work4.jpg",
  salon: "/assets/images/event2.jpg",
  qos: "/assets/images/embassador.jpg",
} as const;

export type PhotoId = keyof typeof PHOTOS;

export const PHOTO_ORDER: PhotoId[] = [
  "about",
  "workBrunette",
  "workBlonde",
  "workDetail",
  "workStyle",
  "salon",
  "qos",
];

export const PHONE_DISPLAY = "0212 466 63 70";
export const PHONE_HREF = "tel:+902124666370";
export const INSTAGRAM_URL = "https://www.instagram.com/ekerersan/";
export const FADEZY_URL = "https://www.fadezyrl.com/";
export const HERO_VIDEO = "/assets/videos/hero.mp4";
export const HERO_POSTER = "/assets/images/founder.jpg";
