class User {
    constructor(name, adress, username,email,role){
      this.name = name;
      this.adress = adress;
      this.username = username;
      this.email = email;
      this.role = role;
    }

    write(text){
        let h1 = document.createElement("h1");
        h1.textContent = text;
        h1.style.color = `${this.name} : ${text}`;
        document.body.appendChild(h1);
    }
}

let user1 = new User("Huzaifa", "abcd", "huza0071", "demo@demo.com", "student");

