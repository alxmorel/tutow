
// Get the modal
var modal = document.getElementById("myModal");
var modalSignIn = document.getElementById("modal_signIn");
var modalSignUp = document.getElementById("modal_signUp");
var modalInscription = document.getElementById("modal_inscription");
//display modal if cookie not already consent
var cookie_consent = getCookie('consent-allowed');
if (!cookie_consent) {
    modal.classList.toggle("open");
}

// Get the <span> element that closes the modal
var btnDecline = document.getElementsByClassName("btn-decline")[0];
var btnAllow = document.getElementsByClassName("btn-allow")[0];
var btnSignInTutow = document.getElementsByClassName("btn_signIn_tutow")[0];
var btnDayselection = document.getElementsByClassName("btn_day")[0];
var btnMonthselection = document.getElementsByClassName("btn_month")[0];
var btnYearselection = document.getElementsByClassName("btn_year")[0];
var btnPrefixselection = document.getElementsByClassName("phone_input_prefix")[0];

var btnDayValue = document.getElementsByClassName("btn_day_value")[0];
var hoverDaySelection = document.getElementsByClassName("btn_day_hover")[0];
var btnMonthValue = document.getElementsByClassName("btn_month_value")[0];
var hoverMonthSelection = document.getElementsByClassName("btn_month_hover")[0];
var btnYearValue = document.getElementsByClassName("btn_year_value")[0];
var hoverYearSelection = document.getElementsByClassName("btn_year_hover")[0];
var btnPrefixValue = document.getElementsByClassName("btn_prefix_value")[0];
var hoverPrefixSelection = document.getElementsByClassName("btn_prefix_hover")[0];
var btnPhoneValue = document.getElementsByClassName("code_phone")[0];

var container_telephone = document.getElementsByClassName("container_telephone_inputs")[0]
var container_email = document.getElementsByClassName("container_email_inputs")[0]

//Trigger click to show selected dropDown and hide other ones
function ShowDropDown(idDropDown) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
            openDropdown.classList.remove('show');
        }
    }
    document.getElementById(idDropDown).classList.toggle("show");
}


// Close the dropdown if the user clicks outside of it
window.onclick = function (event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        var i;
        for (i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}


function toggleSendPhoneCode(event) {
    var eventValue = event.srcElement.innerText;

    if (event.target.parentNode.id == "day_hover_dropdown") {
        console.log("new day ! : ", eventValue);
        btnDayValue.innerHTML = eventValue;
    }
    if (event.target.parentNode.id == "month_hover_dropdown") {
        console.log("new month ! : ", eventValue);
        btnMonthValue.innerHTML = eventValue;
    }
    if (event.target.parentNode.id == "year_hover_dropdown") {
        console.log("new year ! : ", eventValue);
        btnYearValue.innerHTML = eventValue;
    }
    if (event.target.parentNode.id == "prefix_hover_dropdown") {
        console.log("new prefix ! : ", eventValue);
        var result = COUNTRY_PREFIX_CODES_NAME.filter(obj => obj.code == eventValue);
        if (result.length != 0) {
            var countryName = result[0].name + " " + eventValue;
            console.log("countryName is : ", countryName);
            btnPrefixValue.innerHTML = countryName;
        }
    }
    // if (btnPhoneValue.innerHTML != "" && dayValue != "" && monthValue != "" && yearValue != "") {
    //     console.log("It worked ! ")
    // }
}

function showEmailModalForm() {
    container_email.classList.toggle("show");
    container_telephone.classList.toggle("show");
    // if (container_telephone.style.display == "flex") {
    //     container_telephone.style.display = "none";
    //     container_email.style.display = "flex";
    // } else {
    //     container_telephone.style.display = "flex";
    //     container_email.style.display = "none";
    // }
}

// When the user clicks on <span> (x), close the modal
btnDecline.onclick = function () {
    modal.classList.toggle("open");
    setCookie('consent-allowed', 'false', 7);
}
btnAllow.onclick = function () {
    modal.classList.toggle("open");
    //set a cookie to get info about the user session
    setCookie('consent-allowed', 'true', 7);
}

// btnSignInTutow.onclick = function () {
//     modalSignIn.style.display = "flex";
// }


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

function openSignInModal() {
    modalSignIn.classList.toggle("open");
    modalSignUp.classList.remove("open");
    // modalSignIn.style.display = "flex";
}

function openSignUpModal() {
    // modalSignUp.style.display = "flex";
    modalSignUp.classList.toggle("open");
    modalSignIn.classList.toggle("open");
}

function openProfilePage(user) {

}

function openInscriptionModal() {
    // modalInscription.style.display = "flex";
    modalInscription.classList.toggle("open");
    modalSignIn.classList.toggle("open");
    container_telephone.classList.toggle("show");
}

function closeSignInModal() {
    //modalSignIn.style.display = "none";
    modalSignIn.classList.toggle("open");
}

function closeSignUpModal() {
    //modalSignUp.style.display = "none";
    modalSignUp.classList.toggle("open");
    modalSignIn.classList.toggle("open");
}

function closeInscriptionModal() {
    // modalInscription.style.display = "none";
    modalInscription.classList.toggle("open");
}

//send email 

//update this with your js_form selector
// var form_id_js = "javascript_form";

// var data_js = {
//     "access_token": "{your access token}" // sent after you sign up
// };

// function js_onSuccess() {
//     // remove this to avoid redirect
//     window.location = window.location.pathname + "?message=Email+Successfully+Sent%21&isError=0";
// }

// function js_onError(error) {
//     // remove this to avoid redirect
//     window.location = window.location.pathname + "?message=Email+could+not+be+sent.&isError=1";
// }

// var sendButton = document.getElementById("js_send");

// function js_send() {
//     sendButton.value = 'Sending…';
//     sendButton.disabled = true;
//     var request = new XMLHttpRequest();
//     request.onreadystatechange = function () {
//         if (request.readyState == 4 && request.status == 200) {
//             js_onSuccess();
//         } else
//             if (request.readyState == 4) {
//                 js_onError(request.response);
//             }
//     };

//     var subject = document.querySelector("#" + form_id_js + " [name='subject']").value;
//     var message = document.querySelector("#" + form_id_js + " [name='text']").value;
//     data_js['subject'] = subject;
//     data_js['text'] = message;
//     var params = toParams(data_js);

//     request.open("POST", "https://postmail.invotes.com/send", true);
//     request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");

//     request.send(params);

//     return false;
// }

// sendButton.onclick = js_send;

// function toParams(data_js) {
//     var form_data = [];
//     for (var key in data_js) {
//         form_data.push(encodeURIComponent(key) + "=" + encodeURIComponent(data_js[key]));
//     }

//     return form_data.join("&");
// }

// var js_form = document.getElementById(form_id_js);
// js_form.addEventListener("submit", function (e) {
//     e.preventDefault();
// });
