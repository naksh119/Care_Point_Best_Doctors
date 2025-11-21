import {useState } from "react";
import axios from "axios";
// import "./Login.css";

function Login({ LoginPopup, setLoginPopup }) {

  function hidePopup() {
    setLoginPopup(false);
  }

  const [formdata, setFormdata] = useState({
    email: "",
    password: "",
  });
  // console.log(formdata)

  function inputHandler(event){
    const {name,value}=event.target;
    setFormdata((prevalue)=>{
      return{
        ...prevalue,
        [name]:value,
      }
    })
  }

  async function submit(event){
    event.preventDefault();
    try{
    const response= await axios.post("http://localhost:3000", formdata,{
      headers: {
        "Content-Type": "application/json",
      },
    },{withCredentials:true});
      console.log("response", response.data);
      alert("Login Successful");
      hidePopup();
    }
    catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Login failed");
    }
    setFormdata({
      email: "",
      password: "",
    })
  }

  return (
    <div>
      {LoginPopup && (
        <div
          id="signin"
          className="h-[500px] w-[800px] absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]
          shadow-2xl shadow-black-600 rounded-4xl"
        >
          <button
            className="bg-[#1a9bdc] rounded-md h-[50px] w-[50px]  absolute top-[50px] right-[50px]"
            onClick={hidePopup}
          >
            ❌
          </button>

          <div
            id="login"
            className="h-full w-full flex justify-center rounded-4xl items-center bg-white gap-5"
          >
            <div className="flex min-h-full flex-col gap-5 justify-center px-6 py-12 lg:px-8">
              <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                  src="images/logo.png"
                  alt="Your Company"
                  className="mx-auto h-10 w-auto flex justify-center items-center gap-40"
                />
                <br />
                <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-black">
                  Login in to your account
                </h2>
              </div>

              <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm flex flex-col gap-20 justify-center items-center">
                <form
                  action="#"
                  method="POST"
                  className="mt-20"
                >
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm/6 font-medium text-gray-500"
                    >
                      Email address
                    </label>
                    <div className="mt-2">
                      <input
                        id="text"
                        type="email"
                        name="email"
                        value={formdata.email}
                        placeholder="Enter Email"
                        className="block w-full rounded-md bg-[#1a9bdc] px-3 py-1.5 text-base text-white outline-1 -outline-offset-1
                         outline-white/10 placeholder:text-white focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                         onChange={inputHandler}
                      />
                    </div>
                  </div>
                  <br />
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
                        type="password"
                        name="password"
                        value={formdata.password}
                        placeholder="Enter Password"
                        onChange={inputHandler}
                        className="block w-full rounded-md bg-[#1a9bdc] border/5 px-3 py-1.5 text-base text-white outline-1 
                        -outline-offset-1 outline-white/10 placeholder:text-white focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                      />
                    </div>
                  </div>
                  <br />
                  <div>
                    <button
                     onClick={submit}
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

export default Login;
