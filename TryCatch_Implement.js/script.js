let form = document.getElementById("form");
let msg = document.getElementById("msg");

class nameError extends Error {
  constructor(message) {
    super(message);
    this.name = "Invalid Name";
  }
}
class emailError extends Error {
  constructor(message) {
    super(message);
    this.name = "Invalid Email";
  }
}
class UnameError extends Error {
  constructor(message) {
    super(message);
    this.name = "Username Error";
  }
}
class PassError extends Error {
  constructor(message) {
    super(message);
    this.name = "Password is invalid";
  }
}
class ConfirmPassError extends Error {
  constructor(message) {
    super(message);
    this.name = "Password Mismatch";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let userName = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value;
  let ConfirmPass = document.getElementById("confirmPass").value;

  msg.innerHTML = "";

  try {
    if (name.length < 5) {
      throw new nameError("Name must contain at least 5 characters");
    }
    if (!email.endsWith("@gmail.com")) {
      throw new emailError("Email must end with @gmail.com");
    }
    if (userName.length < 5) {
      throw new UnameError("Username must contain at least 5 characters");
    }
    if (pass.length < 8) {
      throw new PassError("Password must contain at least 8 characters");
    }
    if (pass !== ConfirmPass) {
      throw new ConfirmPassError("Passwords do not match");
    }

    let userData={
      name:name,
      email:email,
      username:userName,
      passw:pass
    };

    localStorage.setItem("userData",JSON.stringify(userData));
    display();

    msg.innerHTML = "Registration successful!";
    msg.style.color = "lightgreen";
  } catch (error) {
    if (error instanceof nameError) {
      msg.innerHTML = error.message;
    } else if (error instanceof emailError) {
      msg.innerHTML = error.message;
    } else if (error instanceof UnameError) {
      msg.innerHTML = error.message;
    } else if (error instanceof PassError) {
      msg.innerHTML = error.message;
    } else if (error instanceof ConfirmPassError) {
      msg.innerHTML = error.message;
    } else {
      msg.innerHTML = "Something went wrong!";
    }
    msg.style.color = "red";
  }
});

function display(){
  let res=JSON.parse(localStorage.getItem("userData"));
  if(res){
    document.getElementById("Dname").textContent="Name: "+res.name;

    document.getElementById("Demail").textContent="Email: "+res.email;
    document.getElementById("Dusername").textContent="Username: "+res.username;
  }
}


let clearbtn=document.getElementById("clear");

clearbtn.addEventListener('click',()=>{
  localStorage.removeItem("userData");
  form.reset();

  document.getElementById("Dname").textContent="";
  document.getElementById("Demail").textContent="";
  document.getElementById("Dusername").textContent="";
})