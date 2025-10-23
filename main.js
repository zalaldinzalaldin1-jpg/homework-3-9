async function getUser() {
    try {
        const response = await fetch('https://68f9f712ef8b2e621e7e3b96.mockapi.io/users')
        const data = await response.json();
        const userList = document.getElementById('users');
        data.forEach(el => {
            const userCard = document.createElement('div');
            userCard.classList.add('userCard');
            userCard.innerHTML = `
            <img src="${el.image}">
            <div>
                <p><b>ID:</b> ${el.id}</p>
                <p><b>Full name:</b> ${el.fullName}</p>
                <p><b>Addres:</b> ${el.addres}</p>
                <p><b>Email:</b> ${el.email}</p>
                <p><b>Phone number:</b> ${el.phoneNumber}</p>
            </div>
            `;
            userList.appendChild(userCard);
        })
    } catch (error) {
        console.log('Danggg', error);
        const errorMessage = document.createElement('h1');
        errorMessage.textContent = `Malumotlarni olip kelishta hato yuz berdi !!!`;
        errorMessage.classList.add('error');
        document.body.append(errorMessage)
    }
}
getUser().then(console.log)
    .catch(console.log)