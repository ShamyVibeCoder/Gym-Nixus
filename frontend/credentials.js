class Credentials {
  async sendSignUpToBackend(){
    this.response = await fetch("http://127.0.0.1:3000/api/data", {
    method: "POST",
    headers: {
      "Content-Type" : "application/json"
    },
    body: JSON.stringify({first_name:this.first_name, name:this.name, email:this.email, birth_date:this.birth_date, password:this.password })
  })
}

  signup_pressed(){
   this.first_name = document.getElementById("first_name").value
   this.name = document.getElementById("name").value
   this.email = document.getElementById("email").value
   this.birth_date = document.getElementById("birth_date").value
   this.password = document.getElementById("password").value
   console.log(this.password)
   if (this.password.length >= 8 && this.first_name.length >= 1 && this.name.length >= 1 && this.birth_date.includes("-") && this.email.includes("@")){
     console.log("you're good to go")
     this.sendSignUpToBackend()
   }
  else{
    console.log("you're fucked buddy")
  }
}


  signup(){
    this.signup_button = document.getElementById("signup");
    console.log(this.signup_button)
    this.signup_button.addEventListener("click", () => credentials.signup_pressed())
  }
}
const credentials = new Credentials()
credentials.signup()