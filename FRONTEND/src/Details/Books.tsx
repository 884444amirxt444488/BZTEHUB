import { Search, SearchX } from "lucide-react"
import api from "../Api/axion"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Loading from "../Loading"

type LinksType = {
    id: number,
    link: string,
    sourceName: string,
    description: string
}


export default function Books() {

    const [links, setLinks] = useState<LinksType[]>([])



    const [loading, setLoading] = useState(false)


    useEffect(() => {

        const getAllLinks = async() => { 
            try {
                const allLinks = await api.get("source/links")
                setLinks(allLinks.data?.sourcesLinks)
                setLoading(true)
            }
            catch {
                setLoading(false)
            }
            finally {
                setLoading(false)
            }
        }

        getAllLinks()

    }, [])

    const [searchFilter, setSearchFilter] = useState("")

    const filteredBox = links.filter((item) => (
        item.sourceName.trim().toLowerCase().includes(searchFilter)
    ))


    return (
        <>
            <div className="total_books_links_box">
                <div>لینک های  منابع و جزوات اساتید و پیشنهادی دانشجو ها || <Link to={"/"} className="go_home_links">رفتن به خانه</Link> </div>
                <div className="searchBox">
                    <Search />
                    <input type="text" placeholder="Search" className="seach_in" value={searchFilter} onChange={(e) => setSearchFilter(e.target.value)} />
                </div>
            </div>
            <hr style={{
                width: "90%"
            }} />
            <div className="all_book_links">
                {
                    filteredBox.length !== 0 
                    ? filteredBox?.map((item) => (
                        <div key={item.id} className="books_link">
                            <h3>{item.description}</h3>
                            <Link to={item.link} target="_blank" className="books_links">{item.sourceName}</Link>
                        </div>

                    ))
                    : <h3 style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    }}><SearchX /> چیزی یافت نشد</h3>
                }
            </div>
            {
                loading && (
                    <Loading />
                )
            }

        </>
    )





}











