import { db } from "@/lib/FirestoreConfig";
import { collection, doc, serverTimestamp, setDoc,  } from "firebase/firestore";

export const createOrder = async (data) => {
  const ordersColl = collection(db, "orders");
  const orderData = {
    ...data,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
    timeline: {
      pending: serverTimestamp(),
    },
  };

  const docRef = doc(ordersColl);

  await setDoc(docRef, { ...orderData, id: docRef.id });

  return docRef.id;
};
