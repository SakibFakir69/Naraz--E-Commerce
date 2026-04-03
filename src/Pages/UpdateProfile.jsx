import { useEffect, useState } from "react";
import register from "../../src/assets/RegisterForm.jpg";
import { Link } from "react-router";
import axios from "axios";

const UpdateProfile = () => {

  const [loginUser , setLoginUser ]= useState('');
  console.log("loginUser : ", loginUser)

  // const userId = user._id;    todo next topic must use
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [profile, setProfile] = useState({
    image: null,
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [imagePreviwe, setImagePreviwe] = useState("");


  // fetch single login user here get single user 
  useEffect(()=>{
    const fetchData = async() =>{
        await axios.get('https://api.escuelajs.co/api/v1/users/1')
        .then(res=> setLoginUser(res.data));

    
    }

    fetchData();
  
  },[]);


  // fetchProfile single here
  // const fetchProfile = async () => {
  //   setLoading(true);

  //   try {
  //     const res = await axios.get(`https://fakestoreapi.com/users/${userId}`);

  //     console.log(res?.data);

  //     setProfile(res.data);
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }

  //   // call function
  //   fetchProfile();
  // };

  // Handle Register
  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.username.value;
    const email = form.email.value;

    const password = form.password.value;
    const conformPassword = form.conformPassword.value;

    const file = file;

    const RegisterUserInfo = { name, email, password, file, conformPassword };

    console.log(RegisterUserInfo);

    // form data reset
    form.reset();

    // Post data to server
    // const res = await axios.post('https://fakestoreapi.com/userUpdate', RegisterUserInfo);

    // const users = await res?.data;
    // console.log(users);
  };



  return (
    <>
      <div className="hero  min-h-screen">
        <div className="hero-content  flex-col  lg:flex-row-reverse ">
          {/* left */}
          {/* <div className="flex-1">
            <img className="" src={register} alt="register" />
          </div> */}

          {/* Right */}
          <div className="card bg-base-100  flex-1 shrink-0 shadow-2xl">
            <div className="flex justify-around items-center mt-8">
              <div className="avatar avatar-online">
                <div className="w-24 rounded-full">
                  <img src={loginUser.avatar} />
                </div>
              </div>

              <h1 className="text-5xl font-bold text-center my-4 text-[#26dac8]">
                Update Profile
              </h1>
            </div>

            <form onSubmit={handleRegister} className="card-body">
              <fieldset className="fieldset">
                <div>
                  <label className="label text-2xl text-black">UserName</label>
                  <input
                    type="text"
                    name="username"
                    defaultValue={loginUser?.name}
                    className="input w-full text-xl focus:outline-none "
                    placeholder="Enter Your Name"
                    required={true}
                  />
                </div>

                <div>
                  <label className="label text-2xl text-black">Email</label>
                  <input
                    type="email"
                    name="email"
                    defaultValue={loginUser.email}
                    className="input w-full text-xl focus:outline-none"
                    placeholder="Enter Your Email"
                    required={true}
                  />
                </div>

                <div>
                  <label className="label text-2xl text-black">Password</label>
                  <input
                    type="password"
                    name="password"
                    defaultValue={loginUser.password}
                    className="input w-full focus:outline-none text-xl"
                    placeholder="Password"
                    required={true}
                  />
                </div>

                <div>
                  <label className="label text-2xl text-black">
                    Conform Password
                  </label>
                  <input
                    type="password"
                    name="conformPassword"
                    className="input w-full focus:outline-none text-xl"
                    placeholder="Password"
                    required={true}
                  />
                </div>

                <div>
                  <label className="label text-2xl text-black">
                    Change Picture
                  </label>
                  <input
                    type="file"
                    name="changePhoto"
                    className="input w-full focus:outline-none text-xl"
                    placeholder="changePhoto"
                    required={true}
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn text-2xl bg-[#26dac8] mt-4 min-w-2/4"
                  >
                    Update
                  </button>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateProfile;
