var userName = document.getElementById("full-name");
var userPhone = document.getElementById("phone-number");
var userEmail = document.getElementById("Email-address");

var contactArr = JSON.parse(localStorage.getItem("contacts")) ?? [];
var currentIndex = null;

displayContact();
updateContactsCount();

function addContact() {

    var userContact = {
        name: userName.value,
        phone: userPhone.value,
        email: userEmail.value
    };

    if (currentIndex === null) {
        
        contactArr.push(userContact);
    } else {
       
        contactArr[currentIndex] = userContact;
        currentIndex = null;
    }

    localStorage.setItem("contacts", JSON.stringify(contactArr));
    displayContact();
    updateContactsCount();
    contactReset();
}


function updateContactsCount() {
    document.getElementById("total").innerText = contactArr.length;
}


function displayContact(){
    var searchContact = document.getElementById("searchInput");
    var searchValue = searchContact.value.toLowerCase();

    document.getElementById("tBody").innerHTML = "";

    for(var i = 0; i < contactArr.length; i++){

        if(
            contactArr[i].name.toLowerCase().includes(searchValue) ||
            contactArr[i].phone.includes(searchValue) ||
            contactArr[i].email.toLowerCase().includes(searchValue)
        ){
            document.getElementById("tBody").innerHTML += `
            <tr>
                <td>${i}</td>
                <td>${contactArr[i].name}</td>
                <td>1${contactArr[i].phone}</td>
                <td>${contactArr[i].email}</td>
                <td>
                    <button onclick="editContact(${i})" class="btn btn-outline-warning">Update</button>
                </td>
                <td>
                    <button onclick="deletecontacts(${i})" class="btn btn-outline-danger">Delete</button>
                </td>
            </tr>
            `;
        }
    }
}


function editContact(contactIndex) {
    currentIndex = contactIndex;

    userName.value = contactArr[contactIndex].name;
    userPhone.value = contactArr[contactIndex].phone;
    userEmail.value = contactArr[contactIndex].email;
}

function deletecontacts(contactIndex) {
    contactArr.splice(contactIndex, 1);
    localStorage.setItem("contacts", JSON.stringify(contactArr));
    displayContact();
    updateContactsCount();

}

function contactReset() {
    userName.value = "";
    userPhone.value = "";
    userEmail.value = "";
}



  // Swal.fire({ // title: "Are you sure?", // text: "You won't be able to revert this!", // icon: "warning", // showCancelButton: true, // confirmButtonColor: "#3085d6", // cancelButtonColor: "#d33", // confirmButtonText: "Yes, delete it!" // }).then((result) => { // if (result.isConfirmed) { contactArr.splice(contactIndex, 1) localStorage.setItem("contacts", JSON.stringify(contactArr)); displayContact(); // Swal.fire({ // title: "Deleted!", // text: "Your file has been deleted.", // icon: "success" // }); // } // }); } function contactReset () { userName.value = ""; userPhone.value= ""; userEmail.value = ""; } // function contactValidation(userName,userPhone,userEmail) { // var userNametregx = /^[a-zA-Z\s]{3,30}$/; // var userPhoneregx = /^01[0125][0-9]{8}$/; // var userEmailregx = /^(?!\.)[a-zA-Z0-9._%+-]+@gmail\.com$/ // var errors = {} // if(!userNametregx.test(userName)){ // errors.userName = "Enter Valid Name" // } // if(!userPhoneregx.test(userPhone)){ // errors.userPhone = "Enter Valid PhoneNumber "; // } // if (!userEmailregx.test(userEmail)){ // errors.userEmail= "Enter valid Email" // } // return errors ; // }
  // var errors = contactValidation(userContact.name, userContact.phone, userContact.email) // if(!errors.userName && !errors.userPhone && !errors.userEmail){ contactArr.push(userContact); localStorage.setItem("contacts",JSON.stringify(contactArr)); displayContact() contactReset () // } else{ // var alerts = document.getElementsByClassName("alert"); // for (var i = 0; i < alerts.length; i++) { // alerts[i].classList.remove("d-none"); // } // }