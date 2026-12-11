--
-- PostgreSQL database dump
--

\restrict xDGxC6mLeJIkYHtYmvh7YQPGF5880csfQpLjkIcAygh3HSiskYKZFPd2lpXBifq

-- Dumped from database version 18.4
-- Dumped by pg_dump version 18.4

-- Started on 2026-12-11 13:55:55

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 230 (class 1259 OID 42244)
-- Name: curriculum; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.curriculum (
    id bigint NOT NULL,
    userid bigint NOT NULL,
    lesson_name character varying(100) NOT NULL,
    day_of_class character varying(100) NOT NULL,
    day_type character varying(50) DEFAULT 'زوج'::character varying NOT NULL,
    start_class character varying(10) NOT NULL,
    class_loc smallint DEFAULT 600,
    created_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.curriculum OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 42243)
-- Name: curriculum_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.curriculum ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.curriculum_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 226 (class 1259 OID 42119)
-- Name: source_links; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.source_links (
    id bigint NOT NULL,
    source_with_name character varying(200) NOT NULL,
    source_link character varying(2048) NOT NULL,
    description text
);


ALTER TABLE public.source_links OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 42118)
-- Name: source_links_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.source_links ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.source_links_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 228 (class 1259 OID 42227)
-- Name: unique_curriculumn; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.unique_curriculumn (
    id bigint NOT NULL,
    user_id bigint NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.unique_curriculumn OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 42226)
-- Name: unique_curriculumn_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.unique_curriculumn ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.unique_curriculumn_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 222 (class 1259 OID 42082)
-- Name: university_members; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.university_members (
    id bigint NOT NULL,
    um_name character varying(254) NOT NULL,
    um_phone character varying(16),
    um_tel_id character varying(100),
    um_bale_id character varying(100),
    um_email character varying(254),
    um_sex character varying(50) DEFAULT 'MAN'::character varying,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.university_members OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 42103)
-- Name: university_members_academic_rank; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.university_members_academic_rank (
    id bigint NOT NULL,
    um_member_id bigint NOT NULL,
    um_member_academic_rank character varying(100) CONSTRAINT university_members_academic_ra_um_member_academic_rank_not_null NOT NULL
);


ALTER TABLE public.university_members_academic_rank OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 42102)
-- Name: university_members_academic_rank_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.university_members_academic_rank ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.university_members_academic_rank_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 221 (class 1259 OID 42081)
-- Name: university_members_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.university_members ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.university_members_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 220 (class 1259 OID 41942)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id bigint NOT NULL,
    email character varying(254) NOT NULL,
    password character varying(256) NOT NULL,
    refreshtoken character varying(256) NOT NULL,
    expires_refreshtoken timestamp with time zone NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 41941)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.users ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.users_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 4978 (class 0 OID 42244)
-- Dependencies: 230
-- Data for Name: curriculum; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.curriculum (id, userid, lesson_name, day_of_class, day_type, start_class, class_loc, created_at) FROM stdin;
15	1	مهارت های نرم شغلی	شنبه	کامل	8	329	2026-12-10 00:01:02.589665+03:30
18	1	زبان تخصصی	شنبه	کامل	10	2	2026-12-10 00:01:02.589665+03:30
19	1	کارافرینی	یکشنبه	کامل	10	2	2026-12-10 00:01:02.589665+03:30
21	1	ورزش	یکشنبه	کامل	13	444	2026-12-10 00:01:02.589665+03:30
22	1	فلسفه اخلاق	دوشنبه	کامل	13	627	2026-12-10 00:01:02.589665+03:30
24	1	کارگاه عمومی	دوشنبه	کامل	15	777	2026-12-10 00:01:02.589665+03:30
16	1	کارافرینی	دوشنبه	فرد	8	628	2026-12-10 00:01:02.589665+03:30
20	1	مدار های منطقی	شنبه	کامل	13	329	2026-12-10 00:01:02.589665+03:30
23	1	مدار های منطقی	شنبه	فرد	15	628	2026-12-10 00:01:02.589665+03:30
17	1	ساختمان داده و الگوریتم	دوشنبه	زوج	8	300	2026-12-10 00:01:02.589665+03:30
\.


