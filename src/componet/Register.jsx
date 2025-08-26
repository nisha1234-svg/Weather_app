import React from 'react'

function Register() {
    return (
        <div >
            <form action="submit">
                <div >
                    <div>
                        <label htmlFor="name">name</label>
                        <input required type="name" />
                    </div>
                    <div>
                        <label required htmlFor="Email">Email</label>
                        <input type="Email" />
                    </div>
                    <div>
                        <label required htmlFor="password">password</label>
                        <input type="password" />
                    </div>
                    <button type='submit'>Register</button>
                </div>
            </form>
        </div>
    )
}

export default Register