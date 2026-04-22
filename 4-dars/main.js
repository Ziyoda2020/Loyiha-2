const start=document.querySelector(".start")
const reset=document.querySelector(".reset")
const taymer=document.querySelector(".taymer")
let count=15
start.addEventListener("click",()=>{
    const time=setInterval(()=>{
        taymer.textContent=count
        taymer.classList.add("yashil")
        count--
        if(count==0){
            clearInterval(time)
            taymer.textContent="Test tugadi"
        }
    },1000)
})

reset.addEventListener("click",()=>{
    count=15
    taymer.textContent=count
})