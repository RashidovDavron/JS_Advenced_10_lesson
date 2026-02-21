const tbody = document.querySelector("tbody");
const titleInput = document.getElementById("title");

let editingAlbumId = null;

const myModal = new bootstrap.Modal('#exampleModal', {
    keyboard: false
});

const getAlbums = async () => {
    try {
        const res = await axios.get(
            "https://jsonplaceholder.typicode.com/albums?_limit=10"
        );
        return res.data;
    } catch (error) {
        return [];
    }
};

const setAlbums = async () => {
    const albums = await getAlbums();
    tbody.innerHTML = "";

    albums.forEach((album, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${album.title}</td>
            <td>
                <button class="btn btn-dark btn-sm me-1"
                        onclick='editAlbum(${JSON.stringify(album)})'>
                    <i class="fa fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm"
                        onclick="deleteAlbum(${album.id})">
                    <i class="fa fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
};

const deleteAlbum = async (id) => {
    await axios.delete(
        `https://jsonplaceholder.typicode.com/albums/${id}`
    );
    alert("Album o‘chirildi");
    setAlbums();
};

const editAlbum = (album) => {
    editingAlbumId = album.id;
    titleInput.value = album.title;

    document.getElementById("exampleModalLabel").innerText = "Edit album";
    myModal.show();
};

const saveAlbum = async () => {

    if (editingAlbumId) {
        await axios.put(
            `https://jsonplaceholder.typicode.com/albums/${editingAlbumId}`,
            {
                title: titleInput.value,
                userId: 1
            }
        );

        alert("Album yangilandi");
        editingAlbumId = null;

    } else {
        await axios.post(
            "https://jsonplaceholder.typicode.com/albums",
            {
                title: titleInput.value,
                userId: 1
            }
        );

        alert("Album qo‘shildi");
    }

    titleInput.value = "";
    document.getElementById("exampleModalLabel").innerText = "Add new album";
    myModal.hide();
    setAlbums();
};

setAlbums();