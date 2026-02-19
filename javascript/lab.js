function showGreeting() {
  // Step 1: Get the name from the input field
  let name = document.querySelector("input").value;

  // Step 2: Create a greeting message using a variable
  let greeting = "Hello " + name + "!"
  
  // Step 3: Update the div element with the greeting message
  document.getElementById("greetingMessage").innerHTML = greeting;
  
}
