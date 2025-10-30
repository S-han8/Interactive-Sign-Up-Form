function validation(){

    var me= document.getElementById("me").value;
    var dad= document.getElementById("dad").value;
    var email= document.getElementById("email").value;
    var password= document.getElementById("password").value;
    var mahmoud= document.getElementById("mahmoud");

    mahmoud.setAttribute("class","zero")

    if(me=="" && dad==""  && email==""  && password==""){
        mahmoud.innerHTML="Please fill the form";
        return false;
    }else if(me==""){
        mahmoud.innerHTML="Enter your First Name";
        return false;
    }else if (me.length<2 || me.length>12){
        mahmoud.innerHTML="Your First Name Must be between 2-20 characters";
        return false;
    }else if(dad==""){
        mahmoud.innerHTML="Enter your Last Name";
        return false;
    }else if(dad.length<2 || dad.length>12){
        mahmoud.innerHTML="Your Last Name Must be between 2-20 characters";
        return false;
    }else if(email==""){
        mahmoud.innerHTML="Enter your email";
        return false;
    }else if(email.indexOf("@",3) == -1 || email.indexOf(".com") == -1){
        mahmoud.innerHTML="Enter Your Email coreectly";
        return false;
    }else if(password.length<8){
        mahmoud.innerHTML="password Must be at least 8 characters";
        return false;
    }

}