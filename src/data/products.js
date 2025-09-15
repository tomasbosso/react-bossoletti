export const products = [
  { id: "1", name: "Paleta Royal Padel", price: 150 },
  { id: "2", name: "Paleta Bullpadel", price: 200 },
  { id: "3", name: "Paleta Nox", price: 180 },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 1000);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.find(p => p.id === id)), 1000);
  });
};