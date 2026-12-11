import { useEffect, useState } from "react"
import api from "../Api/axion"
import { Link } from "react-router-dom"

import Man from "../assets/manOstad.png"
import Women from "../assets/womenOstad.png"
import Loading from "../Loading"
import { GraduationCap, Search } from "lucide-react"

type OstadsType = {
    id: BigInt,
    um_name: string | null,
    um_phone: string | null,
    um_tel_id: string | null,
    um_bale_id: string | null,
    um_email: string | null,
    um_sex: string | null,
    um_academic_ranks: string[]
}


export default function Ostads() {

    const [Ostads, setOstads] = useState<OstadsType[]>([])

    const [loading, setLoading] = useState(true)

    const [search, setSearch] = useState("")


    useEffect(() => {
        const getOstads = async() => {
            try {
                const response = await api.get("/univers/members")


                setOstads(response.data?.universeMembers)
            }
            catch {
                return false
            }
            finally {
                setLoading(false)
            }
        } 

        getOstads()
    }, [])

    const filteredList = Ostads.filter((item) => (
        item.um_name?.trim().toLowerCase().includes(search.trim().toLowerCase()) || item.um_tel_id?.trim().toLowerCase().includes(search.trim().toLowerCase())
    ))



    return (
        <>
            <h4 className="title_ostads">کل اساتید و مسیولین دانشگاه را می توانید از این بخش پیدا کنید و به راحتی با مسیولین ارتباط بگیرید. به محض اذیت و ازار اساتید و یا مسیولین اکانت شما بن خواهد شد</h4>
            <h3 style={{
                textAlign: "center"
            }}>رفتن به <Link to={"/"} className="go_home_links">خانه</Link></h3>
            <hr style={{width: "90%"}} />
            <div className="ostads_serach">
                <GraduationCap size={30} />
                <input type="text" placeholder="Search" className="search_ostads_in" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <hr style={{width: "90%"}} />

            <div className="r_datas">
                {
                    filteredList.length !== 0
                    ?
                    filteredList.map((item) => (
                        <div key={String(item.id)} className={`total_r_datas ${item.um_sex === "Femail" ? "is_femail" : ""}`}>
                            <img src={`${item.um_sex === "Femail" ? Women : Man}`} className="ostad_image" alt="Nothing" />
                            <hr />
                            <h3>نام: {item.um_name}</h3>
                            <h3>شماره: {
                                item.um_phone
                                ? item.um_phone
                                : <span>...</span>    
                            }
                            </h3>
                            <h3>تلگرام: {
                                item.um_tel_id 
                                ? <Link to={`https://t.me/${item.um_tel_id}`} target="blank" className="ostads_links">{item.um_tel_id?.replace(/@/, "")}@</Link>
                                : <span>...</span>    
                            } 
                            </h3>
                            <h3>بله: {
                                item.um_bale_id
                                ? <Link to={""} className="ostads_links">{item.um_bale_id?.replace(/@/, "")}@</Link>
                                : <span>...</span>    
                            }
                            </h3>
                            <h3>ایمیل: {
                                item.um_email
                                ? <Link to={""} className="ostads_links" style={{display: "block"}}>{item.um_email}</Link>
                                : <span>...</span>        
                            }
                            </h3>
                            <h3>مسیولیت ها: {item.um_academic_ranks.map((item2) => (
                                <span> {item2} / </span>
                            ))} </h3>
                        </div>
                    ))
                    : <h3>چیزی یافت نشد...<Search className="search_filtered_ostads_lists" /> </h3>
                }
            </div>
            {
                loading && <Loading />
            }
    </>
    )



}







