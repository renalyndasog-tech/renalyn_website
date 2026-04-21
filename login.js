function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let savedUser = localStorage.getItem("username");
    let savedPass = localStorage.getItem("password");

    if(user === savedUser && pass === savedPass){
        localStorage.setItem("loggedIn","true");
        window.location.href = "index.html";
    }else{
        document.getElementById("error").innerText = "Invalid login!";
    }
}