--
-- PostgreSQL database dump (Production)
-- Exported: 2026-08-08
-- Tables: applications (55 rows), telegram_settings (1 row), admin_settings (0 rows)
--

SET statement_timeout = 0;
SET lock_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: admin_settings; Type: TABLE
--
CREATE TABLE IF NOT EXISTS public.admin_settings (
    id integer NOT NULL,
    key text NOT NULL,
    value text NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);

CREATE SEQUENCE IF NOT EXISTS public.admin_settings_id_seq AS integer START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
ALTER SEQUENCE public.admin_settings_id_seq OWNED BY public.admin_settings.id;
ALTER TABLE ONLY public.admin_settings ALTER COLUMN id SET DEFAULT nextval('public.admin_settings_id_seq'::regclass);

--
-- Name: applications; Type: TABLE
--
CREATE TABLE IF NOT EXISTS public.applications (
    id integer NOT NULL,
    name text NOT NULL,
    phone text NOT NULL,
    age text NOT NULL,
    income_status text NOT NULL,
    loan_amount text NOT NULL,
    status text DEFAULT 'pending'::text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    carrier text,
    basic_livelihood text,
    four_insurances text,
    disability_registered text
);

CREATE SEQUENCE IF NOT EXISTS public.applications_id_seq AS integer START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
ALTER SEQUENCE public.applications_id_seq OWNED BY public.applications.id;
ALTER TABLE ONLY public.applications ALTER COLUMN id SET DEFAULT nextval('public.applications_id_seq'::regclass);

--
-- Name: telegram_settings; Type: TABLE
--
CREATE TABLE IF NOT EXISTS public.telegram_settings (
    id integer NOT NULL,
    bot_token text NOT NULL,
    chat_id text NOT NULL,
    enabled boolean DEFAULT true NOT NULL,
    bot_username text,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);

CREATE SEQUENCE IF NOT EXISTS public.telegram_settings_id_seq AS integer START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
ALTER SEQUENCE public.telegram_settings_id_seq OWNED BY public.telegram_settings.id;
ALTER TABLE ONLY public.telegram_settings ALTER COLUMN id SET DEFAULT nextval('public.telegram_settings_id_seq'::regclass);

