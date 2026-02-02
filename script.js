function login(){
  let u = user.value;
  let p = pass.value;

  if(u==="student" && p==="1234"){
    sessionStorage.setItem("user",u);
    location.href="index.html";
  }else{
    msg.innerText="Invalid login ❌";
  }
}

function logout(){
  sessionStorage.clear();
  location.href="login.html";
}