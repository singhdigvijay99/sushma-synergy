import saree1 from "../assets/fashion/saree1.jpg";
import saree2 from "../assets/fashion/saree2.jpg";
import gown1 from "../assets/fashion/gown1.jpg";
import lehenga1 from "../assets/fashion/lehenga1.jpg";

export const fashionData = {
  saree: [
    {
      id: 1,
      name: "Royal Silk Saree",
      price: "₹4,999",
      image: saree1,
    },
    {
      id: 2,
      name: "Designer Saree",
      price: "₹6,499",
      image: saree2,
    },
  ],

  gown: [
    {
      id: 3,
      name: "Evening Gown",
      price: "₹8,999",
      image: gown1,
    },
  ],

  lehenga: [
    {
      id: 4,
      name: "Bridal Lehenga",
      price: "₹18,999",
      image: lehenga1,
    },
  ],
};

export const fashionAllProducts = [
  ...(fashionData.saree || []),
  ...(fashionData.lehenga || []),
  ...(fashionData.gown || []),
  ...(fashionData.custom || [])
];