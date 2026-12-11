import { useMutation } from "@tanstack/react-query"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api from "../Api/axion"
import { toast } from "sonner"
import axios from "axios"
import Loading from "../Loading"



export default function SignupAndLogin() {

    const [left, setLeft] = useState(false)

    const [checkPass, setCheckPass] = useState(false)


    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    const [email2, setEmail2] = useState("")
    const [password2, setPassword2] = useState("")


    const navigate = useNavigate()

    
    const Signup = useMutation({
        mutationFn: async(data: {
            email: string,
            password: string 
        }) => {
            const response = await api.post("/Auth/Signup", data)
            return response.data
        },
        onSuccess: (data) => {
            toast.success(data.message)
            localStorage.setItem("AccessToken", data.accessToken)
            navigate("/profile")
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                const mainError = error.response?.data 

                if (mainError?.message) {
                    toast.error(error.response?.data?.message)
                }
                else if (mainError?.errors) {
                    const errors = Object.values(mainError.errors).flat().slice(0, 2).reverse()

                    errors.forEach((message) => {
                        toast.error(String(message))
                    })
                }
                else {
                    toast.error("مشکلی پیش امد. دوباره امتحان کنید")
                }
            }
            else {
                toast.error("مشکلی پیش امد. دوباره امتحان کنید")
            }
        }
    })

    const Login = useMutation({
        mutationFn: async(data: {
            email: string,
            password: string 
        }) => {
            const response = await api.post("/Auth/Login", data)
            return response.data
        },
        onSuccess: (data) => {
            toast.success(data.message)
            localStorage.setItem("AccessToken", data.accessToken)
            navigate("/profile")
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                const mainError = error.response?.data


                if (mainError?.message) {
                    toast.error(error.response?.data?.message)
                }

                else if (mainError?.errors) {
                    const totalError = Object.values(mainError.errors).flat().slice(0, 2).reverse()

                    totalError.forEach((message) => {
                        toast.error(String(message))
                    })
                }
                else {
                    toast.error("مشکلی پیش امد. دوباره امتحان کنید")
                }
                
            }
            else {
                toast.error("مشکلی پیش امد. دوباره امتحان کنید")
            }
        }
    })

    return (
        <div className="signup_login">
            <div className="signup_login_select_b">
                <button className="signup_login_btn" onClick={() => {
                    setLeft(true)
                }}>دخول</button>
                <button className="signup_login_btn" onClick={() => {
                    setLeft(false)
                }}>ثبت نام</button>
                <span className={`on_btn ${left ? "on_btn_get_right" : ""}`}></span>
            </div>
            {
                left === false
                ? (
                    <div className="total_signup_login_div">
                        <h3 className="title">ثبت نام</h3>
                        <div className="">
                            <h4>ایمیل:</h4>
                            <input type="email" placeholder="نام کاربری" className="auth_in" value={email} onChange={(e) => setEmail(e.target.value)} />
                            <h4>رمز عبور:</h4>
                            <div className="relt">
                                <input type={checkPass ? "text" : "password"} placeholder="رمز عبور" className={`auth_in`} value={password} onChange={(e) => setPassword(e.target.value)} />
                                <button className="eye_btn" onClick={() => setCheckPass(!checkPass)}>
                                    {
                                        checkPass
                                        ? <EyeOff size={18}/>
                                        : <Eye size={18}/>
                                    }
                                </button>
                            </div>
                        </div>
                        <div className="total_finihsing">
                            <button className="finish_btn" onClick={() => {
                                Signup.mutate({
                                    email,
                                    password
                                })
                            }}>
                                ثبت نام
                            </button>
                            <p>قصد ثبت نام ندارم <Link to={"/"} className="home_link">خانه</Link></p>
                            
                        </div>
                    </div>
                )
                : (
                    <div className="total_signup_login_div">
                        <h3 className="title2">ورود</h3>
                        <div className="">
                            <h4>ایمیل:</h4>
                            <input type="email" placeholder="نام کاربری" className="auth_in" value={email2} onChange={(e) => setEmail2(e.target.value)} />
                            <h4>رمز عبور:</h4>
                            <div className="relt">
                                <input type={checkPass ? "text" : "password"} placeholder="رمز عبور" className={`auth_in`} value={password2} onChange={(e) => setPassword2(e.target.value)} />
                                <button className="eye_btn" onClick={() => setCheckPass(!checkPass)}>
                                    {
                                        checkPass
                                        ? <EyeOff size={18}/>
                                        : <Eye size={18}/>
                                    }
                                </button>
                            </div>
                        </div>
                        <div className="total_finihsing">
                            <button className="finish_btn" onClick={() => {
                                Login.mutate({
                                    email: email2,
                                    password: password2
                                })
                            }}>
                                ورود
                            </button>
                            <p>قصد ورود ندارم <Link to={"/"} className="home_link">خانه</Link></p>
                            
                        </div>
                    </div>
                )
            }
            {
                (Signup.isPending || Login.isPending) && <Loading />
            }
        </div>





    )







}











