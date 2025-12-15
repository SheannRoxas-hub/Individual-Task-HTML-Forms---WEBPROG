 const form = document.querySelector('.regForm');
 const password = document.getElementById('password');
 const confirmPassword = document.getElementById('confirmpassword');
 const birthDate = document.getElementById('birthdate');

 form.addEventListener('submit', function(event) {
    event.preventDefault();

    if (password.value !== confirmPassword.value){
        alert('Passwords do not match');
        confirmPassword.focus();
        return;
    }

    form.submit();   
 });