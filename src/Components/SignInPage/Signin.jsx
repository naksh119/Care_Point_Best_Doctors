import "./Signin.css";
import { useState } from "react";
function Signin({ SigninPopup, setSigninPopup }) {
  function hidePopup() {
    setSigninPopup(false);
  }

  const [formdata,setFormdata]=useState({
    name:"",
    email:"",
    password:"",
    dateOfBirth:""
  });

  function inputhandler(e) {
    // console.log(e.target.value);
    const {name,value}=e.target;
    setFormdata({...formdata,[name]:value});
  }

  function submitHandler(e) {
    e.preventDefault();
    console.log(formdata);
    setFormdata({
      name:"",
      email:"",
      password:"",
      dateOfBirth:""
    })
  }

  return (
    <div>
      {SigninPopup && (
        <div
          id="signin"
          className="h-[500px] w-[800px] absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]
         bg-white  opacity-100 shadow-2xl shadow-black-600 rounded-4xl"
        >
          <button
            className="bg-[#1a9bdc] rounded-md h-[50px] w-[50px]  absolute top-[50px] right-[50px]"
            onClick={hidePopup}
          >
            ❌
          </button>

          <div id="signin" className="h-full w-full flex justify-center items-center bg-white gap-5">
            <div className="flex min-h-full flex-col gap-5 justify-center px-6 py-12 lg:px-8">
              <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                  src="images/logo.png"
                  alt="Your Company"
                  className="mx-auto h-10 w-auto flex justify-center items-center gap-40"
                />
                <br />
                <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-black">
                  Sign in to your account
                </h2>
              </div>

              <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <form action="#" method="POST" className="mt-20">
                  <div >
                    <label
                      htmlFor="username"
                      className="block text-sm/6 font-medium text-gray-500"
                    >
                      User Name
                    </label>
                    <div className="mt-2">
                      <input
                        id="username"
                        type="text"
                        value={formdata.name}
                        name="name"
                        required
                        placeholder="Enter user name here"
                        className="block w-full rounded-md bg-[#1a9bdc] px-3 py-1.5 text-base text-white outline-1 -outline-offset-1
                         outline-white/10 placeholder:text-white focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                         onChange={inputhandler}
                      />
                    </div>
                  </div>
                  <div >
                    <label
                      htmlFor="email"
                      className="block text-sm/6 font-medium text-gray-500"
                    >
                      Email address
                    </label>
                    <div className="mt-2">
                      <input
                        id="email"
                        onChange={inputhandler}
                        type="email"
                        name="email"
                        value={formdata.email}
                        required
                        placeholder="Enter email here"
                        className="block w-full rounded-md bg-[#1a9bdc] px-3 py-1.5 text-base text-white outline-1 -outline-offset-1
                         outline-white/10 placeholder:text-white focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-20 justify-between">
                      <label
                        htmlFor="password"
                        className="block text-sm/6 font-medium text-gray-500"
                      >
                        Password
                      </label>
                      <div className="text-sm">
                        <a
                          href="#"
                          className="font-semibold text-indigo-400 hover:text-indigo-300"
                        >
                          Forgot password?
                        </a>
                      </div>
                    </div>
                    <div className="mt-2">
                      <input
                        id="password"
                        onChange={inputhandler}
                        type="password"
                        name="password"
                        value={formdata.password}
                        required
                        placeholder="Enter password here"
                        className="block w-full rounded-md bg-[#1a9bdc] px-3 py-1.5 text-base text-white outline-1 -outline-offset-1
                         outline-white/10 placeholder:text-white focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                      />
                    </div>
                  </div>
                   <div >
                    <label
                      htmlFor="date"
                      className="block text-sm/6 font-medium text-gray-500"
                    >
                      Date of Birth
                    </label>
                    <div className="mt-2">
                      <input
                        id="date"
                        onChange={inputhandler}
                        type="date"
                        name="dateOfBirth"
                        value={formdata.dateOfBirth}
                        required
                        className="block w-full rounded-md bg-[#1a9bdc] px-3 py-1.5 
                        text-base text-white outline-1 -outline-offset-1 outline-white/10
                         focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                      />
                    </div>
                    <br />
                  </div>
                  <div>
                    <button
                      onClick={submitHandler}
                      type="submit"
                      className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                      Sign in
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Signin;
