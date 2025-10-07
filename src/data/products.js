import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../main";

export const getProducts = async () => {
  const querySnapshot = await getDocs(collection(db, "Productos"));
  const products = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  console.log("Productos obtenidos desde Firebase:", products);
  return products;
};

export const getProductById = async (id) => {
  const docRef = doc(db, "Productos", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  } else {
    console.error("❌ No existe el producto con ese ID");
    return null;
  }
};