// src/data/plants.js

import arecapalm from "../assets/arecapalm.jpg";
import goldenpothos from "../assets/goldenpothos.jpg";
import parlorpalm from "../assets/parlorpalm.jpg";
import snakeplant from "../assets/snakeplant.jpg";
import spiderplant from "../assets/spiderplant.jpg";
import zzplant from "../assets/zzplant.jpg";

export const CATEGORIES = ["Low Light", "Pet-Friendly", "Air-Purifying"];

export const PLANTS = [
  {
    id: "snake-plant",
    name: "Snake Plant",
    price: 18.99,
    category: "Low Light",
    image: snakeplant,
  },
  {
    id: "zz-plant",
    name: "ZZ Plant",
    price: 22.5,
    category: "Low Light",
    image: zzplant,
  },
  {
    id: "parlor-palm",
    name: "Parlor Palm",
    price: 16.0,
    category: "Pet-Friendly",
    image: parlorpalm,
  },
  {
    id: "areca-palm",
    name: "Areca Palm",
    price: 24.99,
    category: "Pet-Friendly",
    image: arecapalm,
  },
  {
    id: "golden-pothos",
    name: "Golden Pothos",
    price: 12.99,
    category: "Air-Purifying",
    image: goldenpothos,
  },
  {
    id: "spider-plant",
    name: "Spider Plant",
    price: 14.5,
    category: "Air-Purifying",
    image: spiderplant,
  },
];
