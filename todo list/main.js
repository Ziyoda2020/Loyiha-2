const soat = document.querySelector(".hour")
const min = document.querySelector(".minute")
const sec = document.querySelector(".secund")
setInterval(() => {
    let data = new Date()
    let hour = data.getHours()
    let minute = data.getMinutes()
    let secund = data.getSeconds()
    soat.textContent = hour
    min.textContent = minute < 10 ? "0" + minute : minute
    sec.textContent = secund < 10 ? "0" + secund : secund
}, 1000)
// ==========================
const day = document.querySelector(".day")
const mon = document.querySelector(".mon")
const year = document.querySelector(".year")
setInterval(() => {
    let kun = new Date()
    let day1 = kun.getDate()
    let mon1 = kun.getMonth() < 10 ? "0" + (kun.getMonth() + 1) : kun.getMonth()
    let year1 = kun.getFullYear()
    day.textContent = day1
    mon.textContent = mon1
    year.textContent = year1
}, 1000)