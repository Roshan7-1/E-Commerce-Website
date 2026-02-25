const API = "http://localhost:5000/api";

async function login(){

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  if(!email || !password){
    msg.innerText = "⚠ Please fill all fields";
    return;
  }

  const res = await fetch(`${API}/login`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.text();

  if(data === "Login success"){

    localStorage.setItem("user", email);

    window.location.href = "index.html";

  }else{
    msg.innerText = "❌ Invalid Credentials";
  }
}

async function register(){

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  if(!email || !password){
    msg.innerText = "⚠ Enter email & password first";
    return;
  }

  await fetch(`${API}/register`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ email, password })
  });

  msg.innerText = "✅ Account created! Now login.";
}
