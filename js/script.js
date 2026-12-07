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

