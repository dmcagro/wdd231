const submissionDetails = document.querySelector("#submission-details");

const parameters = new URLSearchParams(window.location.search);

const fullname = parameters.get("fullname");
const email = parameters.get("email");
const phone = parameters.get("phone");
const programme = parameters.get("programme");
const message = parameters.get("message");

if (fullname && email && programme) {

    const details = [
        ["Full Name", fullname],
        ["Email Address", email],
        ["Phone Number", phone || "Not provided"],
        ["Programme of Interest", programme],
        ["Message", message || "No message provided"]
    ];

    const list = document.createElement("dl");
    list.classList.add("submission-list");

    details.forEach(([label, value]) => {
        const term = document.createElement("dt");
        term.textContent = label;

        const description = document.createElement("dd");
        description.textContent = value;

        list.appendChild(term);
        list.appendChild(description);
    });

    submissionDetails.replaceChildren(list);

} else {

    submissionDetails.textContent =
        "No complete enquiry information was received. Please return to the Student Showcase page and complete the form.";

}