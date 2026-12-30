
import React from "react";
function Registration() {
  return (
    <div>
      <h2>Registration Form</h2>

      <form>
        <label>Full Name:</label>
        <input type="text" placeholder="Enter Full Name" />
        <br /><br />

        <label>Email Address:</label>
        <input type="email" placeholder="Enter Email Address" />
        <br /><br />

        <label>Phone Number:</label>
        <input type="tel" placeholder="Enter Phone Number" />
        <br /><br />

        <label>Password:</label>
        <input type="password" placeholder="Enter Password" />
        <br /><br />

        <label>Confirm Password:</label>
        <input type="password" placeholder="Confirm Password" />
        <br /><br />

        <label>Gender:</label>
        <input type="radio" name="gender" /> Male
        <input type="radio" name="gender" /> Female
        <input type="radio" name="gender" /> Other
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Registration;
