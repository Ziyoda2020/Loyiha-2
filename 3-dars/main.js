
const input = document.querySelector("input")
const myform = document.querySelector(".myform")
const list = document.querySelector("ol")
const mevalar=["olma","anor","nok"]
const meva = JSON.parse(localStorage.getItem("mevalar")) || []
const render = () => {
  list.innerHTML = ""
  meva.forEach((item) => {
    list.innerHTML +=
     `<li>${item}</li>`
  })
}
myform.addEventListener("submit", (e) => {
  e.preventDefault()
  const text = myform.text.value
  meva.push(text)
  localStorage.setItem("mevalar", JSON.stringify(meva))
  myform.reset()
  render()
})
render()