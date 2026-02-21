const container = document.getElementById("photoContainer");

// default albumId = 1
const albumId = 1;

const getPhotos = async () => {
    try {
        const res = await axios.get(
            `https://jsonplaceholder.typicode.com/photos?albumId=${albumId}&_limit=8    `
        );
        return res.data;
    } catch (error) {
        return [];
    }
};

const setPhotos = async () => {
    const photos = await getPhotos();
    container.innerHTML = "";

    photos.forEach(photo => {

        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

        col.innerHTML = `
            <div class="card h-100 shadow-sm photo-card">
                <img src="${photo.thumbnailUrl}" 
                     class="card-img-top" 
                     alt="${photo.title}">
                
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title text-truncate">
                        ${photo.title}
                    </h6>

                    <a href="${photo.url}" 
                       target="_blank"
                       class="btn btn-dark btn-sm mt-auto">
                        View Full
                    </a>
                </div>
            </div>
        `;

        container.appendChild(col);
    });
};

setPhotos();