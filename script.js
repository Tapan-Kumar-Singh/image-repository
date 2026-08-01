const BASE_URL = "images/";
const PUBLIC_BASE_URL = "https://tapan-kumar-singh.github.io/image-repository/";

const images = [
    "portfolio/profile-og-image.png",
    "portfolio/profile.png",
    "portfolio/ai-social-agent.png",
    "portfolio/argusnews.png",
    "portfolio/argus-app.png"
];

const gallery = document.getElementById("gallery");

images.forEach(file => {

    const relativeUrl = BASE_URL + file;
    const fullUrl = PUBLIC_BASE_URL + relativeUrl;

    gallery.innerHTML += `
        <div class="card">
            <img src="${relativeUrl}" loading="lazy">

            <div class="info">

                <div class="filename">
                    ${file}
                </div>

                <div class="url">
                    ${fullUrl}
                </div>

                <button onclick="copyUrl('${fullUrl}')">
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