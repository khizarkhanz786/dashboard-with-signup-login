

function signup() {
    
    let getname = document.getElementById('user')
    let getemail = document.getElementById('email')
    let getpass = document.getElementById('pass')

    localStorage.setItem("name" , getname.value)
    localStorage.setItem("email" , getemail.value)
    localStorage.setItem("pass" , getpass.value)

    alert("sign up is  complleted")
    location.href = "./signin.html"
}

function login() {
    let loginEmail = document.getElementById('l_email')
    let loginPass = document.getElementById('l_pass')

    let getemail = localStorage.getItem("email")
    let getpass = localStorage.getItem("pass")
    if (loginEmail.value == getemail && loginPass.value == getpass) {
        alert("login successfull ")
        location.href = "./dashboard.html"

    }
    else{
        alert("opps something is wrong ")
    }

}

function logout() {
    localStorage.clear()
    location.href = "./index.html"
}
 
function changeFocus(event, nextInputId) {
    if (event.key === "Enter") {
        
        event.preventDefault(); 
        
        document.getElementById(nextInputId).focus();
    }
}