const myform = document.querySelector(".myform")
const massege = document.querySelector(".massege")
const regEx = /^[a-zA-Z0-9]{6,8}$/
const input = myform.username;
const list = document.querySelectorAll("li")

myform.addEventListener("submit", (e) => {
    e.preventDefault()
    const username = myform.username.value
    const result = regEx.test(username)
    if (result) {
        massege.textContent = "Malumot togri"
    }
    else {
        massege.textContent = "Malumot notogri"
    }
})

myform.addEventListener("keyup", (e) => {
    const natija = regEx.test(e.target.value)
    if (natija) {
        e.target.classList.add("success")
        e.target.classList.remove("error")
    }
    else {
        e.target.classList.add("error")
        e.target.classList.remove("success")
    }
})



myform.addEventListener("keyup", (e) => {
    const natija = regEx.test(e.target.value)
    if (/[A-Z]/.test(e.target.value)) {
        list[0].classList.add("yashil")
        list[0].classList.remove("qizil")
    }
    else {
        list[0].classList.add("qizil")
        list[0].classList.remove("yashil")
    }

    if (/[a-z]/.test(e.target.value)) {
        list[1].classList.add("yashil")
        list[1].classList.remove("qizil")
    }
    else {
        list[1].classList.add("qizil")
        list[1].classList.remove("yashil")
    }

    if (/[0-9]/.test(e.target.value)) {
        list[2].classList.add("yashil")
        list[2].classList.remove("qizil")
    }
    else {
        list[2].classList.add("qizil")
        list[2].classList.remove("yashil")
    }

    if (/[*#%@^]/.test(e.target.value)) {
        list[3].classList.add("yashil")
        list[3].classList.remove("qizil")
    }
    else {
        list[3].classList.add("qizil")
        list[3].classList.remove("yashil")
    }

    if (/[6,7]/.test(e.target.value)) {
        list[4].classList.add("yashil")
        list[4].classList.remove("qizil")
    }
    else {
        list[4].classList.add("qizil")
        list[4].classList.remove("yashil")
    }
})




















































































































































































































































































































































































