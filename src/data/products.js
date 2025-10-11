
import { collection, getDocs, doc, getDoc, query, where } from "firebase/firestore";
import { db } from "../main";


const PRODUCTS_COLLECTION = "Productos";

export const getProducts = async (categoryId = null) => {
  try {
    const colRef = collection(db, PRODUCTS_COLLECTION);

    let q;
    if (categoryId) {
      q = query(colRef, where("categoryid", "==", categoryId));
    }

    const snapshot = await (q ? getDocs(q) : getDocs(colRef));
    const products = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    console.log("Productos obtenidos desde Firebase:", products);
    return products;
  } catch (err) {
    console.error("Error al obtener productos:", err);
    return [];
  }
};

export const getProductById = async (id) => {
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) return { id: docSnap.id, ...docSnap.data() };
    return null;
  } catch (err) {
    console.error("Error getProductById:", err);
    return null;
  }
};

import { addDoc } from "firebase/firestore";
export const createOrder = async (orderData) => {
  try {
    const ordersCol = collection(db, "orders");
    const docRef = await addDoc(ordersCol, orderData);
    return docRef.id;
  } catch (err) {
    console.error("Error creando orden:", err);
    throw err;
  }
};
