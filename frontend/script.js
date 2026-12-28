function date(){
  let date_div = document.getElementById("date")
  const today = new Date().toLocaleDateString("fr-CA", {
    dateStyle: "full"
  }).toLowerCase();
  date_div.innerHTML = (today)
  console.log(date_div)
};

function profile(){
  const profile_button = document.getElementById("profile");
  profile_button.addEventListener("click", () =>{
    const register_box = document.getElementById("register")
    if (getComputedStyle(register_box).display === "none"){
      register_box.style.display = "flex"}
    else{
      register_box.style.display = "none"
    };

    console.log("Login/signup menu toggled");
  });
};

profile();
date();
