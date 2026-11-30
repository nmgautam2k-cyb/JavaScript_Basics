let loginMix={
    login(){
        console.log(`${this.name} logged in sucessfully`);    }
}

class Admin{
    constructor(name){
        this.name=name;
    }
}

class user extends Admin{
    constructor(name){
        super(name);
        this.name=name;
    }
}
Object.assign(Admin.prototype,loginMix);
Object.assign(user.prototype,loginMix);

let user1 = new user("Gautam");
let admin1 =new Admin("Gokul");

console.log(admin1 instanceof Admin);

user1.login();
admin1.login();