--
-- TOC entry 4974 (class 0 OID 42119)
-- Dependencies: 226
-- Data for Name: source_links; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.source_links (id, source_with_name, source_link, description) FROM stdin;
1	جزوه معادلات دیفرانسیل	https://t.me/amirarshiakoroshFSB/5	کتاب معادلات دیفرانسیل نشر پیدا کرده توسط دکتر مهدی رضایی
2	جزوه دفاع مقدس	https://t.me/amirarshiakoroshFSB/6	جزوه دفاع مقدس نشر پیدا کرده توسط محمد علی مطلبی کربکندی و حمید ولدی
3	جزوه حقوق اجتماعی سیاسی	https://t.me/amirarshiakoroshFSB/7	کتاب حقوق اجتماعی سیاسی نشر پیدا کرده توسط حسین جوان اراسته
4	جزوه دانش خانواده و جمعیت	https://t.me/amirarshiakoroshFSB/8	کتاب دانش خانواده و جمعیت نشر پیدا شده توسط نامشخص
5	جزوه ریاضی عمومی 1	https://t.me/amirarshiakoroshFSB/9	کتاب ریاضی عمومی یک نشر پیدا کرده توسط دانشگاه پیام نور
6	جزوه انتگرال	https://t.me/amirarshiakoroshFSB/10	کتاب انتگرال نشر پیدا کرده توسط حسین ایزن
7	جزوه الگوریتم ام ای تی	https://t.me/amirarshiakoroshFSB/11	کتاب الگوریتم ام ای تی نشر پیدا کرده توسط ام ای تی
8	جزوه مبانی کامپیوتر	https://t.me/amirarshiakoroshFSB/13	جزوه مبانی کامپیوتر نشر پیدا کرده توسط دانشجو
9	جزوه حل المسایل فیزیک هالیدی	https://t.me/amirarshiakoroshFSB/15	کتاب جامع مسایل فیزیک هالیدی نشر پیدا کرده توسط رابرت زرنیک و جرل واکر
10	جزوه تمرین های سی پلاس پلاس	https://t.me/amirarshiakoroshFSB/16	کتاب تمرینات سی پلاس پلاس نشر پیدا کرده توسط علامرضا رحیمی
\.


--
-- TOC entry 4976 (class 0 OID 42227)
-- Dependencies: 228
-- Data for Name: unique_curriculumn; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.unique_curriculumn (id, user_id, created_at) FROM stdin;
4	1	2026-12-10 00:01:02.589665+03:30
\.


--
-- TOC entry 4970 (class 0 OID 42082)
-- Dependencies: 222
-- Data for Name: university_members; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.university_members (id, um_name, um_phone, um_tel_id, um_bale_id, um_email, um_sex, created_at) FROM stdin;
31	سمن شیشه چی	09034704466	@Drshishechi	@Drshishechi	Drshishechi@gmail.com	Femail	2026-12-10 23:31:04.584467+03:30
32	حسین ساسانیان	09123456786	@hossein_sasanian	@hossein_sasanian	hossein.sasanian@example.com	Mail	2026-12-10 23:31:04.618692+03:30
33	سارا حشمتیان	09123456787	@sara_heshemian	sara@gmail.com	sara.heshemian@example.com	Femail	2026-12-10 23:31:04.621047+03:30
34	غلامرضا صفیعی	09123456783	@gholamreza_safiei	@gholamreza.go.or.not	gholamreza.safiei@example.com	Mail	2026-12-10 23:31:04.623486+03:30
35	ماعده عشرتی	09123456790	@maedeh_esharti	@maedeh_esharti	maedeh.esharti@example.com	Femail	2026-12-10 23:31:04.625017+03:30
36	سید یاشار بنی هاشم	09123456784	@yashar_bani	@yashar_bani	yashar.bani@example.com	Mail	2026-12-10 23:31:04.626694+03:30
37	جعفر عبدی بویینی	09123456785	@jafar_abdi	@bueene.abd	jafar.abdi@example.com	Mail	2026-12-10 23:31:04.628632+03:30
38	زهرا امیرزاده	09123456788	@zahra_amirzadeh	@zahra_amirzadeh	zahra.amirzadeh@example.com	Femail	2026-12-10 23:31:04.630177+03:30
39	کشتکار مزوجی	09123456789	@keshtkar_mazouji	@keshtkar_mazouji	keshtkar.mazouji@example.com	Mail	2026-12-10 23:31:04.632475+03:30
40	سید رحمان موسوی	09123456782	@rahman_mousavi	@rahman_mousavi	rahman.mousavi@example.com	Mail	2026-12-10 23:31:04.635132+03:30
\.


--
-- TOC entry 4972 (class 0 OID 42103)
-- Dependencies: 224
-- Data for Name: university_members_academic_rank; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.university_members_academic_rank (id, um_member_id, um_member_academic_rank) FROM stdin;
34	31	استاد
35	32	دانشیار
36	33	استادیار
37	34	استادیار
38	35	دانشیار
39	36	دانشیار
40	36	مدیر پژوهش
41	37	استادیار
42	38	دانشیار
43	39	استادیار
44	40	دانشیار
\.


