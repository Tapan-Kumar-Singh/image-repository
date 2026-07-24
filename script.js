const BASE_URL = "https://tapan-kumar-singh.github.io/image-repo/images/portfolio/";

const images = [
    "profile.jpg",
    "banner.png",
    "logo.webp",
    "og-image.jpg"
];

const gallery = document.getElementById("gallery");

images.forEach(file => {

    const url = BASE_URL + file;

    gallery.innerHTML += `
        <div class="card">
            <img src="${url}" loading="lazy">

            <div class="info">

                <div class="filename">
                    ${file}
                </div>

                <div class="url">
                    ${url}
                </div>

                <button onclick="copyUrl('${url}')">
                    Copy URL
                </button>

            </div>
        </div>
    `;
});

function copyUrl(url){
    navigator.clipboard.writeText(url);
    alert("Copied!");
}