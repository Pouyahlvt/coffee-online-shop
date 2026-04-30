import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { fakeUser } from "../Data/data";

console.debug(motion);

const idAcount = 7;

export const LogInPage = () => {
  const [logIn, setlogIn] = useState(true);
  const [hoverAni, setHoverAni] = useState(false);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [conpassword, setConpassword] = useState("");
  const [users, setUsers] = useState(() => {
    const users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
  });
  const [error, setError] = useState("");
  const [alert, setAlert] = useState(false);
  const navigate = useNavigate();

  const handlLogIn = () => {
    const user = fakeUser.find(
      (a) =>
        (a.username === username || a.email === username) &&
        a.password === password,
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));

      navigate(`/person/${user.username}`);
    } else {
      setError("Username or password is wrong :(");
      setAlert(true);
    }
  };

  const handleSingUp = () => {
    if (
      users &&
      username.length > 0 &&
      email.slice(-10) === "@gmail.com" &&
      password === conpassword
    ) {
      const user = {
        id: idAcount ,
        slug: `${username + 1}`,
        username: username,
        password: password,
        email: email,
        logIn: true,
        address: [],
        shopBag: [],
        delivered: [],
      };

      setUsers([...users, user]);

      localStorage.setItem("users", JSON.stringify(users))

      localStorage.setItem("user" , JSON.stringify(user))

      navigate(`/person/${user.username}`);
    }else{
      (password !== conpassword) ? setError('Your Password is wrong :( ') :
      (username.length === 0 && username === " ") ? setError('Choose a Username :)') :
      (email.slice(-10) !== "@gmail.com") ? setError("your Email is not correct :/") :
      setError("Something Wrong !")

      setAlert(true)
    }
  };

  return (
    <div className="flex w-full h-screen overflow-hidden transition-all duration-200 ">
      <Alert handleClick={() => setAlert(false)} text={error} state={alert} />
      <button
        onClick={(e) => {
          e.preventDefault();
          navigate(-1);
        }}
        className="absolute text-5xl text-[#ac866d] max-sm:text-[#382206] left-5 top-2 cursor-pointer active:scale-95 duration-200 ease-in-out">
        ←
      </button>
      <div
        onMouseEnter={() => setHoverAni(false)}
        onMouseLeave={() => setHoverAni(true)}
        id="Wellcome"
        className={`grid  max-sm:hidden max-lg:w-[40%] w-[60%]
       h-screen bg-[#6f4e37] transition-all duration-500 ease-in-out overflow-hidden`}>
        <img
          className={`col-start-1 row-start-1 w-full h-full object-cover `}
          src="./public/image slider/gradient.png"
        />
        <div className="col-start-1 row-start-1 justify-center w-full h-screen">
          <motion.img
            initial={{ opacity: 0, y: -200 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, delay: 0 },
            }}
            viewport={{ once: 1 }}
            className={`h-70 mx-auto flex ${!hoverAni ? "animate-pulse" : ""}`}
            src="./public/image slider/image-beans.png"
            alt=""
          />
          {logIn && (
            <motion.p
              initial={{ opacity: 0, y: -70 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { delay: 0.4, duration: 0.2 },
              }}
              className={`text-center text-6xl max-lg:text-4xl font-semibold cursor-default tracking-tight text-[#ac866d]`}>
              {"Nice to see you again :)"}
            </motion.p>
          )}
          {!logIn && (
            <motion.p
              initial={{ opacity: 0, y: -70 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { delay: 0.4, duration: 0.2 },
              }}
              className={`text-center text-6xl max-lg:text-4xl font-semibold cursor-default tracking-tight text-[#ac866d]`}>
              {"Wellcome :)"}
            </motion.p>
          )}
          <div className="flex justify-center">
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{
                opacity: 1,
                x: 0,
                transition: { duration: 0.2, delay: 0.4 },
              }}
              className="absolute mx-auto bottom-2 text-center text-[#ac866d] tracking-tight cursor-default">
              {"Dont have an accounts ? "}
              <span
                onClick={() => setlogIn(!logIn)}
                className="cursor-pointer hover:border-b-2">
                {logIn ? "Sign Up" : "Log In"}
              </span>
            </motion.p>
          </div>
        </div>
      </div>
      {/* The Form Section 📝 */}
      <motion.div
        className={`max-sm:w-full max-lg:w-[60%] w-[40%] 
      h-screen bg-[#ac866d]
      transition-all duration-500 ease-in-out`}>
        {/* page for log In 🥹 */}
        {logIn && (
          <>
            <div className="w-full h-fit flex">
              <h1 className="mt-5 mx-auto text-4xl text-[#382206] font-semibold">
                Log In
              </h1>
            </div>
            <form action="">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.2, delay: 0 },
                }}>
                {
                  <InputMaker
                    handleChange={(e) => setUsername(e.target.value)}
                    type={"text"}
                    label={"Username"}
                    placeHolder={"Username or Email"}
                    id={1}
                  />
                }
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.2, delay: 0.2 },
                }}>
                {
                  <InputMaker
                    handleChange={(e) => setPassword(e.target.value)}
                    label={"Password"}
                    placeHolder={"Enter your password"}
                    type={"password"}
                    id={2}
                  />
                }
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: -15 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.1, delay: 0.4 },
                }}
                onClick={(e) => {
                  e.preventDefault();
                  handlLogIn();
                  console.log(`username: ${username} , password: ${password}`);
                }}
                className={`flex border-4 border-[#382206] rounded-md justify-center
             text-2xl max-sm:text-xl text-[#ac866d] bg-[#382206]  mt-12 max-sm:mt-7 w-[90%]
              mx-auto h-12 cursor-pointer active:scale-98 
              transition-all duration-150 ease-in-out hover:-tracking-tighter`}
                type="submit">
                {"Log In "}{" "}
                <span
                  className="hover:tracking-tighter
              transition-all duration-150 ease-in-out ml-2">
                  {":)"}
                </span>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: -15 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.1, delay: 0.6 },
                }}
                onClick={(e) => {
                  e.preventDefault();
                }}
                className={`flex border-4 border-[#382206] rounded-md justify-center
             text-2xl max-sm:text-xl text-[#ac866d] bg-[#382206]  mt-7 w-[90%]
              mx-auto h-12 cursor-pointer active:scale-98 
              transition-all duration-150 ease-in-out hover:-tracking-tighter `}>
                Log in with Google{" "}
                <span
                  className="hover:tracking-tighter
              transition-all duration-150 ease-in-out ml-2">
                  {":/"}
                </span>
              </motion.button>
            </form>
            <div className="flex justify-center sm:hidden ">
              <motion.p
                initial={{ opacity: 0, x: -50 }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.2, delay: 0.4 },
                }}
                className="absolute mx-auto bottom-2 mt-5 text-center text-[#382206] tracking-tight cursor-default">
                {logIn
                  ? "Dont have an accounts ? "
                  : "Already have an account ? "}
                <span
                  onClick={() => setlogIn(!logIn)}
                  className="cursor-pointer hover:border-b-2">
                  {logIn ? "Sign Up" : "Log In"}
                </span>
              </motion.p>
            </div>
          </>
        )}
        {!logIn && (
          <>
            <div className="w-full h-fit flex">
              <h1 className="mt-5 mx-auto text-4xl text-[#382206] font-semibold">
                Sign Up
              </h1>
            </div>
            <form>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.2, delay: 0 },
                }}>
                {
                  <InputMaker
                    type={"text"}
                    label={"Email"}
                    placeHolder={"Enter your Email :)"}
                    id={1}
                    handleChange={(e) => setEmail(e.target.value)}
                  />
                }
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.2, delay: 0.2 },
                }}>
                {
                  <InputMaker
                    type={"text"}
                    label={"Username"}
                    placeHolder={"Enter your username"}
                    id={1}
                    handleChange={(e) => setUsername(e.target.value)}
                  />
                }
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.2, delay: 0.4 },
                }}>
                {
                  <InputMaker
                    label={"Password"}
                    placeHolder={"Enter your password"}
                    type={"password"}
                    id={2}
                    handleChange={(e) => setPassword(e.target.value)}
                  />
                }
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.2, delay: 0.6 },
                }}>
                {
                  <InputMaker
                    label={"confirm Password"}
                    placeHolder={"Enter your password again"}
                    type={"password"}
                    id={2}
                    handleChange={(e) => setConpassword(e.target.value)}
                  />
                }
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: -15 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.1, delay: 0.8 },
                }}
                onClick={(e) => {
                  e.preventDefault();
                  handleSingUp();
                }}
                className={`flex border-4 border-[#382206] rounded-md justify-center
             text-2xl max-sm:text-xl text-[#ac866d] bg-[#382206]  mt-12 max-sm:mt-7 w-[90%]
              mx-auto h-12 cursor-pointer active:scale-98 
              transition-all duration-150 ease-in-out hover:-tracking-tighter`}
                type="submit">
                {" Sign Up "}{" "}
                <span
                  className="hover:tracking-tighter
              transition-all duration-150 ease-in-out ml-2">
                  {":)"}
                </span>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: -15 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.1, delay: 1 },
                }}
                onClick={(e) => {
                  e.preventDefault();
                }}
                className={`flex border-4 border-[#382206] rounded-md justify-center
             text-2xl max-sm:text-xl text-[#ac866d] bg-[#382206]  mt-7 w-[90%]
              mx-auto h-12 cursor-pointer active:scale-98 
              transition-all duration-150 ease-in-out hover:-tracking-tighter `}>
                sign up with Google{" "}
                <span
                  className="hover:tracking-tighter
              transition-all duration-150 ease-in-out ml-2">
                  {":/"}
                </span>
              </motion.button>
            </form>
            <div className="flex justify-center sm:hidden">
              <motion.p
                initial={{ opacity: 0, x: -50 }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.2, delay: 0.4 },
                }}
                className="absolute mx-auto bottom-2 mt-5 text-center text-[#382206] tracking-tight cursor-default">
                {logIn
                  ? "Dont have an accounts ? "
                  : "Already have an account ? "}
                <span
                  onClick={() => setlogIn(!logIn)}
                  className="cursor-pointer hover:border-b-2">
                  {logIn ? "Sign Up" : "Log In"}
                </span>
              </motion.p>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export const InputMaker = ({
  label,
  type,
  placeHolder,
  id,
  handleChange = () => {},
}) => {
  const [active, setActive] = useState(null);

  return (
    <div className="relative mt-2 pt-10 max-sm:pt-7">
      <p
        className={`absolute text-2xl text-[#382206]  w-fit px-2 
        transition-all duration-300 ease-in-out cursor-default max-sm:text-xl     
        font-bold ${active === id ? "bottom-12 ml-7 bg-transparent" : "bottom-8 ml-10 bg-[#ac866d]"}`}>
        {label}
      </p>
      <input
        onChange={handleChange}
        onClick={(e) => {
          e.preventDefault();
          setActive(id);
        }}
        className="text-[#382206] font-semibold flex mx-auto w-[90%] h-12 pl-3 rounded-md
        border-4 border-[#382206] focus:outline-0"
        type={type}
        placeholder={placeHolder}
      />
    </div>
  );
};

const Alert = ({ handleClick = () => {}, state, text }) => {
  return (
    <div
      className={`absolute overflow-hidden shadow-2xl/40 flex justify-center items-center pl-4 rounded-md border-l-4 
            transition-all duration-200 ease-in-out z-100
            w-80 h-18 inset-0 top-2.5 mx-auto text-xl border-[#382206] text-[#382206] bg-[#ac866d]
            ${state ? "translate-y-0" : "-translate-y-[220%]"} 
        `}>
      <p className={`wrap-break-word cursor-default font-semibold`}>{text}</p>
      <button
        onClick={(e) => {
          e.preventDefault();
          handleClick();
        }}
        className={`rotate-45 ml-auto mr-2 text-5xl cursor-pointer mb-1.5
            active:scale-90 transition-all duration-150 ease-in-out`}>
        +
      </button>
    </div>
  );
};
