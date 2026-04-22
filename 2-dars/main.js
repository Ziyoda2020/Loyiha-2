const keypress=document.querySelector(".keypress")
window.addEventListener("keyup",(e)=>{
    keypress.innerHTML=`
         <div class="keyboard">
            <div class="key">
                <h3>Code:${e.code}</h3>
            </div>
            <div class="key">
                <h3>keyCode:${e.keyCode}</h3>
            </div>
            <div class="key">
                <h3>key:${e.key}</h3>
            </div>
        </div>
    `
})

const age=20
age>18
 ? console.log("Siz 18 yoshdan kattasiz")
 : console.log("Siz 18 yoshdan kichiksiz");
 
 
