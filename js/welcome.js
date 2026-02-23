// Get the modal
var modal = document.getElementById("myModal");

//display modal if cookie not already consent
var cookie_consent = getCookie('consent-allowed');
if (!cookie_consent) {
    modal.style.display = "block";
}

// Get the <span> element that closes the modal
var btnDecline = document.getElementsByClassName("btn-decline")[0];
var btnAllow = document.getElementsByClassName("btn-allow")[0];



// When the user clicks on <span> (x), close the modal
btnDecline.onclick = function () {
    modal.style.display = "none";
    setCookie('consent-allowed', 'false', 7);
}
btnAllow.onclick = function () {
    modal.style.display = "none";
    //set a cookie to get info about the user session
    setCookie('consent-allowed', 'true', 7);
}


function setCookie(name, value, days) {
    var expires = "";
    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}
function getCookie(name) {
    var nameEQ = name + "=";
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}
function eraseCookie(name) {
    document.cookie = name + '=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
}

// When the user clicks anywhere outside of the modal, close it
// window.onclick = function(event) {
//   if (event.target == modal) {
//     modal.style.display = "none";
//   }
// }