import { Copy } from "lucide-react"
import { Link } from "react-router-dom"
import { toast } from "sonner"



export default function CallUs() {


    const AllDatas = [
        {
            "username": "amir fattahi",
            "abilities": "backend | frontend | bot",
            "email": "amirarmi1385@gmail.com",
            "github": "https://github.com/884444amirxt444488"
        },
        {
            "username": "armin najarian",
            "abilities": "design | bot",
            "email": "arminarmi4000@gmail.com",
            "github": "https://github.com/armin4000"
        },
        {
            "username": "arshia shakerian",
            "abilities": "bot",
            "email": "arshiashakerian1385@gmail.com",
            "github": "https://github.com/arshiashakeriancjj"
        },
        {
            "username": "korosh baghdadi",
            "abilities": "data | connections",
            "email": "koroshbaghdadi9000@gmail.com",
            "github": "https://github.com/koroshbaghdadi7784"
        }
    ]

    function CoppyData(te: string) {
        try {
            navigator.clipboard.writeText(te)
            toast.success("کپی شد")
        }
        catch {
            toast.error("کپی نشد")
        }
    }


    return (
        <>
            <div className="go_home_links_div">
                <Link to={"/"} className="">رفتن به خانه</Link>
            </div>
            <hr style={{width: "99%"}} />
            <div className="call_us_box">
                {
                    AllDatas.map((item) => (
                        <div className="call_us_on_box" key={item.username}>
                            <h3>Username: {item.username}</h3>
                            <h4>Abilities: {item.abilities}</h4>
                            <h4><Copy size={20} onClick={() => {CoppyData(item.email)}} /> Email: {item.email}</h4>
                            <h4><Copy size={20} onClick={() => {CoppyData(item.github)}} /> github: {item.github}</h4>
                        </div>
                    ))
                }
            </div>
        </>




    )



}











