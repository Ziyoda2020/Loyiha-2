const myform=document.querySelector(".myform")
const massege=document.querySelector(".massege")
const regEx=/^[a-zA-Z0-9]{6,8}$/;                                                                                        
myform.addEventListener("submit",(e)=>{
    e.preventDefault()
    const username=myform.username.value
    const result=regEx.test(username)
    if(result){
        massege.textContent="Malumot togri"
    }
    else{
        massege.textContent="Malumot notogri"
    }
})