--
-- TOC entry 4968 (class 0 OID 41942)
-- Dependencies: 220
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, email, password, refreshtoken, expires_refreshtoken, created_at) FROM stdin;
6	rrrr@gmail.com	$2a$11$XlHpvyaWZdqfI.DQhMkdTe0rlpmzXYVjxbL4oig2DKUYNkmsbGTSK		2026-11-24 19:18:42.199567+03:30	2026-11-19 17:54:19.805076+03:30
8	hhhh@gmail	$2a$11$yrTmkXVEB4kfSvbgRZuwI.XvmaSnnxxlw5ujERLjqWAn7qlD33D3i		2026-12-10 17:25:22.677106+03:30	2026-12-10 17:24:23.669622+03:30
9	hhhhh@gmail	$2a$11$1wn7EV5AZLsfM/UCrSsZb.jQ2nMyDYQGzlZkM5FyhupXitboG4TP6		2026-12-10 17:27:45.555696+03:30	2026-12-10 17:25:37.182892+03:30
2	bbbb@gmail.com	$2a$11$iRtKZ96nRQIL7h6gM6hIVOPdH2.4BhYYfmlOQPl89RHt.DneykDdW	8AA57E8BE6D5D9EF32C05E77AB637CEB3490B786A17234C51D9A8373BC9DCB79ECBD7C01ADDB7781E72DB5A3FEF343E4BA730DDCD358CD2CC49E0FCAA49543AE	2026-12-12 12:00:03.369497+03:30	2026-11-12 11:53:59.66824+03:30
3	sadsad@gmail.com	$2a$11$dL5epWTYJew2kj3aKmvmmeHoQHLO9q6E5pU2lbXHtQqOwdCZfww3G	341A1708D1CDFB3D310F0C49E74BAE438BF343AFAF9AFD93019BF64984DA996B26ABB305427BB8528C6D320A9FA53ACA7685A313EBBC58F58681E0FFBB16F9BE	2026-12-19 12:45:09.618113+03:30	2026-11-19 12:45:09.620064+03:30
7	aaaa@gmail.com	$2a$11$CZtrA1ouWrEo5neVekPUqe4vivVUiy/VBuJqENoLXdeBWsJkkJve2	123666AD72F7642EED894922BDE4063F577076CE5B2C82FC993719E564A255EF5F8775B6C41C85D6EF222ABDA53B56DFFB601B5825063900535F7A51BF46D537	2027-01-10 13:43:57.779332+03:30	2026-11-25 19:01:30.305649+03:30
1	amirarmi1385@gmail.com	$2a$11$N15PK8uwmupeQX5zBqoqvuTw9MXLEqd.R5LkWNHfHCaIY27IjO5eS	D16AE4BBA9563211B99AC135EF1661BFEF887E8A9083DACC4A2543943E2E1B9334C4D17469D670D25EBABEAF1C332AC27F4FF0DBA2D7CC025C5598DC393C1514	2027-01-10 13:45:56.732887+03:30	2026-11-05 17:35:51.794064+03:30
4	sadsaddasd@gmail.com	$2a$11$R5pPMOrsxx1Rb/gSDRgxr.KF19jKnZqNWw1G.0PHtuDkL/sHeFNjy	8E54D6A022BB66CC0C93FD6860E0A31974FBD67596C67CA1780A8132FE99917F02F1151F58D0834E10F6A558C829A58F7A4F4590C752A596247C2971EC0AE019	2026-12-19 13:20:59.591436+03:30	2026-11-19 12:49:19.314493+03:30
5	amiratmias@gmail.com	$2a$11$e3UIetk3XYEWdMmyVNkl0.EiQKI4owAAvqy5jkeNCZcs4bi8KnM2.	F4F127DC1E71ACF04238A897D6B875E71675FC9D421FF7A6F7E9AAF1C9D90095C41C4978DA263C0FB30CCDE445DE7001A5A8879863CCA831029B1A319DBD091D	2026-12-19 13:23:12.241212+03:30	2026-11-19 13:21:37.354212+03:30
10	dddd@gmail.com	$2a$11$bSpixoCLKs2pK7NuCgYDk.kP4lcjzob4B1px4/OOcoH/Ze6ol6k4u		2026-12-11 12:34:10.296573+03:30	2026-12-10 17:28:14.399024+03:30
11	amirmobile2@gmail.com	$2a$11$VWtTuECl5bQIWhlpvRudset9ReGxEoCFJORTV5T92ULNp1x4tjjam	9775CBBB3FAE957F153516622E3C0AB047F3E12B60C532756D3E3CCECE9B41C3F001D7F0727D2CA3ED434ED3351C7AA8893488DE6D5A66BA8992318AAAD8AF89	2027-01-10 13:11:27.686003+03:30	2026-12-11 12:51:42.253411+03:30
\.


--
-- TOC entry 4984 (class 0 OID 0)
-- Dependencies: 229
-- Name: curriculum_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.curriculum_id_seq', 37, true);


