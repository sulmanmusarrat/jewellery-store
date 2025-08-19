// lib/products.js
export const products = [
  {
    id: "1",
    title: "Aurora Solitaire Ring",
    price: 1299,
    images: ["/product1.jpg"], // NOTE: root-relative path, images in /public folder
    description: "14k gold solitaire ring with ethically sourced diamond. Timeless and elegant."
  },
  {
    id: "2",
    title: "Luna Pendant Necklace",
    price: 499,
    images: ["/product2.jpg"],
    description: "Sterling silver pendant with moonstone centerpiece. Perfect for layering."
  },
  {
    id: "3",
    title: "Vintage Hoop Earrings",
    price: 249,
    images: ["/product4.jpg"],
    description: "Hand-polished hoops inspired by vintage designs."
  }
];

export function getProductById(id) {
  return products.find(p => p.id === id) || null;
}
