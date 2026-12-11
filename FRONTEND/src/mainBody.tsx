import { useEffect, useRef, useState } from 'react'
import './App.css'
import Image2 from "./assets/GMap.png"
import { Search ,MapPin, BookOpen, UserRound ,GraduationCap, CalendarDays, University, Lightbulb, X, Heart, ChevronUp, NotebookTabs, LogIn } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'



export default function MainBody() {

const AllLinks = [
  { title: "احراز هویت", path: "Auth" },
  { title: "خانه", path: "/" },
  { title: "تماس با ما", path: "call_us" },
  { title: "در مورد ما", path: "about us" },
  { title: "اساتید", path: "teachers" },
  { title: "جزوات", path: "books" },
  { title: "نقشه ها", path: "maps" },
  { title: "برنامه درسی من", path: "my-program" },
  { title: "پروفایل", path: "profile" }
];

  const finalSearch  = (search : string) => {
    return AllLinks.filter((item) => (
      item.title.toLowerCase().includes(search.toLowerCase())
    ))
  }
    
  const navigate = useNavigate()

  const [search, setSearch] = useState("")

  const [searchIcon, setSearchIcon] = useState(true);

  const [etc, setEtc] = useState(false)

  const inRef = useRef<HTMLInputElement>(null)

  const FocusOnIn = () => {
    inRef.current?.focus();
    setSearchIcon(false)
  }
  

  useEffect(() => {
    
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest(".banner_in2")) {
        setSearchIcon(true)
      }
    }

    window.addEventListener("click", handleClick)

    return () => {
      window.removeEventListener("click", handleClick)
    }

  }, [])
  
    return (
        <div className='total_body'>
        <div className='total_banner_image'>
          <img src={Image2} alt='none' className='banner_image' />
        </div>
        <div className='banner_in'>
          <div className="banner_in2" onClick={FocusOnIn}>
            <Search className={`searchIcon ${searchIcon === false ? "MakeNone" : ""}`} onClick={(e) => e.stopPropagation()} />
            <input type='text' placeholder='جست وجو...' className='ba_in' value={search} onChange={(e) => setSearch(e.target.value)} onClick={() => {
              setSearchIcon(false)
            }} ref={inRef} />
              {
                search
                ? (
                  <div className={`${search ? "search_b" : "Nonable"} ${finalSearch(search).length === 0 ? "Nonable" : ""}`}>
                    {
                      finalSearch(search).map((item) => (
                        <Link key={item.path} to={item.path} className='search_links'>{item.title}</Link>
                      )).slice(0, 4)
                    }
                  </div>
                )
                : (
                  <div className={`search_b ${searchIcon === false ? "" : "Nonable"}`}>
                    {
                      AllLinks.map((item) => (
                        <Link key={item.path} to={item.path} className='search_links'>{item.title}</Link>
                      )).slice(0, 4)
                    }
                  </div>
                )
              }
          </div>
        </div>
        <div className='Allsections'>
            <div className='cart' onClick={() => navigate("/maps")}>
              <MapPin size={40} className='cart-icons' />
              <h4>نقشه ها</h4>
            </div>
            <div className='cart' onClick={() => navigate("/books")}>
              <BookOpen size={40} className='cart-icons' />
              <h4>جزوه ها</h4>
            </div>
            <div className='cart' onClick={() => navigate("/profile")}>
              <UserRound size={40} className='cart-icons' />
              <h4>پروفایل</h4>
            </div>
            <div className='cart' onClick={() => navigate("/teachers")}>
              <GraduationCap size={40} className='cart-icons' />
              <h4>اساتید</h4>
            </div>
            <div className='cart' onClick={() => navigate("/my-program")}>
              <NotebookTabs size={40} className='cart-icons' />
              <h4>برنامه درسی</h4>
            </div>
            <div className='cart' onClick={() => navigate("/auth")}>
              <LogIn size={40} className='cart-icons' />
              <h4>احراز هویت</h4>
            </div>
        </div>
        <hr style={{
          width: "98%"
        }}/>

        <div className='explains_body'>
            <h4>
                <MapPin className='cart-icons' size={20} /> نقشه ها: برای پیدا کردن مکان های مختلف دانشگاه مخصوص ترم 1 و بالاتر. شما می توانید مکان هایی را که در دانشگاه نمی شناسید یا نمی دانید برای چه کاری به کجا بروید می توانید از این بخش اقدام کنید <Link to={"/maps"} className="main_body_link">
                    نقشه ها
                </Link>
            </h4>
            <h4>
                <BookOpen className='cart-icons' size={20} />  جزوات: برای پیدا کردن کل جزوات دانشگاه حتی کتاب های غیر دانشگاهی و پیشنهادی دانشجو ها برای سایر داشنجو ها از این بخش می توانید اقدام کنید. <Link to={"/books"} className="main_body_link">جزوات</Link>
            </h4>
            <h4>
                <GraduationCap className='cart-icons' size={20} />  اساتید: برای پیدا کردن شماره, ایمیل, مسیولیت ها و ... استاتید و مسیولین دانشگاه می توانید به راحتی از این بخش اقدام کنید. <Link to={"teachers"} className="main_body_link">اساتید</Link>
            </h4>
            <h4>
                <CalendarDays className='cart-icons' size={20} />  برنامه درسی: از بخش می توانید به برنامه درسی خود مراجعه کنید. <Link to={"/my-program"} className="main_body_link">برنامه</Link>
            </h4>
        </div>

        <div className='explains_body2'>
            <h4><University size={20} /> دانشگاه فنی و مهندسی بویین زهرا با نام مختصر BZTE واقع در شهرستان بویین زهرا نزدیکی شهرک صنعتی اشتهارد است که زیر نظر دانشگاه بین الملل قزوین هست که شامل رشته های مهندسی نرم افزار , برق , مکانیک , پزشکی , فیزیک , پلیمر و شیمی است. <br /> این داشنگاه حاوی کتابخانه , سالن های ورزشی , چمن , کارگاه های مختلف است. یکی از پربازدیدترین مکان های دانشگاه بوفه ان است که اغلب پر است. برای اشخاص که می خواهند ارتباط کاری یا عاطفی برقرار کنند بنظر جای مطلوبی است. اما برای اشخاصی که درونگرا هستند یا اصلا حوصله ی ارتباط ندارند یا نیاز به زمان  برای تحمل دانشجو ها یا استاتید یا کلا دانشگاه را دارند می توانند به ساختمان 300 که در زمان ناهار خالی است بروند یا به بیرون دانشگاه بروند و خود را به چمن برسانند و در انجا برای مدتی استراحت یا تفریح کنند. البته کتابخانه هم محل بسیار مناسبی است.</h4>
            <h3><Lightbulb size={20} /> پیشنهاد: رفتار های بچگانه و سطح پایین انجام ندید. این مکان شاید از نظر خیلی ها مکان خفنی نباشه ولی دلیلی ندارد که کسی رفتار سطح پایین انجام بدهد. سعی کنید سطح شخصی خودتون رو بالا ببرید و پز به هیچ وجه ندهید. اگر کسی شعور به خرج میدهد و به شما احترام میگذارد فکر نکنید که شخص خاصی یا 
            {
              etc && (
                <> مثلا فکر نکنید که شخص زرنگی هستید یا بقیه متوجه زرنگیاتون نمیشن. به اساتیدی که بهتون روی خوش نشون میدن متلک یا حرف نامربوط نزنید کلا فکر نکنید با مزه اید. توهم نزنید که همه روی شما کراش دارن یا دوستون دارن و ارزوشونه با اکیپ شما یا با خود شما ارتباطی داشته باشن. اگر مریض هستید (قابل درمان یا غیر قابل درمان) رعایت کنید چه بسی بهتره تشریف نیارید. احترام و مرز بین اشخاصی که باهاشون حتی اگر چشم تو چشم میشید رو داشته باشید. پشت کسی حرف یا شایعه ای درست نکنید چون باعث ارتباط بهتر نمیشه و شاید طرف شخصیت درونی شما رو کشف کنه و کلا ارتباطش رو باهاتون قطع کنه. خودتون رو بزرگ نبینید و شخص خاکی باشید و از همه مهم تر اینکه حسود نباشید. اگر یکی یه لول ازتون بالاتره یا اصلا خودتون فکر میکنید که این شخص خیلی لولش از من بالاتره اونو نیارید پایین خودتون رو ببرید بالا. ممنون برای خوندن متن با ارزوی سلامتی <Heart size={20} fill='red'/> </>
              )
            }
            <button className='etc-btn' onClick={() => setEtc(!etc)}>
              {
                etc === true  
                ? <X size={16}/>
                : <>...</>
              }  
            </button>
            </h3>
        </div>  
        <div className='producttion'>
          <a href='#' onClick={(e) => {
            e.preventDefault()
            window.scrollTo({
              top: 0,
              behavior: "smooth"
          })}} className='producttion2'><ChevronUp size={26} /><ChevronUp size={38}/><ChevronUp size={26} /></a>
        </div>
      </div>

    )
}


