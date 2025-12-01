
import { initializeApp } from "firebase/app";
import {GoogleAuthProvider, signInWithPopup,getAuth} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyCF3j4sSEFA_2xBHzS3uxH28tIq1poC6ZI",
  authDomain: "write-me-ba896.firebaseapp.com",
  projectId: "write-me-ba896",
  storageBucket: "write-me-ba896.firebasestorage.app",
  messagingSenderId: "916036198399",
  appId: "1:916036198399:web:bad76aa55128b5847b11ca"
};


const app = initializeApp(firebaseConfig);

//google auth

const provider = new GoogleAuthProvider()
const auth = getAuth()

export const authWithGoogle = async() => {
  let user = null
  await signInWithPopup(auth,provider)
  .then((result)=>{
    user = result.user
  })
  .catch(err=>{
    console.log(err)
  })

  return user
}