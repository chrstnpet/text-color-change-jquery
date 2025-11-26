$(document).ready(function() {
    const colors = ["black", "blue","green"];
    let index = 0;

    setInterval(function() {
        $("#text").css("color", colors[index]);
        index = (index + 1) % colors.length;
    }, 1000);
});