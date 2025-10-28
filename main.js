

var path = window.location.pathname;
var page = path.substring(path.lastIndexOf("/") + 1);

function showMessage(text, color, element) {
  element.textContent = text;
  element.style.color = color;
}

if (page === "signup.html") {
  var nameInput = document.getElementById("name");
  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var msg = document.getElementById("msg");
  var btn = document.getElementById("signupBtn");

  btn.addEventListener("click", function() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (!name || !email || !password) {
      showMessage("All fields are required!", "red", msg);
      return;
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      showMessage("Invalid email format!", "red", msg);
      return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(function(u) {
      return u.email === email;
    })) {
      showMessage("Email already registered!", "red", msg);
      return;
    }

    users.push({ name: name, email: email, password: password });
    localStorage.setItem("users", JSON.stringify(users));

    showMessage("Registration successful! Redirecting...", "green", msg);

    setTimeout(function() {
      window.location.href = "login.html";
    }, 1500);
  });
}


if (page === "login.html") {
  var msg = document.getElementById("msg");
  var btn = document.getElementById("loginBtn");

  btn.addEventListener("click", function() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var users = JSON.parse(localStorage.getItem("users")) || [];

  
    var user = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
        user = users[i];
        break;
      }
    }

    if (!user) {
      showMessage("Invalid email or password!", "red", msg);
    } else {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      window.location.href = "home.html";
    }
  });
}


if (page === "home.html") {
  var currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  var msg = document.getElementById("welcomeMsg");
  var logoutBtn = document.getElementById("logoutBtn");

  if (currentUser && currentUser.name) {
    msg.textContent = "Welcome, " + currentUser.name + "!";
  } else {

    window.location.href = "login.html";
  }

  logoutBtn.addEventListener("click", function() {
    
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
  });
}
