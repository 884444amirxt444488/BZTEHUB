import { useRef, useState } from "react";
import UserProgram from "./UserProgram";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../Api/axion";
import { Check, LogOut, Pencil, Plus, Search, X } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import Loading from "../Loading";
import { DownloadCurriculumnPDF } from "./DownPdf";
import { Link } from "react-router-dom";


type CurriculumnType = {
    id: string,
    lession_name: string,
    day_of_class: string,
    start_class: string,
    week_type: string,
    class_loc: string
}


export default function MainCurriculmn() {


    const WeekendDays = [
        {
            "day": "شنبه", "number": 0
        }, 
        {
            "day": "یکشنبه", "number": 1
        },
        {
            "day": "دوشنبه", "number": 2
        },
        {
            "day": "سه شنبه", "number": 3
        },
        {
            "day": "چهارشنبه", "number": 4
        },
        {
            "day": "پنجشنبه", "number": 5
        },
        {
            "day": "جمعه", "number": 6
        }
    ];

    const [translate, setTranslate] = useState(0)

    const [dayOfClass, setDayOfClass] = useState("شنبه")
    const [weektype, setWeekType] = useState("کامل")


    const [edit, setEdit] = useState("")


    const [lession_name, setLession_name] = useState("")
    const [start_class, setStart_class] = useState("")
    const [class_loc, setClass_loc] = useState("300")



    const [counter, setCounter] = useState(0)


    const [add, setAdd] = useState(false)




    const ref = useRef<HTMLDivElement>(null)

    function scrollToLeft(amount: number) {
            ref.current?.scrollTo({
            left: -amount,
            behavior: "smooth"
        })
    }


    const query = useQueryClient()


    const {data, isLoading} = useQuery<CurriculumnType[]>({
        queryKey: ["main_user_curriculumn"],
        queryFn: async() => {
            const response = await api.get("Curriculumn/GetUserCurriculumn")
            return response.data.items
        }
    })



    const deleteOneCurriculumn = useMutation({
        mutationFn: async(id: string) => {
            const deleteFinally = await api.delete(`Curriculumn/DeleteOneCurriculumn?Id=${id}`)
            return deleteFinally.data
        },
        onMutate: async(data) => {
            await query.cancelQueries({
                queryKey: ["main_user_curriculumn"]
            })

            const previuslyCurriculumn = query.getQueryData<CurriculumnType[]>(["main_user_curriculumn"])

            query.setQueryData(["main_user_curriculumn"], (old: CurriculumnType[] = []) => (
                old.filter((item) => (
                    item.id !== data 
                ))
            ))

            return {previuslyCurriculumn}
        },
        onSuccess: (data) => {
            toast.success(data.message)
            query.invalidateQueries({
                queryKey: ["main_user_curriculumn"]
            })
        },
        onError: (error, id, context) => {
            if (context?.previuslyCurriculumn !== undefined) {
                query.setQueryData(["main_user_curriculumn"], context.previuslyCurriculumn)
            }
            if (axios.isAxiosError(error)) {
                const mainError = error?.response?.data

                if (mainError?.message) {
                    toast.error(mainError.message)
                }
                else if (mainError?.errors) {
                    const errors = Object.values(mainError.errors).flat().slice(0, 2).reverse()

                    errors.forEach((message) => (
                        toast.error(String(message))
                    ))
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

    const DeleteAll = useMutation({
        mutationFn: async() => {
            const response = await api.delete("Curriculumn/DeleteAllCurriculumn")
            return response.data
        },
        onMutate: async() => {
            await query.cancelQueries({
                queryKey: ["main_user_curriculumn"]
            })

            const previuslyCurriculumn = query.getQueryData<CurriculumnType[]>(["main_user_curriculumn"])

            query.setQueryData(["main_user_curriculumn"], [])

            return {previuslyCurriculumn}
        },
        onSuccess: (data) => {
            toast.success(data.message)
            query.invalidateQueries({
                queryKey: ["main_user_curriculumn"]
            })
        },
        onError: (error, data, context) => {
            if (context?.previuslyCurriculumn !== undefined) {
                query.setQueryData(["main_user_curriculumn"], context.previuslyCurriculumn)
            }
            if (axios.isAxiosError(error)) {
                const mainError = error?.response?.data

                if (mainError?.message) {
                    toast.error(mainError.message)
                }
                else if (mainError?.errors) {
                    const allErrors = Object.values(mainError?.errors)

                    allErrors.forEach((message) => {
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

    const editCurriculumn = useMutation({
        mutationFn: async(data: CurriculumnType) => {
            const response = await api.patch("Curriculumn/EditCurriculumn", data)
            return response.data
        },
        onMutate: async(data) => {
            console.log(data)
            const previuslyCurriculumn = query.getQueryData<CurriculumnType[]>(["main_user_curriculumn"])

            
            if (previuslyCurriculumn?.some((item) => (
                item.id !== data.id && (item.start_class === data.start_class && item.day_of_class === data.day_of_class && (item.week_type === data.week_type || item.week_type === "کامل" || data.week_type === "کامل")) 
            ))) {
                throw new Error("در این زمان درس وجود دارد")
            }

            await query.cancelQueries({
                queryKey: ["main_user_curriculumn"]
            })


            query.setQueryData(["main_user_curriculumn"], (old: CurriculumnType[] = []) => (
                old.map((item) => (
                    item.id === data.id
                    ? {
                        ...item,
                        lession_name: data.lession_name ?? item.lession_name,
                        day_of_class: data.day_of_class ?? item.day_of_class,
                        start_class: data.start_class ?? item.start_class,
                        week_type: data.week_type ?? item.week_type,
                        class_loc: data.class_loc ?? item.class_loc
                    }
                    : item
                ))
            ))

            return {previuslyCurriculumn}
        },
        onSuccess: (data) => {
            toast.success(data.message)
            query.invalidateQueries({queryKey: ["main_user_curriculumn"]})
            setEdit("")
        },
        onError: (error, data, context) => {
            if (context?.previuslyCurriculumn !== undefined) {
                query.setQueryData(["main_user_curriculumn"], context.previuslyCurriculumn)
            }
            if (axios.isAxiosError(error)) {
                const mainError = error.response?.data

                if (mainError?.message) {
                    toast.error(mainError.message)
                }
                else if (mainError?.errors) {
                    const allErorrs = Object.values(mainError.errors).flat().slice(0, 2).reverse()
                    allErorrs.forEach((message) => {
                        toast.error(String(message))
                    })
                }
                else {
                    toast.error("مشکلی پیش امد. دوباره امتحان کنید")
                }
            }
            else {
                toast.error(error.message)
            }
        }
    })

    const AddOneCurriculumnAfterAddFirstCurriculumn = useMutation({
        mutationFn: async(data: CurriculumnType) => {
            const response = await api.post("Curriculumn/AddCurriculumnAfterFirstAdd", data)
            return response.data
        },
        onMutate: async(data) => {
            const isFound = query.getQueryData<CurriculumnType[]>(["main_user_curriculumn"])?.some((item) => item.day_of_class === data.day_of_class && item.start_class === data.start_class && (item.week_type === data.week_type || item.week_type === "کامل" || data.week_type === "کامل")) 

            if (isFound) {
                throw new Error("در این زمان درس وجود دارد")
            }

            await query.cancelQueries({
                queryKey: ["main_user_curriculumn"]
            })

            const previuslyCurriculumn = query.getQueryData<CurriculumnType[]>(["main_user_curriculumn"])

            const CountOfOneDayCurriculumn = previuslyCurriculumn?.filter(item => (
                item.day_of_class === data.day_of_class
            )) ?? []

            if ((CountOfOneDayCurriculumn.length) >= 5) {
                throw new Error("در یک روز نمی توان بیشتر از پنج کلاس داشت");
            }

            query.setQueryData(["main_user_curriculumn"], (old: CurriculumnType[] = []) => (
                [
                    ...old,
                    data
                ]
            ))

            return {previuslyCurriculumn}
        },
        onSuccess: (data) => {
            toast.success(data?.message)
            query.invalidateQueries({
                queryKey: ["main_user_curriculumn"]
            })
            setAdd(false)
        },
        onError: (error, data, context) => {
            if (context?.previuslyCurriculumn) {
                query.setQueryData(["main_user_curriculumn"], context.previuslyCurriculumn)
            }
            if (axios.isAxiosError(error)) {
                const mainErorr = error?.response?.data


                if (mainErorr?.message) {
                    toast.error(mainErorr.message)
                }
                else if (mainErorr?.errors) {
                    const allErrors = Object.values(mainErorr.errors).flat().slice(0, 2).reverse()

                    allErrors.forEach(message => {
                        toast.error(String(message))
                    })
                }
                else {
                    toast.error(mainErorr)
                }
            }
            else {
                toast.error(error.message)
            }

        }
    })


    const totalData = data?.filter((item) => (
        item.day_of_class === dayOfClass
    ))



  

   





    return (

    <>
        <div className="weekend_days_total" ref={ref}>
                <span className="where_am_i" style={{
                transform: `translateX(-${translate}px)`
                }}></span>
                {
                WeekendDays.map((item) => (
            <button key={item.number} className="weekend_days_btn" onClick={() => {
                scrollToLeft(item.number * 115)
                setTranslate(item.number * 120)
                setDayOfClass(item.day)
                }}>
                {item.day}
            </button>
            ))
            }
        </div>
        <hr style={{width: "99%"}} />
        <div className="go_home_links_div">
            <Link to={"/"} className="">رفتن به خانه</Link>
        </div>
        <hr style={{width: "99%"}} />
        {
            data?.length === 0
            ? <div> 
                <UserProgram dayOfClass={dayOfClass} setDayOfClass={setDayOfClass} />
            </div>
            : <div> 
                <div className="total_added_curriculumn_list">
                {
                    totalData?.map((item) => (
                        <div key={item.id} className="added_curriculumn_list">
                            <div className="deletes_edits_cr_btns">
                                <button className="edit_cr_btn cr_btn" onClick={() => {
                                    item.id === edit
                                    ? editCurriculumn.mutate({
                                        id: item.id,
                                        lession_name: lession_name,
                                        day_of_class: item.day_of_class,
                                        week_type: weektype,
                                        start_class: start_class,
                                        class_loc: class_loc
                                })
                                    : setEdit(item.id), setLession_name(item.lession_name), setStart_class(item.start_class), setWeekType(item.week_type), setClass_loc(String(item.class_loc))
                                }}>
                                    {
                                        item.id === edit
                                        ? <Check size={15} />
                                        : <Pencil size={15} />
                                    }
                                </button>
                                <button className="delete_cr_btn cr_btn" onClick={() => {
                                    item.id === edit
                                    ? setEdit("") 
                                    : deleteOneCurriculumn.mutate(item.id)
                                }}>
                                    {
                                        item.id === edit
                                        ? <LogOut size={15} />
                                        : <X size={15} />
                                    }
                                </button>
                            </div>
                            <hr />
                            {
                                item.id === edit 
                                ? <input maxLength={20} type="text" placeholder="نام درس" className="edit_curriculmn_in" value={lession_name} onChange={(e) => setLession_name(e.target.value)} />
                                : <span style={{borderBottom: "2px solid #ff000000"}}>{item.lession_name}</span>
                            }
                            <hr />
                            <span style={{borderBottom: "2px solid #ff000000"}}>{item.day_of_class}</span>
                            <hr />
                            {
                                item.id === edit 
                                ? <input type="text" maxLength={2} placeholder="شروع کلاس" className="edit_curriculmn_in" value={start_class} onChange={(e) => setStart_class(e.target.value)} />
                                : <span style={{borderBottom: "2px solid #ff000000"}}>{item.start_class}</span>
                            }
                            <hr />
                            <span>{Number(item.start_class) + 2}</span>
                            <hr />
                            {
                                item.id === edit
                                ? <div className="curriculumn_box_Main">
                                    <label>
                                        <input type="radio" checked={weektype === "کامل"} className="edit_curriculmn_in" value={weektype} onChange={() => setWeekType("کامل")}  />
                                        کامل
                                    </label>
                                    <label>
                                        <input type="radio" checked={weektype === "زوج"} className="edit_curriculmn_in" value={weektype} onChange={() => setWeekType("زوج")}  />
                                        زوج
                                    </label>
                                    <label>
                                        <input type="radio" checked={weektype === "فرد"} maxLength={2} placeholder="شروع کلاس" className="edit_curriculmn_in" value={weektype} onChange={() => setWeekType("فرد")} />
                                        فرد
                                    </label>
                                </div>
                                : <span style={{borderBottom: "2px solid #ff000000"}}>{item.week_type}</span>
                            }
                            <hr />
                            {
                                item.id === edit 
                                ? <input type="text" maxLength={4} placeholder="مکان کلاس" className="edit_curriculmn_in" value={class_loc} onChange={(e) => setClass_loc(e.target.value)} />
                                : <span style={{borderBottom: "2px solid #ff000000"}}>{item.class_loc}</span>
                            }
                        </div>
                    ))
                }
                {
                    totalData?.length === 0
                    ? <h3>شما در این روز کلاسی ندارید <Search className="search_filtered_ostads_lists" /> </h3>
                    : null
                }
                {
                    add && (
                        <div className="added_curriculumn_list">
                            <div className="deletes_edits_cr_btns">
                                <button className="edit_cr_btn cr_btn" onClick={() => {
                                    AddOneCurriculumnAfterAddFirstCurriculumn.mutate({
                                        id: crypto.randomUUID(),
                                        lession_name,
                                        day_of_class: dayOfClass,
                                        week_type: weektype,
                                        start_class,
                                        class_loc
                                    })
                                }}>
                                    
                                    <Plus size={15} />
                                    
                                </button>
                                <button className="delete_cr_btn cr_btn" onClick={() => {
                                    setAdd(false)
                                }}>
                                    <X size={15} />
                                </button>
                            </div>
                            <hr />
                            <input maxLength={20} type="text" placeholder="نام درس" className="edit_curriculmn_in" value={lession_name} onChange={(e) => setLession_name(e.target.value)} />
                            <hr />
                            <span style={{borderBottom: "2px solid #ff000000"}}>{dayOfClass}</span>
                            <hr />
                            <input type="text" maxLength={2} placeholder="شروع کلاس" className="edit_curriculmn_in" value={start_class} onChange={(e) => setStart_class(e.target.value)} />
                            
                            <hr />
                            <span>{Number(start_class) + 2}</span>
                            <hr />
                            <div className="curriculumn_box_Main">
                                <label>
                                    <input type="radio" checked={weektype === "کامل"} className="edit_curriculmn_in" value={weektype} onChange={() => setWeekType("کامل")}  />
                                        کامل
                                </label>
                                <label>
                                    <input type="radio" checked={weektype === "زوج"} className="edit_curriculmn_in" value={weektype} onChange={() => setWeekType("زوج")}  />
                                        زوج
                                </label>
                                <label>
                                    <input type="radio" checked={weektype === "فرد"} maxLength={2} placeholder="شروع کلاس" className="edit_curriculmn_in" value={weektype} onChange={() => setWeekType("فرد")} />
                                        فرد
                                </label>
                            </div>
                            <hr />
                            
                            <input type="text" maxLength={4} placeholder="مکان کلاس" className="edit_curriculmn_in" value={class_loc} onChange={(e) => setClass_loc(e.target.value)} />
                            
                        </div>
                    )
                }
                </div>   
                <div className="pdf_btns">
                    <button className="delete_pdf_btn pdfs_btns" onClick={() => {
                        if (counter === 0) {
                            setCounter(counter + 1)
                        }
                        else {
                            DeleteAll.mutate()
                        }
                    }}>
                    حذف همه {counter === 1 && counter}
                    </button>
                    <button className="add_pdf_btn pdfs_btns" onClick={() => {
                        setAdd(true)
                    }}>
                        اضافه کردن
                    </button>
                    <DownloadCurriculumnPDF data={data} />
                </div> 
            </div>      
        }

        {
            isLoading && <Loading />
        }

    </>




    )



}











