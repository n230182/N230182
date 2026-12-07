//time based greeting
const greeting = document.getElementById("greeting");
const currentHour = new Date().getHours();
if(currentHour < 12){
    greeting.textContent = "Good morning, I am Vyshnavi";
}
else if(currentHour < 16){
    greeting.textContent = "Good afternoon, I am Vyshnavi";
}
else{
    greeting.textContent = "Good evening, I am Vyshnavi";
}

//dark mode
const themeButton = document.querySelector(".theme-btn");
themeButton.addEventListener("click", function(){
document.body.classList.toggle("dark-mode");
if(document.body.classList.contains("dark-mode")) {
    themeButton.textContent = "Light";
}
else{
    themeButton.textContent = "Dark";
}
});