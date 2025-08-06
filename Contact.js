function toggleSocialIcons() {
    const sci = document.querySelector('.sci');
    sci.style.display = (sci.style.display === 'none') ? 'flex' : 'none';
}
document.getElementById("contact-form").addEventListener("submit", async function(event) {
    event.preventDefault(); // stop default submit

    const form = event.target;
    const data = new FormData(form);

    try {
        const response = await fetch("https://formspree.io/f/mgvzndzw", {
            method: "POST",
            body: data,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            alert("Thank you! Your message has been sent.");
            form.reset();
        } else {
            alert("Oops! Something went wrong. Please try again later.");
        }
    } catch (error) {
        alert("There was an error submitting the form.");
        console.error(error);
    }
});

