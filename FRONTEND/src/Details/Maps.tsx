import { Link } from "react-router-dom";

import d from "../assets/Towers.jpeg"

export default function Maps() {

    const allMaps = [
        {
            "imgsrc": d,
            "address": "دانشگاه فنی مهندسی بویین زهرا ساختمان 300",
            "google_map_link": "https://maps.app.goo.gl/uuUEL6RHVm6xXotJA"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی مهندسی بویین زهرا ساختمان 500",
            "google_map_link": "https://maps.app.goo.gl/iocqYH29fJ36tJ6V9"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی مهندسی بویین زهرا ساختمان 600 و سایت ها",
            "google_map_link": "https://maps.app.goo.gl/s7NVobpvmsvohiH37"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی مهندسی بویین زهرا ساختمان 700",
            "google_map_link": "https://maps.app.goo.gl/c1fHdvqHBWg2Kaxn9"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی و مهندسی بویین زهرا خوابگاه دختران",
            "google_map_link": "https://maps.app.goo.gl/GzNsvRf21iVad8pH8"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی و مهندسی بویین زهرا مسجد",
            "google_map_link": "https://maps.app.goo.gl/Ug8ksrxeDfp7sRiQ8"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی و مهندسی بویین زهرا سلف غذا خوری",
            "google_map_link": "https://maps.app.goo.gl/gn3KFG7GVxcJzKAU9"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی و مهندسی بویین زهرا کافه (دکه)",
            "google_map_link": "https://maps.app.goo.gl/Qb3sAzqziUAWv8ZY7"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی و مهندسی بویین زهرا ازمایشگاه 1",
            "google_map_link": "https://maps.app.goo.gl/5jUMDFt89s1vfq3U6"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی و مهندسی بویین زهرا ازمایشگاه 2",
            "google_map_link": "https://maps.app.goo.gl/3wX6SXzwJkAaCsTH7"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی و مهندسی بویین زهرا سالن ورزشی بانوان",
            "google_map_link": "https://maps.app.goo.gl/xNAG54c6EqxEdXbt6"
        },
        {
            "imgsrc": d,
            "address": "دانشگاه فنی و مهندسی بویین زهرا سالن ورزشی اقایان",
            "google_map_link": "https://maps.app.goo.gl/cSU7g8obNjGkwz8PA"
        }        
    ]


    return (
        <>
            <div className="go_home_links_div">
                <span>مکان های دانشگاه || </span>
                <Link to={"/"} className="go_home_links">رفتن به خانه</Link>
            </div>
            <hr style={{width: "99%"}}/>
            <div className="total_maps">
                {
                    allMaps?.map((item) => (
                        <div key={item.google_map_link} className="map_cart">
                            <img src={item.imgsrc} alt="NONE" className="map_images" />
                            <hr style={{
                                width: "99%"
                            }} />
                            <h3>ادرس: <span>{item.address}</span></h3>
                            <Link to={item.google_map_link} target="_blank" className="map_link">بزن بریم</Link>
                        </div>
                    ))
                }


                
            </div>
        </>
        




    )




}











