import { Link } from "react-router-dom";





export default function AboutUs() {

    return (
        <>
            <div className="go_home_links_div">
                <Link to={"/"} className="">رفتن به خانه</Link>
            </div>
            <hr style={{width: "99%"}} />
    
            <section className="project-introduction" dir="rtl">
                

                <header className="project-header">
                    <h2>درباره پروژه</h2>
                    <p>
                        طراحی و توسعه توسط گروه <strong>XT</strong>
                    </p>
                </header>

                <div className="project-description">
                    <p>
                        این پروژه یکی از دستاوردهای گروه <strong>XT</strong> است؛
                        بستری تعاملی که با هدف ایجاد تجربه‌ای متفاوت و کاربردی
                        برای دانشجویان طراحی و توسعه داده شده است.
                    </p>

                    <p>
                        تعامل فوق‌العاده، رابط کاربری (UI) جذاب و تجربه کاربری (UX)
                        روان و منحصربه‌فرد، این وب‌سایت را به بستری برجسته و
                        کاربردی تبدیل کرده است.
                    </p>
                </div>

                <div className="project-team">
                    <h3>اعضای تیم و مسئولیت‌ها</h3>

                    <ul>
                        <li>
                            <strong>بخش بک‌اند:</strong>
                            امیر فتاحی
                        </li>
                        <li>
                            <strong>بخش فرانت‌اند:</strong>
                            امیر و آرمین
                        </li>
                        <li>
                            <strong>جمع‌آوری اطلاعات و داده‌ها:</strong>
                            کوروش بغدادی
                        </li>
                        <li>
                            <strong>توسعه ربات تلگرام:</strong>
                            عرشیا شاکریان
                            <p>
                                با هدف دسته‌بندی و تفکیک بهتر جزوات و کتاب‌ها
                            </p>
                        </li>
                        <li>
                            <strong>ایده‌پردازی و طراحی اولیه پروژه:</strong>
                            عرشیا شاکریان
                        </li>
                    </ul>
                </div>

                <div className="project-features">
                    <h3>امکانات و اهداف پروژه</h3>

                    <p>
                        این پروژه گروهی شامل بخش‌های متنوعی از جمله:
                    </p>

                    <ul>
                        <li>دسترسی به جزوات و منابع آموزشی</li>
                        <li>اطلاعات اساتید و اعضای دانشگاه</li>
                        <li>دسته‌بندی و مدیریت بهتر کتاب‌ها و جزوات</li>
                        <li>امکانات تعاملی برای دسترسی آسان‌تر دانشجویان به اطلاعات</li>
                    </ul>
                </div>

                <footer className="project-conclusion">
                    <p>
                        هدف اصلی این پروژه، پاسخ‌گویی به نیازهای واقعی دانشجویان،
                        کاهش دغدغه‌های روزمره تحصیلی و فراهم‌کردن مسیری ساده‌تر،
                        منظم‌تر و کم‌استرس‌تر برای دوران دانشجویی است؛
                        گامی کوچک به سوی آینده‌ای هوشمندتر و آسان‌تر.
                    </p>

                    <h3>گروه XT؛ برای تجربه‌ای بهتر در مسیر دانشجویی.</h3>
                </footer>
                <Link to={"/call_us"} className="call_to_us">تماس با ما</Link>

            </section>
        </>

        
    )




}









