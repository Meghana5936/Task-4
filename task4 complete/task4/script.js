function validateForm(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let bio = document.getElementById("bio").value;

if(name === "" || email === "" || bio === ""){
alert("Please fill all fields");
return false;
}

if(!email.includes("@")){
alert("Enter valid email");
return false;
}

if(bio.length > 6){
alert("Bio should be maximum 6 characters");
return false;
}

alert("Form submitted successfully!");

return false;

}