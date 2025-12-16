const cl = console.log;

const signUpForm = document.getElementById('signUpForm');
const signUpEmail = document.getElementById('signUpEmail');
const signUpPassword = document.getElementById('signUpPassword');
const signUpUserRole = document.getElementById('signUpUserRole');

const AUTH_URL = `https://auth-git-main-iamrkjs-projects.vercel.app`;
const LOGIN_URL = `${AUTH_URL}/api/auth/login`;
const SIGN_UP_URL = `${AUTH_URL}/api/auth/register`;

function snackBar(title,icon){
    Swal.fire({
        title,
        icon,
        timer : 2000
    })
}

// SIGN_UP Functionality

async function onSignUp(eve){
    eve.preventDefault();
    try{

        let obj = {
             email : signUpEmail.value,
             password : signUpPassword.value,
             userRole : signUpUserRole.value
        }

        let res = await fetch(SIGN_UP_URL,{
            method : "POST",
            body : JSON.stringify(obj),
            headers : {
                    "content-type" : "application/json"
            }
        })

        let data = await res.json();

        if(!res.ok){

            let err= data.error||data.message || res.statusText || `Something went wrong while creating new Account`
            throw new Error(err)
        }

        
        snackBar(`Account created successfully !!!`,'success')
        signUpForm.reset();
    }catch(err){
        snackBar(err,'error')
    }
}


signUpForm.addEventListener('submit',onSignUp);






// LOGIN FUNCTIONALITY


const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');

const onLogin = async (eve) => {
    eve.preventDefault();

    try{
        let obj = {
            email : loginEmail.value,
            password : loginPassword.value
        }

        let res = await fetch(LOGIN_URL,{
            method : "POST",
            body : JSON.stringify(obj),
            headers : {
                "content-type" : "application/json"
            }
        })

        let data = await res.json();
       
        cl(data);

        if(!res.ok){
            let err = data.error || data.message || res.statusText || `Something went wrong !!!`;
            throw new Error(err)
        }
        
        localStorage.setItem('token',data.token);
        localStorage.setItem('userRole',data.userRole);

        window.location.href = `dashboard.html`;


    }catch(err){
        snackBar(err.message,'error')
    }
}

loginForm.addEventListener('submit',onLogin);