--
-- Data for Name: applications; Type: TABLE DATA
--
INSERT INTO public.applications (id, name, phone, age, income_status, loan_amount, status, created_at, updated_at, carrier, basic_livelihood, four_insurances, disability_registered) VALUES
(1, '테스트', '01012341234', '20대', '연체 중 (연체 여부 미확정)', '500만원 이하', 'pending', '2026-06-25 07:09:30.778291', '2026-06-25 07:09:30.778291', 'SKT', 'O', 'O', 'O'),
(2, '테스트', '01012341234', '20대', '직장 소득 있음', '500만원 이하', 'pending', '2026-06-25 07:11:38.154834', '2026-06-25 07:11:38.154834', 'SKT', 'X', 'X', 'X'),
(3, '장화영', '01092947230', '20대', '직장 소득 있음', '500만원 이상', 'pending', '2026-06-30 07:44:29.948919', '2026-06-30 07:44:29.948919', 'SKT', 'O', 'X', 'X'),
(4, '변기천 ', '01067265504', '50대', '직장 소득 있음', '500만원 이하', 'pending', '2026-07-01 01:12:37.55169', '2026-07-01 01:12:37.55169', 'SKT', NULL, 'O', NULL),
(5, '조중엽', '01049682634', '30대', '직장 소득 있음', '500만원 이하', 'pending', '2026-07-06 02:27:49.997233', '2026-07-06 02:27:49.997233', '알뜰폰(LGU+)', 'X', 'O', 'X'),
(6, '김선희', '01030117089', '50대', '무직 (소득 없음)', '500만원 이하', 'pending', '2026-07-07 04:30:02.454245', '2026-07-07 04:30:02.454245', 'KT', 'O', 'X', 'X'),
(7, '김선희', '01030117088', '50대', '무직 (소득 없음)', '500만원 이하', 'pending', '2026-07-07 04:31:34.293463', '2026-07-07 04:31:34.293463', 'KT', 'O', 'X', 'X'),
(8, '오말임', '01050372630', '60대 이상', '직장 소득 있음', '500만원 이하', 'pending', '2026-07-08 01:24:35.631687', '2026-07-08 01:24:35.631687', 'SKT', NULL, 'X', NULL),
(9, '박미화 ', '01021367012', '50대', '무직 (3개월 이전 소득 있음)', '500만원 이상', 'pending', '2026-07-08 05:37:01.733885', '2026-07-08 05:37:01.733885', '알뜰폰(SKT)', NULL, NULL, NULL),
(10, '염인애', '6707292048012', '50대', '연체 중 (연체 여부 미확정)', '500만원 이상', 'pending', '2026-07-08 06:21:14.131452', '2026-07-08 06:21:14.131452', 'KT', 'X', 'X', 'X'),
(11, '신류진', '01056307564', '30대', '무직 (소득 없음)', '500만원 이하', 'pending', '2026-07-08 06:37:00.578577', '2026-07-08 06:37:00.578577', '알뜰폰(LGU+)', 'X', 'X', 'X'),
(12, '백동균', '01031935012', '30대', '연체 중 (연체 여부 미확정)', '500만원 이상', 'pending', '2026-07-09 06:18:16.574905', '2026-07-09 06:18:16.574905', '알뜰폰(SKT)', 'X', 'X', 'O'),
(13, '손주원', '01032019166', '30대', '직장 소득 있음', '500만원 이하', 'pending', '2026-07-09 14:53:46.496428', '2026-07-09 14:53:46.496428', 'LGU+', 'X', 'O', 'X'),
(14, '김정희', '010 5895 9116', '50대', '직장 소득 있음', '500만원 이상', 'pending', '2026-07-09 16:00:27.21997', '2026-07-09 16:00:27.21997', 'KT', 'X', 'O', 'X'),
(15, '손경희', 'ㅇ01033681722', '60대 이상', '무직 (소득 없음)', '500만원 이상', 'pending', '2026-07-13 07:15:43.56937', '2026-07-13 07:15:43.56937', 'KT', NULL, NULL, NULL),
(16, '김설희', '01044272263', '20대', '직장 소득 있음', '500만원 이상', 'pending', '2026-07-14 06:37:01.220393', '2026-07-14 06:37:01.220393', 'KT', 'X', 'X', 'X'),
(17, '이현정', '01091523474', '50대', '직장 소득 있음', '500만원 이상', 'pending', '2026-07-14 07:25:33.622103', '2026-07-14 07:25:33.622103', '알뜰폰(SKT)', NULL, 'O', NULL),
(18, '박유화', '01055437600', '60대 이상', '무직 (소득 없음)', '500만원 이하', 'pending', '2026-07-15 05:26:32.908253', '2026-07-15 05:26:32.908253', 'LGU+', 'O', 'O', 'O'),
(19, '이미자', '01058503001', '60대 이상', '연체 중 (연체 여부 미확정)', '500만원 이상', 'pending', '2026-07-15 06:54:03.983517', '2026-07-15 06:54:03.983517', 'KT', NULL, NULL, NULL),
(20, '이영연 ', '01090560488', '60대 이상', '연체 중 (3개월 이상)', '500만원 이상', 'pending', '2026-07-16 02:46:57.785015', '2026-07-16 02:46:57.785015', 'KT', NULL, NULL, NULL),
(21, '김연순', '01079336738', '60대 이상', '무직 (소득 없음)', '500만원 이상', 'pending', '2026-07-20 00:50:04.724524', '2026-07-20 00:50:04.724524', 'KT', NULL, NULL, NULL),
(22, '김준호', '01073867532', '40대', '연체 중 (연체 여부 미확정)', '500만원 이상', 'pending', '2026-07-20 07:56:44.03312', '2026-07-20 07:56:44.03312', 'KT', 'X', 'X', 'X'),
(23, '한봉수', '01050509128', '20대', '직장 소득 있음', '500만원 이상', 'pending', '2026-07-21 16:51:05.700213', '2026-07-21 16:51:05.700213', 'KT', 'X', 'X', 'X'),
(24, '권요한', '01080227106', '20대', '직장 소득 있음', '500만원 이상', 'pending', '2026-07-22 01:12:57.729561', '2026-07-22 01:12:57.729561', 'LGU+', 'X', 'O', 'X'),
(25, '강병찬', '01074349874', '30대', '직장 소득 있음', '500만원 이하', 'pending', '2026-07-22 02:31:27.312701', '2026-07-22 02:31:27.312701', 'KT', 'X', 'O', 'X'),
(26, '권요한', '01080227106', '20대', '직장 소득 있음', '500만원 이상', 'pending', '2026-07-23 01:01:54.650988', '2026-07-23 01:01:54.650988', 'LGU+', 'X', 'O', 'X'),
(27, '권요한', '01080227106', '20대', '직장 소득 있음', '500만원 이상', 'pending', '2026-07-23 09:34:15.236409', '2026-07-23 09:34:15.236409', 'LGU+', 'X', 'O', 'X'),
(28, '이준영', '01030700736', '20대', '무직 (소득 없음)', '500만원 이하', 'pending', '2026-07-23 21:21:13.387746', '2026-07-23 21:21:13.387746', 'KT', 'X', 'X', 'X'),
(29, '나원호', '01088764090', '30대', '직장 소득 있음', '500만원 이하', 'pending', '2026-07-24 03:03:14.554092', '2026-07-24 03:03:14.554092', 'SKT', 'X', 'O', 'X'),
(30, '안유경', '01081100729', '20대', '무직 (소득 없음)', '500만원 이하', 'pending', '2026-07-24 04:55:52.692696', '2026-07-24 04:55:52.692696', '알뜰폰(LGU+)', 'X', 'X', 'X'),
(31, '안유경', '01081100729', '20대', '무직 (소득 없음)', '500만원 이하', 'pending', '2026-07-24 05:23:03.492882', '2026-07-24 05:23:03.492882', '알뜰폰(LGU+)', 'X', 'X', 'X'),
(32, '염인애 ', '01092875726', '50대', '무직 (소득 없음)', '500만원 이상', 'pending', '2026-07-24 05:45:19.94752', '2026-07-24 05:45:19.94752', 'KT', 'X', 'X', 'X'),
(33, '김명희', '01077347972', '30대', '연체 중 (연체 여부 미확정)', '500만원 이하', 'pending', '2026-07-24 06:56:52.058862', '2026-07-24 06:56:52.058862', '알뜰폰(LGU+)', 'X', 'X', 'X'),
(34, '박선율', '01098841262', '30대', '무직 (3개월 이전 소득 있음)', '500만원 이상', 'pending', '2026-07-25 09:29:29.0517', '2026-07-25 09:29:29.0517', '알뜰폰(LGU+)', 'X', 'X', 'X'),
(35, '이륜형', '01026364463', '20대', '직장 소득 있음', '500만원 이하', 'pending', '2026-07-27 01:33:45.339097', '2026-07-27 01:33:45.339097', 'LGU+', 'X', 'O', 'X'),
(36, '허준', '01087214286', '20대', '무직 (3개월 이전 소득 있음)', '500만원 이상', 'pending', '2026-07-28 10:47:48.026592', '2026-07-28 10:47:48.026592', 'SKT', 'X', 'O', 'X'),
(37, '황경선', '01075926171', '30대', '연체 중 (연체 여부 미확정)', '500만원 이하', 'pending', '2026-07-29 01:23:38.939691', '2026-07-29 01:23:38.939691', 'KT', 'X', 'X', 'X'),
(38, '이수경', '01099739023', '20대', '직장 소득 있음', '500만원 이하', 'pending', '2026-07-29 11:30:56.185433', '2026-07-29 11:30:56.185433', 'KT', 'X', 'O', 'X'),
(39, '송민아', '01055263239', '40대', '직장 소득 있음', '500만원 이상', 'pending', '2026-07-31 05:14:53.286795', '2026-07-31 05:14:53.286795', 'KT', 'X', 'O', 'X'),
(40, '조연숙', '01029775181', '60대 이상', '직장 소득 있음', '500만원 이하', 'pending', '2026-08-01 23:12:13.243734', '2026-08-01 23:12:13.243734', 'KT', NULL, 'O', NULL),
(41, '윤청수', '01092874661', '20대', '연체 중 (연체 여부 미확정)', '500만원 이하', 'pending', '2026-08-02 05:05:14.082537', '2026-08-02 05:05:14.082537', 'KT', 'X', 'X', 'X'),
(42, '정영호', '01091058358', '40대', '직장 소득 있음', '500만원 이하', 'pending', '2026-08-02 06:51:40.96353', '2026-08-02 06:51:40.96353', 'KT', 'X', 'O', 'X'),
(43, '박한열', '01043839720', '30대', '직장 소득 있음', '500만원 이하', 'pending', '2026-08-03 01:20:13.368736', '2026-08-03 01:20:13.368736', 'KT', 'X', 'O', 'X'),
(44, '박한열', '01043839720', '30대', '직장 소득 있음', '500만원 이하', 'pending', '2026-08-03 05:51:01.618154', '2026-08-03 05:51:01.618154', 'KT', 'X', 'O', 'X'),
(45, '박민서', '01062381372', '30대', '무직 (소득 없음)', '500만원 이상', 'pending', '2026-08-03 15:03:30.234695', '2026-08-03 15:03:30.234695', 'SKT', 'X', 'X', 'X'),
(46, '김경진', '01062333564', '30대', '직장 소득 있음', '500만원 이하', 'pending', '2026-08-04 10:57:16.694215', '2026-08-04 10:57:16.694215', 'KT', 'X', 'O', 'X'),
(47, '주재민', '01084422198', '20대', '무직 (3개월 이전 소득 있음)', '500만원 이하', 'pending', '2026-08-04 12:38:49.684656', '2026-08-04 12:38:49.684656', 'LGU+', 'X', 'X', 'X'),
(48, '최한준', '01044001892', '30대', '직장 소득 있음', '500만원 이상', 'pending', '2026-08-05 03:10:18.711601', '2026-08-05 03:10:18.711601', 'KT', 'X', 'O', 'X'),
(49, '우미라', '010-4613-3120', '40대', '직장 소득 있음', '500만원 이상', 'pending', '2026-08-06 02:46:23.075541', '2026-08-06 02:46:23.075541', '알뜰폰(KT)', 'X', 'O', 'X'),
(50, '손건우', '01099312187', '20대', '직장 소득 있음', '500만원 이하', 'pending', '2026-08-06 23:33:50.133212', '2026-08-06 23:33:50.133212', 'KT', 'X', 'O', 'X'),
(51, '김요한', '01099497039', '20대', '무직 (3개월 이전 소득 있음)', '500만원 이하', 'pending', '2026-08-06 23:41:15.528263', '2026-08-06 23:41:15.528263', 'LGU+', 'X', 'X', 'X'),
(52, '김요한', '01099497039', '20대', '무직 (3개월 이전 소득 있음)', '500만원 이하', 'pending', '2026-08-07 01:02:10.397372', '2026-08-07 01:02:10.397372', 'LGU+', 'X', 'X', 'X'),
(53, '김종태', '01041155450', '50대', '연체 중 (연체 여부 미확정)', '500만원 이하', 'pending', '2026-08-07 02:01:46.850556', '2026-08-07 02:01:46.850556', 'LGU+', NULL, 'O', NULL),
(54, '김요한', '01099497039', '20대', '무직 (3개월 이전 소득 있음)', '500만원 이하', 'pending', '2026-08-07 02:35:45.332397', '2026-08-07 02:35:45.332397', 'LGU+', 'X', 'X', 'X'),
(55, '문무철', '010-2475-8351', '50대', '직장 소득 있음', '500만원 이상', 'pending', '2026-08-07 11:45:37.0887', '2026-08-07 11:45:37.0887', 'LGU+', NULL, 'O', NULL);

--
-- Data for Name: telegram_settings; Type: TABLE DATA
--
INSERT INTO public.telegram_settings (id, bot_token, chat_id, enabled, bot_username, updated_at) VALUES
(1, '8912894787:AAEBVJNAm7aOV9EXExWfc5MTwLhEJ4quVmo', '-5487677581', true, 'dlqnwls123_bot', '2026-06-25 07:11:30.059');

--
-- Primary key constraints
--
ALTER TABLE ONLY public.admin_settings ADD CONSTRAINT admin_settings_pkey PRIMARY KEY (id);
ALTER TABLE ONLY public.applications ADD CONSTRAINT applications_pkey PRIMARY KEY (id);
ALTER TABLE ONLY public.telegram_settings ADD CONSTRAINT telegram_settings_pkey PRIMARY KEY (id);

--
-- Sequence resets (set to next available id)
--
SELECT pg_catalog.setval('public.applications_id_seq', 55, true);
SELECT pg_catalog.setval('public.telegram_settings_id_seq', 1, true);
SELECT pg_catalog.setval('public.admin_settings_id_seq', 1, false);

-- PostgreSQL database dump complete
