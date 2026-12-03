function bigText(){
	document.getElementById('text').style.fontSize='20px';
	document.getElementById('text2').style.fontSize='20px';
	
}
function restMode(){
	document.getElementById('text').style.fontSize='16px';
	document.getElementById('text2').style.fontSize='16px';
	document.getElementById('news').style.backgroundColor='white';
	document.getElementById('text').style.color='black';
	document.getElementById('text2').style.color='black'
}
function nightMode(){
	document.getElementById('news').style.backgroundColor='black';
	document.getElementById('text').style.color='white';
	document.getElementById('text2').style.color='white';

}
function validateForm(){
	 const name = document.getElementById("name").value.trim();
	const nameErr = document.getElementById("name-error");

	const teammember = document.getElementById("teammember").value;
	const teammemberErr = document.getElementById("teammember-error");

	const message = document.getElementById("message").value.trim();
	const messageErr = document.getElementById("message-error");

	let isValid = true;


	nameErr.textContent = "";
	teammemberErr.textContent = "";
	messageErr.textContent = "";
// Validate name
	if (name === "") {
		nameErr.textContent = "Please enter your name";
		isValid = false;
}

// Validate team member
	if (teammember === "") {
		teammemberErr.textContent = "Please select a team member";
		isValid = false;
}

// Validate message
	if (message === "") {
		messageErr.textContent = "Please enter your message";
		isValid = false;
}

// Check validation result
	if (isValid) {
		alert("Message sent , thank you!");
		return true;
		} 
	else {
    return false;
  }
}
