const menuicon = document.querySelector('#menu-icon');
const navlinks = document.querySelector('nav');

menuicon.onclick= () => {
    navlinks.classList.toggle('active');
}
document.getElementById("download-cv").onclick = () => {
    window.location.href = "Shreejita_Resume.pdf";
};
document.getElementById("reach-out").addEventListener("click", () => {
    window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=shreejita.tech@gmail.com",
        "_blank"
    );
});