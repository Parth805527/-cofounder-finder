import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const signupForm = document.querySelector(".signup-form");
const loginForm = document.querySelector(".login-form");

/* Signup */
if (signupForm) {
  signupForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const fullName = signupForm.querySelector('input[placeholder="Full Name"]').value.trim();
    const email = signupForm.querySelector('input[placeholder="Email Address"]').value.trim();
    const password = signupForm.querySelector('input[placeholder="Password"]').value;
    const confirmPassword = signupForm.querySelector('input[placeholder="Confirm Password"]').value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(userCredential.user, {
        displayName: fullName
      });

      alert("Signup successful!");
      window.location.href = "login.html";

    } catch (error) {
      alert("Signup failed: " + error.message);
    }
  });
}

/* Login */
if (loginForm) {
  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = loginForm.querySelector('input[placeholder="Email Address"]').value.trim();
    const password = loginForm.querySelector('input[placeholder="Password"]').value;

    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login successful!");
      window.location.href = "dashboard.html";

    } catch (error) {
      alert("Login failed: " + error.message);
    }
  });
}