import imageOne from "/image Slider/image-coffe-1.jpg";
import imageTwo from "/image Slider/image-coffe-2.jpg";
import imageThree from "/image Slider/image-coffe-3.jpg";
import imageFour from "/image Slider/image-coffe-4.jpg";
import imageFive from "/image Slider/image-coffe-5.jpg";
import imageSix from "/image Slider/image-coffe-6.jpg";

const random = (a) => {
  return `${Math.floor(Math.random() * a)}`;
};

const names = ["Pouya", "Sara", "Ronika", "Mahdi", "samira", "Hamid"];

export const MenuData = [
  {
    id: 1,
    title: "Coffee",
    dropDown: [
      "Instant coffee",
      "100 rebusta",
      "100 arabica",
      "7/30 rebusta",
      "7/30 arabica",
    ],
  },
  {
    id: 2,
    title: "Tea",
    dropDown: ["Irainian", "Masala", "Macha", "Green tea", "Diet tea"],
  },
  {
    id: 3,
    title: "Choclate",
    dropDown: ["Choclate bar", "Breakfast Choclate", "powder"],
  },
  { id: 4, title: "Candy", dropDown: ["Gumdrop", "Gum", "cake", "Pastille"] },
  { id: 5, title: "Stof", dropDown: ["Mug", "mukaPad", "Bar Men"] },
];

export const dataSlider = [
  { URL: imageOne, title: "image one" },
  { URL: imageTwo, title: "image Two" },
  { URL: imageThree, title: "image Three" },
  { URL: imageFour, title: "image Four" },
  { URL: imageFive, title: "image Five" },
  { URL: imageSix, title: "image Six" },
];

const fakeProductsCoffee = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  cat: "Coffee",
  name: `coffee ${i + 1}`,
  slug: `Coffee-${i + 1}`,
  desc: "This for seeing the app is working or not and seeing how page is look like .",
  GrandImg: random(4),
  images: [
    "/image Slider/image-coffe-5.jpg",
    "/image Slider/image-coffe-2.jpg",
    "/image Slider/image-coffe-1.jpg",
    "/image Slider/image-coffe-3.jpg",
    "/image Slider/image-coffe-4.jpg",
  ],
  price: random(2000),
  discount: random(90),
  detail: [
    {
      name: "brand",
      desc: "Dadash hamid Coffee",
    },
    {
      name: "date make",
      desc: "12/1/2026",
    },
    {
      name: "date respire",
      desc: "12/1/2028",
    },
    {
      name: "weight",
      desc: "500 g",
    },
    {
      name: "country",
      desc: "colombia",
    },
  ],
}));

const fakeProductsTea = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  cat: "Tea",
  name: `Tea ${i + 1}`,
  slug: `Tea-${i + 1}`,
  desc: "This for seeing the app is working or not and seeing how page is look like .",
  GrandImg: random(4),
  images: [
    "/image Slider/image-coffe-5.jpg",
    "/image Slider/image-coffe-2.jpg",
    "/image Slider/image-coffe-1.jpg",
    "/image Slider/image-coffe-3.jpg",
    "/image Slider/image-coffe-4.jpg",
  ],
  price: random(2000),
  discount: random(90),
  detail: [
    {
      name: "brand",
      desc: "Dadash hamid Coffee",
    },
    {
      name: "date make",
      desc: "12/1/2026",
    },
    {
      name: "date respire",
      desc: "12/1/2028",
    },
    {
      name: "weight",
      desc: "500 g",
    },
    {
      name: "country",
      desc: "colombia",
    },
  ],
}));

const fakeProductsChock = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  cat: "Chocklate",
  name: `Chocklate ${i + 1}`,
  slug: `Chocklate-${i + 1}`,
  desc: "This for seeing the app is working or not and seeing how page is look like .",
  GrandImg: random(4),
  images: [
    "/image Slider/image-coffe-5.jpg",
    "/image Slider/image-coffe-2.jpg",
    "/image Slider/image-coffe-1.jpg",
    "/image Slider/image-coffe-3.jpg",
    "/image Slider/image-coffe-4.jpg",
  ],
  price: random(2000),
  discount: random(90),
  detail: [
    {
      name: "brand",
      desc: "Dadash hamid Coffee",
    },
    {
      name: "date make",
      desc: "12/1/2026",
    },
    {
      name: "date respire",
      desc: "12/1/2028",
    },
    {
      name: "weight",
      desc: "500 g",
    },
    {
      name: "country",
      desc: "colombia",
    },
  ],
}));

const fakeProductsCandy = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  cat: "Candy",
  name: `Candy ${i + 1}`,
  slug: `Candy-${i + 1}`,
  desc: "This for seeing the app is working or not and seeing how page is look like .",
  GrandImg: random(4),
  images: [
    "/image Slider/image-coffe-5.jpg",
    "/image Slider/image-coffe-2.jpg",
    "/image Slider/image-coffe-1.jpg",
    "/image Slider/image-coffe-3.jpg",
    "/image Slider/image-coffe-4.jpg",
  ],
  price: random(2000),
  discount: random(90),
  detail: [
    {
      name: "brand",
      desc: "Dadash hamid Coffee",
    },
    {
      name: "date make",
      desc: "12/1/2026",
    },
    {
      name: "date respire",
      desc: "12/1/2028",
    },
    {
      name: "weight",
      desc: "500 g",
    },
    {
      name: "country",
      desc: "colombia",
    },
  ],
}));

const fakeProductsStof = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  cat: "Stof",
  name: `Stof ${i + 1}`,
  slug: `Stof-${i + 1}`,
  desc: "This for seeing the app is working or not and seeing how page is look like .",
  GrandImg: random(4),
  images: [
    "/image Slider/image-coffe-5.jpg",
    "/image Slider/image-coffe-2.jpg",
    "/image Slider/image-coffe-1.jpg",
    "/image Slider/image-coffe-3.jpg",
    "/image Slider/image-coffe-4.jpg",
  ],
  price: random(2000),
  discount: random(90),
  detail: [
    {
      name: "brand",
      desc: "Dadash hamid Coffee",
    },
    {
      name: "date make",
      desc: "12/1/2026",
    },
    {
      name: "date respire",
      desc: "12/1/2028",
    },
    {
      name: "weight",
      desc: "500 g",
    },
    {
      name: "country",
      desc: "colombia",
    },
  ],
}));

export const fakeProducts = [
  ...fakeProductsCandy,
  ...fakeProductsChock,
  ...fakeProductsCoffee,
  ...fakeProductsTea,
  ...fakeProductsStof,
];

const fakeDeli = Array.from({ length: 6 }, (_, i) => ({
  TotalPrice: `${random(1500)}.00 $`,
  id: i + 1,
  date: `${random(30)}/${random(12)}/2026 `,
}));

export const fakeUser = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  slug: `${names[i] + i}`,
  username: `${names[i]}`,
  password: `${names[i]}1234`,
  email: `${names[i]}@gmail.com`,
  logIn: true,
  address: [],
  shopBag: [fakeProductsCoffee[0], fakeProductsCoffee[3]],
  delivered: fakeDeli,
}));
