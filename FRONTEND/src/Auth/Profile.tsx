import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import Loading from "../Loading";
import { LogOut, UserRound } from "lucide-react";
import api from "../Api/axion";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";



export default function Profile() {

    const queryClient = useQueryClient()

    const {data, isLoading} = useQuery({
        queryKey: ["profile"],
        queryFn: async() => {
            const response = await api.get("/Auth/profile");
            return response.data;
        }
    })

    const email = data?.email ?? "لاگ این نکرده اید..."

    const navigate = useNavigate()

    const ref = useRef<HTMLDivElement>(null)


    const [size, setSize] = useState(0)


    const [editEmail, setEditEmail] = useState("")

    const [OldPassword, setOldPassword] = useState("")
    const [NewPassword, setNewPassword] = useState("")
    const [ConfirmPassword, setConfirmPassword] = useState("")



    useEffect(() => {
        ref.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        })
    }, [])


    const Logout = useMutation({
        mutationFn: async() => {
            const response = await api.post("/Auth/RefreshToken/Logout")
            localStorage.removeItem("AccessToken");
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data?.message)
            localStorage.removeItem("AccessToken")
            navigate("/Auth")
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                const mainError = error.response?.data

                if (mainError?.message) {
                    toast.error(error.response?.data?.message)
                }
                else if (mainError?.errors) {
                    const finalError = Object.values(mainError?.errors).flat().splice(0, 2).reverse()
                    toast.error(String(finalError))
                }
                else {
                    toast.error("مشکلی پیش امد. دوباره امتحان کنید")
                }
            }
            else {
                toast.error("مشکلی پیش امد. دوباره امتحان کنید");
            }
        }
    })

    const EditEmail = useMutation({
        mutationFn: async(data: {
            email: string
        }) => {
            const response = await api.patch("/Auth/EditEmail", data)
            return response.data
        },
        onSuccess: (data) => {
            toast.success(data?.message)
            queryClient.invalidateQueries({
                queryKey: ["profile"]
            })
            setSize(0)
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                const mainError = error.response?.data

                if (mainError?.message) {
                    toast.error(error.response?.data?.message)
                }
                else if (mainError?.errors) {
                    const finalError = Object.values(mainError?.errors).flat().splice(0, 2).reverse()
                    toast.error(String(finalError))
                }
                else {
                    toast.error("مشکلی پیش امد. دوباره امتحان کنید")
                }
            }
            else {
                toast.error("مشکلی پیش امد. دوباره امتحان کنید");
            }
        }
    })

    const EditPass = useMutation({
        mutationFn: async(data: {
            OldPassword: string,
            NewPassword: string,
            ConfirmPassword: string 
        }) => {
            const response = await api.post("/Auth/EditPassword", data)
            return response.data
        },
        onSuccess: (data) => {
            toast.success(data?.message)
            setSize(0)
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                const mainError = error.response?.data

                if (mainError?.message) {
                    toast.error(error.response?.data?.message)
                }
                else if (mainError?.errors) {
                    const finalError = Object.values(mainError?.errors).flat().splice(0, 2).reverse()
                    toast.error(String(finalError))
                }
                else {
                    toast.error("مشکلی پیش امد. دوباره امتحان کنید")
                }
            }
            else {
                toast.error("مشکلی پیش امد. دوباره امتحان کنید");
            }
        }
    })



    return (
        <>
            {
                (EditPass.isPending || Logout.isPending || EditEmail.isPending || isLoading) && <Loading />
            }
            <div className="explains">
                <hr />
                <section>
                    <h3>نکات تغییر ایمیل</h3>

                    <ul>
                        <li>ایمیل باید معتبر و دارای فرمت استاندارد باشد.</li>
                        <li>ایمیل باید حداقل ۶ و حداکثر ۲۵۴ کاراکتر داشته باشد.</li>
                        <li>ایمیل وارد شده نباید قبلاً توسط کاربر دیگری ثبت شده باشد.</li>
                        <li>برای تغییر ایمیل، وارد کردن رمز عبور فعلی الزامی است.</li>
                        <li>پس از تغییر ایمیل، ممکن است نیاز به تأیید ایمیل جدید داشته باشید.</li>
                    </ul>
                </section>
                <hr />
                <section>
                    <h3>نکات تغییر رمز عبور</h3>

                    <ul>
                        <li>وارد کردن رمز عبور فعلی الزامی است.</li>
                        <li>رمز عبور جدید باید حداقل ۸ و حداکثر ۱۶ کاراکتر داشته باشد.</li>
                        <li>رمز عبور جدید باید با تکرار آن کاملاً یکسان باشد.</li>
                        <li>استفاده از حروف انگلیسی و اعداد توصیه می‌شود.</li>
                        <li>از رمزهای عبور ساده و قابل حدس استفاده نکنید.</li>
                        <li>رمز عبور جدید نباید با رمز عبور فعلی یکسان باشد.</li>
                        <li>پس از تغییر موفق رمز عبور، رمز جدید برای ورود به حساب استفاده خواهد شد.</li>
                    </ul>
                </section>
                <hr />
                <Link to={"/"} className="go_home_links">رفتن به خانه</Link>
            </div>
            <div className="scene">
                <div className="cube" ref={ref} style={{
                    transform: `rotateY(${-size * 120}deg)`
                }}>
                    {/*first cube*/}
                    <div className="face face-one total_profile">
                        <div className="total_profile_title_btn">
                            <h2 className="profile_title">پروفایل</h2>
                            <button className="logoutbtn" onClick={() => {
                                Logout.mutate()
                            }}>
                                <LogOut />
                            </button>
                        </div>
                        <h3>ایمیل: {email}</h3>
                        <div className="total_profile_btns">
                            <button className="profile_btns" onClick={() => {
                                setSize(1)
                            }}>
                                ویرایش ایمیل
                            </button>
                            <button style={{
                                margin: "0 auto"
                            }} className="profile_btns" onClick={() => {
                                setSize(2)
                            }}>
                                ویرایش رمز عبور
                            </button>
                            <button className="profile_btns" onClick={() => {
                                navigate("/my-program")
                            }}>
                                برنامه درسی من
                            </button>
                        </div>
                    </div>
                    {/*secound cube*/}
                    <div className="face face-two total_profile">
                        <div className="total_profile_title_btn">
                            <h3 className="profile_title">ویرایش ایمیل</h3>
                            <button className="logoutbtn" onClick={() => {
                                setSize(0)
                            }}>
                                <UserRound /> 
                            </button>
                        </div>
                        <div className="">
                            <h3>ایمیل جدید:</h3>
                            <input type="email" placeholder="ایمیل" className="edit-in" value={editEmail} onChange={(e) => setEditEmail(e.target.value)}/>
                        </div>
                        <div className="total_profile_btns">
                            <button className="profile_btns" onClick={() => {
                                EditEmail.mutate({email: editEmail})
                            }}>
                                ادیت نهایی  
                            </button>
                            <button style={{
                                margin: "0 auto"
                            }} className="profile_btns" onClick={() => {
                                setSize(2)
                            }}>
                                ویرایش رمز عبور
                            </button>
                            <button className="profile_btns" onClick={() => {
                                navigate("/")
                            }}>
                                رفتن به خانه
                            </button>
                        </div>
                    </div>
                    {/*third cube*/}
                    <div className="face face-three total_profile">
                        <div className="total_profile_title_btn">
                            <h3 className="profile_title">ویرایش ایمیل</h3>
                            <button className="logoutbtn" onClick={() => {
                                setSize(0)
                            }}>
                                <UserRound /> 
                            </button>
                        </div>
                        <div className="">
                            <h3>رمز قبلی:</h3>
                            <input type="text" placeholder="رمز قبلی" className="edit-in" value={OldPassword} onChange={(e) => setOldPassword(e.target.value)}/>
                            <h3>رمز جدید:</h3>
                            <input type="text" placeholder="رمز جدید" className="edit-in static" value={NewPassword} onChange={(e) => setNewPassword(e.target.value)}/>
                            <h3>رمز تایید:</h3>
                            <input type="password" placeholder="رمز تایید" className="edit-in" value={ConfirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}/>
                        </div>
                        <div className="total_profile_btns">
                            <button className="profile_btns" onClick={() => {
                                EditPass.mutate({OldPassword, NewPassword, ConfirmPassword})
                            }}>
                                ادیت نهایی  
                            </button>
                            <button style={{
                                margin: "0 auto"
                            }} className="profile_btns" onClick={() => {
                                setSize(1)
                            }}>
                                ویرایش ایمیل
                            </button>
                            <button className="profile_btns" onClick={() => {
                                navigate("/")
                            }}>
                                رفتن به خانه
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}











