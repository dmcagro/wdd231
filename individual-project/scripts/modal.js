const courseDialog = document.querySelector("#course-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDetails = document.querySelector("#dialog-details");
const closeButton = document.querySelector("#close-dialog");

// Open course details
export function openCourseModal(course) {

    dialogTitle.textContent = course.title;

    dialogDetails.innerHTML = `
        <p><strong>Category:</strong> ${course.category}</p>
        <p><strong>Level:</strong> ${course.level}</p>
        <p><strong>Duration:</strong> ${course.duration}</p>
        <p><strong>Training Format:</strong> ${course.format}</p>
        <p>${course.description}</p>
    `;

    courseDialog.showModal();
}

// Close modal
closeButton.addEventListener("click", () => {
    courseDialog.close();
});

// Close when clicking outside the dialog
courseDialog.addEventListener("click", (event) => {
    if (event.target === courseDialog) {
        courseDialog.close();
    }
});