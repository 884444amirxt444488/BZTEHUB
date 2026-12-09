
import { Moon, Sun, Menu, X, Home, User, Info, Code2, GraduationCap, Phone, LogIn } from "lucide-react"
import { Link } from "react-router-dom"

import Image from "./assets/Logo4.png"
import Image2 from "./assets/BackMain2.png"

import { useEffect, useRef, useState } from "react"



type Props = {
    theme: string,
    setTheme: React.Dispatch<React.SetStateAction<string>>
}


export default function Header({theme, setTheme}: Props) {

    const [burger_box, SetBurget_box] = useState(false)

    const ChangeMode = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }

    const BRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (BRef.current && !BRef.current?.contains(e.target as Node)) {
                SetBurget_box(false)
            }
        }

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick)
        }


    }, [burger_box])

    return (
        <div className="total_header" dir="ltr">
            <div className="header_image">
                <img src={Image} alt="Logo" className="logo_image" />
            </div>
            <div>
                <button className="header_menu_btn" onClick={ChangeMode}>
                    {
                        theme === "light"
                        ? <Moon />
                        : <Sun />
                    }
                </button>
            </div>
            <div>
                <button className="header_menu_btn" onClick={(e) => {
                    e.stopPropagation()
                    SetBurget_box(true)
                }}>
                    <Menu />
                </button>
            </div>
            
            <div className={`burger_box ${burger_box === true ? "burger_open" : "burger_close"}`} ref={BRef}>
                <button className="close-btn" onClick={() => {
                    SetBurget_box(false)
                }}>
                    <X />
                </button>
                <Link to={"/"} className="header_link" onClick={() => SetBurget_box(false)}>
                    خانه <Home />    
                </Link>
                <Link to={"/Auth"} className="header_link" onClick={() => SetBurget_box(false)}>
                    احراز هویت <LogIn />
                </Link>
                <Link to={"/about us"} className="header_link" onClick={() => SetBurget_box(false)}>
                    در مورد ما <Info />
                </Link>
                <Link to={"/tecs"} className="header_link" onClick={() => SetBurget_box(false)}>
                    تکنولوژی ها <Code2 />
                </Link>
                <Link to={"/my-program"} className="header_link" onClick={() => SetBurget_box(false)}>
                    برنامه درسی من <GraduationCap />
                </Link>
                <Link to={"/call_us"} className="header_link" onClick={() => SetBurget_box(false)}>
                    تماس با ما <Phone />
                </Link>
                <div className="tab-bar">
                    <img src={Image2} className="tab-bar-image" alt="None" />
                </div>
            </div>
        </div>
    )
}



