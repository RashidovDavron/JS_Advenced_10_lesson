const getUsers = async () => {
    try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users")
        return res.data;
    } catch (error) {
        return [];
    }

}

const tbody = document.querySelector("tbody")

const setUsers = async () => {
    const users = await getUsers();
    console.log(users);
    tbody.innerHTML = `
    `;

    users.map((user, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
                <td class="fw-bold">${index + 1}</td>
                    <td class="fw-bold">${user.name}</td>
                    <td>${user.email}</td>
                    <td>
                        <a target="_blank" href="https://maps.google.com/?q=${user.address.geo.lat}, ${user.address.geo.lng}">
                            ${user.address.city} ${user.address.suite} ${user.address.street}
                        </a>
                    </td>
                    <td>${user.phone}</td>
                    <td><a target="_blank" href="https://.www.${user.website}">${user.website}</a></td>
                    <td>${user.company.name}</td>
                    <td >
                        <div class="d-flex h-100 align-items-center">
                             <button class="btn btn-dark p-1 me-1">
                            <i class="fa fa-edit" aria-hidden="true"></i>
                       </button>
                        <button class="btn btn-danger p-1" onClick="deleteUsers(${user.id})">
                            <i class="fa fa-trash " aria-hidden="true"></i>
                        </button>
                        </div>
                    </td>
        `;

        tbody.appendChild(row)
    })
}

const deleteUsers = async (id) => {
    try {
        const res = await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
        console.log(res);
        alert("Muvofiqiyatli o'chirildi");
        setUsers();
    } catch (error) {
        console.log(error);

    }
}

setUsers();

const fullName = document.getElementById("name");
const email = document.getElementById("email");
const website = document.getElementById("website");

const myModal = new bootstrap.Modal('#exampleModal', {
    keyboard: false
})

const postUser = async () => {
    try {
        const res = await axios.post("https://jsonplaceholder.typicode.com/users",
            {
                name: fullName.value,
                email: email.value + "gmail.com",
                website: website.value,
            });

        fullName.value = "";
        email.value = "";
        website.value = "";
        alert("Muvofaqiyatli qo'shildi")
        setUsers();
        myModal.hide();

    } catch (error) {

    }
}
