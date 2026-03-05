const input = document.getElementById("num-input");
const seeBtn = document.getElementById("see-btn");

seeBtn.addEventListener("click", async function (event) {
    event.preventDefault();
    const name = input.value;
    const url = `https://rickandmortyapi.com/api/character/?name=${name}`

    window.location.href = url;
})