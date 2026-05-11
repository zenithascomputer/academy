const navEl = document.querySelector('.nav');
const hamburgerEl = document.querySelector('.hamburger');


hamburgerEl.addEventListener('click', () => {
    navEl.classList.toggle("nav--open");
    hamburgerEl.classList.toggle('hamburger--open');
});


navEl.addEventListener('click', () => {
     navEl.classList.remove("nav--open");
    hamburgerEl.classList.remove('hamburger--open');
});



const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "e3919c0d-5975-4ba2-9d6c-c87adb72dfb2");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});




// //REACT CODES BELOW

// import { useState } from 'react';

// export default function ContactForm() {
//   const [result, setResult] = useState("");

//   const onSubmit = async (event) => {
//     event.preventDefault();
//     const formData = new FormData(event.target);
//     formData.append("access_key", "e3919c0d-5975-4ba2-9d6c-c87adb72dfb2");

//     const response = await fetch("https://api.web3forms.com/submit", {
//       method: "POST",
//       body: formData
//     });

//     const data = await response.json();
//     setResult(data.success ? "Success!" : "Error");
//   };

//   return (
//     <form onSubmit={onSubmit}>
//       <input type="text" name="name" required/>
//       <input type="email" name="email" required/>
//       <textarea name="message" required></textarea>
//       <button type="submit">Submit</button>
//       <p>{result}</p>
//     </form>
//   );
// }