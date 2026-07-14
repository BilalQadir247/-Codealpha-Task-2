let display = document.getElementById('display');
 
 function appendToDisplay(input) {
 	if (display.value === "Error") display.value = "";
 		display.value += input
 }

function calculate() {
	try{
		display.value = eval(display.value)

	}catch (erroe){
       display.value = "Error"
	}
}
function clearDisplay() {
	display.value = ""
}
function deleteLast() {
	display.value = display.value.slice(0,-1);
}