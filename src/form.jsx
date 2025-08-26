import React from 'react'

function form() {
  return (
    <div>
       <form action="submit">
          <label> username
            <input type ="text">username</input>
            
          </label>
          <lable>email
            <input type ="text">email</input>

          </lable>
          <lable>password
            <input type ="text">password</input>

          </lable>
          <button>submit</button>


        </form>

    </div>
  )
}

export default form