--
-- TOC entry 4985 (class 0 OID 0)
-- Dependencies: 225
-- Name: source_links_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.source_links_id_seq', 10, true);


--
-- TOC entry 4986 (class 0 OID 0)
-- Dependencies: 227
-- Name: unique_curriculumn_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.unique_curriculumn_id_seq', 8, true);


--
-- TOC entry 4987 (class 0 OID 0)
-- Dependencies: 223
-- Name: university_members_academic_rank_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.university_members_academic_rank_id_seq', 44, true);


--
-- TOC entry 4988 (class 0 OID 0)
-- Dependencies: 221
-- Name: university_members_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.university_members_id_seq', 40, true);


--
-- TOC entry 4989 (class 0 OID 0)
-- Dependencies: 219
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 11, true);


--
-- TOC entry 4816 (class 2606 OID 42257)
-- Name: curriculum curriculum_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.curriculum
    ADD CONSTRAINT curriculum_pkey PRIMARY KEY (id);


--
-- TOC entry 4806 (class 2606 OID 42128)
-- Name: source_links source_links_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.source_links
    ADD CONSTRAINT source_links_pkey PRIMARY KEY (id);


--
-- TOC entry 4808 (class 2606 OID 42132)
-- Name: source_links source_links_source_link_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.source_links
    ADD CONSTRAINT source_links_source_link_key UNIQUE (source_link);


--
-- TOC entry 4810 (class 2606 OID 42130)
-- Name: source_links source_links_source_with_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.source_links
    ADD CONSTRAINT source_links_source_with_name_key UNIQUE (source_with_name);


--
-- TOC entry 4802 (class 2606 OID 42112)
-- Name: university_members_academic_rank um_member_rank_unique; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.university_members_academic_rank
    ADD CONSTRAINT um_member_rank_unique UNIQUE (um_member_id, um_member_academic_rank);


--
-- TOC entry 4812 (class 2606 OID 42235)
-- Name: unique_curriculumn unique_curriculumn_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.unique_curriculumn
    ADD CONSTRAINT unique_curriculumn_pkey PRIMARY KEY (id);


--
-- TOC entry 4814 (class 2606 OID 42237)
-- Name: unique_curriculumn unique_curriculumn_user_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.unique_curriculumn
    ADD CONSTRAINT unique_curriculumn_user_id_key UNIQUE (user_id);


--
-- TOC entry 4804 (class 2606 OID 42110)
-- Name: university_members_academic_rank university_members_academic_rank_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.university_members_academic_rank
    ADD CONSTRAINT university_members_academic_rank_pkey PRIMARY KEY (id);


--
-- TOC entry 4792 (class 2606 OID 42093)
-- Name: university_members university_members_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.university_members
    ADD CONSTRAINT university_members_pkey PRIMARY KEY (id);


--
-- TOC entry 4794 (class 2606 OID 42099)
-- Name: university_members university_members_um_bale_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.university_members
    ADD CONSTRAINT university_members_um_bale_id_key UNIQUE (um_bale_id);


--
-- TOC entry 4796 (class 2606 OID 42101)
-- Name: university_members university_members_um_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.university_members
    ADD CONSTRAINT university_members_um_email_key UNIQUE (um_email);


--
-- TOC entry 4798 (class 2606 OID 42095)
-- Name: university_members university_members_um_phone_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.university_members
    ADD CONSTRAINT university_members_um_phone_key UNIQUE (um_phone);


--
-- TOC entry 4800 (class 2606 OID 42097)
-- Name: university_members university_members_um_tel_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.university_members
    ADD CONSTRAINT university_members_um_tel_id_key UNIQUE (um_tel_id);


--
-- TOC entry 4788 (class 2606 OID 41956)
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- TOC entry 4790 (class 2606 OID 41954)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 4819 (class 2606 OID 42258)
-- Name: curriculum curriculum_userid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.curriculum
    ADD CONSTRAINT curriculum_userid_fkey FOREIGN KEY (userid) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- TOC entry 4817 (class 2606 OID 42113)
-- Name: university_members_academic_rank um_member_rank; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.university_members_academic_rank
    ADD CONSTRAINT um_member_rank FOREIGN KEY (um_member_id) REFERENCES public.university_members(id) ON DELETE CASCADE;


--
-- TOC entry 4818 (class 2606 OID 42238)
-- Name: unique_curriculumn unique_curriculumn_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.unique_curriculumn
    ADD CONSTRAINT unique_curriculumn_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


-- Completed on 2026-12-11 13:55:55

--
-- PostgreSQL database dump complete
--

\unrestrict xDGxC6mLeJIkYHtYmvh7YQPGF5880csfQpLjkIcAygh3HSiskYKZFPd2lpXBifq

