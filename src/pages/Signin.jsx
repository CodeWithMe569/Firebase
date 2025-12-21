import { useState } from 'react';

import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { app } from '../firebase';

const auth = getAuth(app);

const SigninPage = () => {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');

    const signInUsingEmail = (e) => {
        e.preventDefault();

        if (email != '' && pass != '') {
            signInWithEmailAndPassword(auth, email, pass);
        }else {
            alert('Email and password cannot be empty');
        }
    }

    return (
        <>
            <h2>Sign In with firebase</h2>

            <form onSubmit={signInUsingEmail}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder='Enter your email' value={email} onChange={(e) => { setEmail(e.target.value) }} />

                <label htmlFor="pass">Password</label>
                <input type="password" id="pass" placeholder='Enter your password' value={pass} onChange={(e) => { setPass(e.target.value) }} />

                <button type="submit">Sign In</button>
            </form>
        </>
    )
}

export default SigninPage