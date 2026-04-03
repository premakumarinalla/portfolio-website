function toggleSkills() {
    let section = document.getElementById("skills-section");

    if (section.style.display === "none" || section.style.display === "") {
        section.style.display = "grid";   // show as grid
    } else {
        section.style.display = "none";   // hide
    }
}