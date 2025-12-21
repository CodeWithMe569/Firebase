import { useState } from 'react';

import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from '../firebase';

const auth = getAuth(app);

const SignupPage = () => {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');

    const signUpUsingEmail = (e) => {
        e.preventDefault();

        if (email != '' && pass != '') {
            createUserWithEmailAndPassword(auth, email, pass);
        }else{
            alert('Email and password cannot be empty');
        }
    }

    return (
        <>
            <h2>SignUp using email and password in firebase.</h2>

            <form onSubmit={signUpUsingEmail}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter your email" value={email} onChange={(e) => { setEmail(e.target.value) }} />

                <label htmlFor="pass">Password</label>
                <input type="password" id="pass" placeholder="Enter your password" value={pass} onChange={(e) => { setPass(e.target.value) }} />

                <button type="submit">Sign Up</button>
            </form>
        </>
    )
}

export default SignupPage