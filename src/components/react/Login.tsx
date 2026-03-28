import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Loader from "./Loader";
import { authClient } from "@/lib/auth-client";
import { MdOutlineErrorOutline } from "react-icons/md";

interface State<T> {
  get: T;
  set: React.Dispatch<React.SetStateAction<T>>;
}

interface AppFormData {
  email: State<string>;
  username: State<string>;
  password: State<string>;
}

const classNames = {
  input:
    "w-full py-0.5 px-1.5 outline-1 outline-neutral-600 rounded-sm focus:outline-white",
  button:
    "w-full py-1 px-1.5 text-center border border-white rounded-sm hover:bg-white hover:text-black\
    transition-colors duration-200 ease-out cursor-pointer",
};

const Login = () => {
  const [formType, setFormType] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onFormSubmit = async (ev: React.SubmitEvent) => {
    const login = async () => {
      try {
        const res = await authClient.signIn.email({
          email,
          password,
        })

        if (res.error) {
          setError(res.error.message || "Failed to login. Try again.")
          return
        }

        window.location.reload()
      }catch (e: any) {
        console.log(e)
        setError(e.message || "Failed to login. Try again.")
      }
    }
    
    const signup = async () => {
      try {
        const res = await authClient.signUp.email({
          email,
          name: username,
          password
        })

        if (res.error) {
          setError(res.error.message || "Failed to signup. Try again.")
          return
        }

        setFormType("login")
      }catch (e: any) {
        console.log(e)
        setError(e.message || "Failed to login. Try again.")
      }
    }

    ev.preventDefault()
    setLoading(true)

    if (formType === "login") {
      await login()
    }else {
      await signup()
    }

    setLoading(false)
  }

  return (
    <div className="w-screen h-screen grid grid-cols-1 place-items-center p-2">
      <div className="relative w-full max-w-115 h-auto bg-neutral-600 rounded-md p-0.5 overflow-hidden">
        <AnimatedBackground />
        <div className="relative w-full min-h-50 bg-black py-1 px-2 rounded-[inherit] flex flex-col items-center z-10">
          <p className="text-3xl font-bold mb-2">
            {formType === "login" ? "Login" : "Signup"}
          </p>
          <form className="w-full" onSubmit={onFormSubmit}>
            {formType === "login" ? (
              <LoginForm
                formType={{ get: formType, set: setFormType }}
                formData={{
                  email: {
                    get: email,
                    set: setEmail
                  },
                  password: {
                    get: password,
                    set: setPassword
                  }
                }}
                showPassword={{ get: showPassword, set: setShowPassword }}
              />
            ) : (
              <SignupForm
                formType={{ get: formType, set: setFormType }}
                formData={{
                  email: {
                    get: email,
                    set: setEmail
                  },
                  username: {
                    get: username,
                    set: setUsername
                  },
                  password: {
                    get: password,
                    set: setPassword
                  }
                }}
                showPassword={{ get: showPassword, set: setShowPassword }}
              />
            )}
          </form>
          {error && (
            <p className="p-1 mb-2 w-full text-red-500 bg-red-950/80 flex items-center gap-1 rounded-sm">
              <MdOutlineErrorOutline size={20} />
              {error}
            </p>
          )}
          {loading && (
            <div className="absolute inset-0 bg-black/50 z-100 grid grid-cols-1 place-items-center">
              <Loader />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const LoginForm = ({
  formType,
  formData,
  showPassword,
}: {
  formType: State<"login" | "signup">;
  formData: Omit<AppFormData, "username">;
  showPassword: State<boolean>;
}) => {
  return (
    <>
      <div>
        <label className="text-sm text-neutral-200" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          className={classNames.input}
          value={formData.email.get}
          onChange={(ev: React.ChangeEvent<HTMLInputElement>) => formData.email.set(ev.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <label className="text-sm text-neutral-200" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type={showPassword.get ? "text" : "password"}
          className={classNames.input}
          value={formData.password.get}
          onChange={(ev: React.ChangeEvent<HTMLInputElement>) => formData.password.set(ev.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={showPassword.get}
            onChange={(ev: React.ChangeEvent<HTMLInputElement>) => {
              showPassword.set(!showPassword.get);
            }}
          />
          <span className="pl-1 text-[0.7rem] text-neutral-200">
            Show Password
          </span>
        </label>
      </div>
      <div className="mt-3">
        <button type="submit" className={classNames.button}>
          Login
        </button>
        <button
          type="button"
          className="text-center block m-auto text-sm mt-2 mb-2 text-neutral-200 hover:text-white
            hover:underline cursor-pointer"
          onClick={() => formType.set("signup")}
        >
          Don't have an account? Sign Up
        </button>
      </div>
    </>
  );
};

const SignupForm = ({
  formType,
  formData,
  showPassword,
}: {
  formType: State<"login" | "signup">;
  formData: AppFormData;
  showPassword: State<boolean>;
}) => {
  return (
    <>
      <div>
        <label className="text-sm text-neutral-200" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          className={classNames.input}
          value={formData.email.get}
          onChange={(ev: React.ChangeEvent<HTMLInputElement>) => formData.email.set(ev.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <label className="text-sm text-neutral-200" htmlFor="username">
          Username
        </label>
        <input
          id="username"
          name="username"
          className={classNames.input}
          value={formData.username.get}
          onChange={(ev: React.ChangeEvent<HTMLInputElement>) => formData.username.set(ev.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <label className="text-sm text-neutral-200" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type={showPassword.get ? "text" : "password"}
          className={classNames.input}
          value={formData.password.get}
          onChange={(ev: React.ChangeEvent<HTMLInputElement>) => formData.password.set(ev.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={showPassword.get}
            onChange={(ev: React.ChangeEvent<HTMLInputElement>) =>
              showPassword.set(!showPassword.get)
            }
          />
          <span className="pl-1 text-[0.7rem] text-neutral-200">
            Show Password
          </span>
        </label>
      </div>
      <div className="mt-3">
        <button className={classNames.button}>Signup</button>
        <button
          type="button"
          className="text-center block m-auto text-sm mt-2 mb-2 text-neutral-200 hover:text-white
            hover:underline cursor-pointer"
          onClick={() => formType.set("login")}
        >
          Have an account? Log In
        </button>
      </div>
    </>
  );
};

const AnimatedBackground = () => {
  const ref = useRef<HTMLDivElement>(null!);

  useGSAP(() => {
    const tl = gsap.timeline({ repeat: -1, paused: true });

    tl.add(
      gsap.to(ref.current, {
        left: "100%",
        duration: 10,
        delay: 1,
        ease: "power1",
      })
    ).set(ref.current, { left: "-100%" });
  });

  return (
    <div ref={ref} className="absolute left-0 top-0 w-full h-full">
      <div className="left-bar absolute left-0 top-0 w-0.5 h-full bg-cyan-50"></div>
      <div className="top-bar absolute left-0 top-0 w-full h-0.5 bg-cyan-50"></div>
      <div className="right-bar absolute right-0 top-0 w-0.5 h-full bg-cyan-50"></div>
      <div className="bottom-bar absolute left-0 bottom-0 w-full h-0.5 bg-cyan-50"></div>
    </div>
  );
};

export default Login;
