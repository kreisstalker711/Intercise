"use client";

import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCBZoNeti9413OZjxeWLtjX0aemM4WFMJ0",
  authDomain: "intercise-2a215.firebaseapp.com",
  projectId: "intercise-2a215",
  storageBucket: "intercise-2a215.firebasestorage.app",
  messagingSenderId: "484888021623",
  appId: "1:484888021623:web:f8f12dfdf4832794581472"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
