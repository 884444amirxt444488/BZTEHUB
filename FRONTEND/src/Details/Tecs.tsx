import { Link } from "react-router-dom";



export default function Tecs() {

    return (
        <>
            <div className="go_home_links_div">
                <Link to={"/"} className="">رفتن به خانه</Link>
            </div>
            <hr style={{width: "99%"}} />
            <div className="project-introduction">
                <section className="project-technologies" dir="rtl">

                    <header>
                        <h2>تکنولوژی‌های استفاده‌شده</h2>
                        <p>
                            در توسعه این پروژه از مجموعه‌ای از تکنولوژی‌های مدرن
                            در حوزه فرانت‌اند، بک‌اند و مدیریت داده استفاده شده است.
                        </p>
                    </header>

                    <div className="technology-category">
                        <h3>تکنولوژی‌های فرانت‌اند</h3>

                        <article className="technology-card">
                            <h4>React.js</h4>
                            <p>
                                برای ساخت رابط کاربری پویا، مدیریت کامپوننت‌ها
                                و ایجاد تجربه کاربری تعاملی استفاده شده است.
                            </p>
                        </article>

                        <article className="technology-card">
                            <h4>TypeScript</h4>
                            <p>
                                برای توسعه کدهای ساختاریافته، تعیین نوع داده‌ها
                                و کاهش خطاهای احتمالی در زمان توسعه استفاده شده است.
                            </p>
                        </article>

                        <article className="technology-card">
                            <h4>CSS</h4>
                            <p>
                                برای طراحی ظاهر صفحات، ایجاد انیمیشن‌ها،
                                واکنش‌گرایی و بهبود تجربه بصری کاربران استفاده شده است.
                            </p>
                        </article>
                    </div>

                    <div className="technology-category">
                        <h3>تکنولوژی‌های بک‌اند</h3>

                        <article className="technology-card">
                            <h4>ASP.NET Core</h4>
                            <p>
                                برای پیاده‌سازی منطق سمت سرور، توسعه APIها،
                                مدیریت درخواست‌ها و ارتباط میان بخش‌های مختلف سیستم استفاده شده است.
                            </p>
                        </article>

                        <article className="technology-card">
                            <h4>C#</h4>
                            <p>
                                زبان برنامه‌نویسی اصلی بخش بک‌اند که برای پیاده‌سازی
                                منطق برنامه و پردازش اطلاعات به کار رفته است.
                            </p>
                        </article>
                    </div>

                    <div className="technology-category">
                        <h3>مدیریت داده و ارتباطات</h3>

                        <article className="technology-card">
                            <h4>Database</h4>
                            <p>
                                برای ذخیره‌سازی، سازمان‌دهی و بازیابی اطلاعات
                                موردنیاز پروژه استفاده شده است.
                            </p>
                        </article>

                        <article className="technology-card">
                            <h4>REST API</h4>
                            <p>
                                برای برقراری ارتباط استاندارد میان فرانت‌اند و بک‌اند
                                و تبادل اطلاعات در قالب JSON استفاده شده است.
                            </p>
                        </article>
                    </div>

                </section>

            </div>
        </>
    )



}







