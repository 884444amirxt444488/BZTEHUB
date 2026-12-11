import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useEffect, useRef, useState } from "react";
import api from "../Api/axion";
import Loading from "../Loading";
import { toast } from "sonner";
import { Pencil, Undo2, X } from "lucide-react";
import axios from "axios";


type CurriculumnType = {
    id: string,
    lession_name: string,
    day_of_class: string,
    week_type: string,
    start_class: string,
    class_loc: number
}

type dayOfClassType = {
    dayOfClass: string,
    setDayOfClass: React.Dispatch<React.SetStateAction<string>>
}




export default function UserProgram({dayOfClass, setDayOfClass}: dayOfClassType) {






    const [lession_name, setLession_name] = useState("")
    const [start_class, setStart_class] = useState("")
    const [week_type, setWeekType] = useState("کامل")
    const [class_loc, setClass_loc] = useState(600)



    const [isUserHaveCurriculumn, setIsUserHaveCurriculumn] = useState(false)

    const editRef = useRef<HTMLDivElement>(null)



    const [isEdit, setIsEdit] = useState("")


    const query = useQueryClient()


    const {data, isLoading} = useQuery<CurriculumnType[]>({
        queryKey: ["user_curriculumn"],
        queryFn: async() => [],
        initialData: [],
        staleTime: Infinity
    })



    useEffect(() => {
        const getRef = () => {
            if (isEdit === "") {
                return
            }
            const final = editRef?.current

            if (!final) return

            final.scrollIntoView({
                behavior: "smooth",
                block: "start"
            })
        }

        getRef()
    }, [isEdit])


    const addOneCurriculumn = useMutation({
        mutationFn: async(data: CurriculumnType) => {
            query.setQueryData(["user_curriculumn"], (old: CurriculumnType[] = []) => {
                return [
                    ...old,
                    data
                ]
            })
        },
        onMutate: (data) => {
            if (data.lession_name === "" || data.day_of_class === "" || data.start_class === "" || data.class_loc === 100) {
                throw new Error("همه ی موارد زیر الزامی اند")
            }
            if (!Number(data.class_loc) || !Number(data.start_class)) {
                throw new Error("مقادیر نامعتبر ارسال شد")
            }

            const isDataExists = query.getQueryData<CurriculumnType[]>(["user_curriculumn"])?.some((item) => (
                item.day_of_class === data.day_of_class && item.start_class === data.start_class && (item.week_type === data.week_type || item.week_type === "کامل" || data.week_type === "کامل")
            ))

            const IsMoreThanFive =  query.getQueryData<CurriculumnType[]>(["user_curriculumn"])?.filter((item) => (
                item.day_of_class === data.day_of_class
            )) ?? []

            if ((IsMoreThanFive?.length) >= 5) {
                throw new Error("در یک روز نمی توان بیشتر از 5 کلاس داشت")
            }

            const previuslyCurriculumn = query.getQueryData<CurriculumnType[]>(["user_curriculumn"])

            const CountOfOneDayCurriculumn = previuslyCurriculumn?.filter(item => (
                item.day_of_class === data.day_of_class
            )) ?? []

            if ((CountOfOneDayCurriculumn.length) > 5) {
                throw new Error("در یک روز نمی توان بیشتر از پنج کلاس داشت");
            }

            if (isDataExists) {
                throw new Error("در این زمان درس وجود دارد")
            }

        },
        onSuccess: () => {
            toast.success("اضافه شد")
            setLession_name("")
            setStart_class("")
            setClass_loc(300)
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })
    const deleteOneCurriculumn = useMutation({
        mutationFn: async(id: string) => {
            query.setQueryData<CurriculumnType[]>(["user_curriculumn"], (old: CurriculumnType[] = []) => {
                return old.filter((item) => item.id !== id)
            })
        },
        onSuccess: () => {
            toast.success("حذف شد")
        },
        onError: () => {
            toast.error("مشکلی پیش امد")
        }
    })
    const updateOneCurriculmn = useMutation({
        mutationFn: async(data: CurriculumnType) => {
            query.setQueryData(["user_curriculumn"], (old: CurriculumnType[] = []) => {
                return old.map((item) => (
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
            })
        },
        onMutate: (data) => {
            const isDataExists = query.getQueryData<CurriculumnType[]>(["user_curriculumn"])?.some((item) => (
                item.id !== data.id && item.day_of_class === data.day_of_class && item.start_class === data.start_class && (item.week_type === data.week_type || item.week_type === "کامل" || data.week_type === "کامل")
            ))
            if (isDataExists) {
                throw new Error("در این زمان درس وجود دارد")
            }
        },
        onSuccess: () => {
            toast.success("بروز شد")
            setLession_name("")
            setStart_class("")
            setIsEdit("")
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })


    const sortedList = [...(data) ?? []].sort(
        (a, b) => Number(a.start_class) - Number(b.start_class)
    )


    const FinallyAdd = useMutation({
        mutationFn: async(data: CurriculumnType[]) => {
            const response = await api.post("/Curriculumn/AddCurriculumn", {curriculumnDtos: data})
            return response.data
        },
        onMutate: (data) => {
            if (data.length === 0) {
                throw new Error("چیزی اضافه نکرده اید")
            }

            const previuslyCurriculumn = query.getQueryData<CurriculumnType[]>(["user_curriculumn"])


            const allDays = [...new Set(data.map((item) => item.day_of_class))] 
            
            for (const day of allDays) {
                const count = previuslyCurriculumn?.filter((item) => (
                    item.day_of_class === day
                )).length ?? 0

                if (count > 5) {
                    throw new Error("در یک روز نمی توان بیشتر از پنج کلاس داشت")
                }

            }
        },
        onSuccess: (data) => {
            toast.success(data.message)
            setIsUserHaveCurriculumn(true)
            query.invalidateQueries({
                queryKey: ["user_curriculumn"]
            })
            window.location.reload()
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                const mainError = error?.response?.data

                if (mainError?.message) {
                    toast.error(mainError.message)
                }

                else if (mainError?.errors) {
                    const allErrors = Object.values(mainError.errors).flat().slice(0, 2).reverse()

                    allErrors.forEach((message) => {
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




    return (

        <>
            {isLoading && <Loading />}
            {
                !isUserHaveCurriculumn && (
                    <div className="addCurriculumn" ref={editRef}>
                        <div className="curriculumn_box">
                            <h3>نام:</h3>
                            <input type="text" placeholder="درس" className="add_curriculumn_in" value={lession_name} onChange={(e) => setLession_name(e.target.value)} />
                        </div>
                        <div className="curriculumn_box">
                            <h3>روز:</h3>
                            <input type="text" placeholder="روز کلاس" className="add_curriculumn_in" value={dayOfClass} readOnly />
                        </div>
                        <div className="curriculumn_box">
                            <h3>اغاز:</h3>
                            <input type="text" placeholder="شروع کلاس" className="add_curriculumn_in" maxLength={2} value={start_class} onChange={(e) => setStart_class(e.target.value)} />
                        </div>
                        <div className="curriculumn_box">
                            <h3>مکان:</h3>
                            <input type="text" placeholder="مکان کلاس" className="add_curriculumn_in" maxLength={3} value={class_loc} onChange={(e) => setClass_loc(Number(e.target.value))} />
                        </div>
                        <div className="curriculumn_box">
                            <label>
                                <input type="radio" name="number_type" checked={week_type === "کامل"} value={week_type} onChange={() => setWeekType("کامل")} />
                                کامل
                            </label>

                            <label>
                                <input type="radio" name="number_type" checked={week_type === "زوج"} value={week_type} onChange={() => setWeekType("زوج")} />
                                زوج
                            </label>

                            <label>
                                <input type="radio" name="number_type" checked={week_type === "فرد"} value={week_type} onChange={() => setWeekType("فرد")} />
                                فرد
                            </label>
                        </div>
                        <div className="next_save_btns">
                            <button className="next_level" onClick={() => {
                                if (isEdit !== "") {
                                    updateOneCurriculmn.mutate({
                                        id: isEdit,
                                        lession_name,
                                        day_of_class: dayOfClass,
                                        week_type: week_type,
                                        start_class,
                                        class_loc
                                    })
                                }
                                else {
                                    addOneCurriculumn.mutate({
                                        id: crypto.randomUUID(),
                                        lession_name,
                                        day_of_class: dayOfClass,
                                        week_type: week_type,
                                        start_class,
                                        class_loc
                                    })
                                }
                            }}>
                                {
                                    isEdit !== ""
                                    ? "اپدیت"
                                    : "بعدی"
                                }
                            </button>
                            <button className="next_level" style={{
                                marginRight: "auto"
                            }} onClick={() => {
                                FinallyAdd.mutate(sortedList)
                            }}>
                                ذخیره
                            </button>
                        </div>
                    </div>
                )
            }
            <div className="total_added_curriculumn_list">
                {
                    sortedList?.map((item) => (
                        item.day_of_class === dayOfClass && (
                            <div key={item.id} className="added_curriculumn_list">
                                <div className="deletes_edits_cr_btns">
                                    <button className="edit_cr_btn cr_btn" onClick={() => {
                                        if (!isEdit) {
                                            setLession_name(item.lession_name)
                                            setDayOfClass(item.day_of_class)
                                            setStart_class(item.start_class)
                                            setWeekType(item.week_type)
                                            setClass_loc(item.class_loc)
                                            setIsEdit(item.id)
                                        }
                                        else {
                                            setIsEdit("")
                                        }
                                    }}>
                                        {
                                            isEdit === item.id
                                            ? <Undo2  size={15}/>
                                            : <Pencil size={15} />
                                        }
                                    </button>
                                    <button className="delete_cr_btn cr_btn" onClick={() => {
                                        deleteOneCurriculumn.mutate(item.id)
                                    }}>
                                        <X  size={15}/>
                                    </button>
                                </div>
                                <hr />
                                <span>{item.lession_name}</span>
                                <hr />
                                <span>{item.day_of_class}</span>
                                <hr />
                                <span>{item.week_type}</span>
                                <hr />
                                <span>{item.start_class}</span>
                                <hr />
                                <span>{Number(item.start_class) + 2}</span>
                                <hr />
                                <span>{item.class_loc}</span>

                            </div>
                        )
                    ))
                }    
            </div>        
        
        
        </>



    )




}











