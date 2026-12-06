<!--
BITS OF DANYA — PROFILE README
Facts only: every number below comes from the linked repos or from my CV.
-->

<div align="center">

<img src="./assets/hero.svg" width="100%" alt="Daniil Chepko — ML Engineer, Software Engineer, Tech Lead"/>

<br/>

**[bitsofdanya@gmail.com](mailto:bitsofdanya@gmail.com)** &nbsp;·&nbsp; **[Telegram @bits_of_danya](https://t.me/bits_of_danya)** &nbsp;·&nbsp; **[LinkedIn](https://www.linkedin.com/in/daniil-chepko)** &nbsp;·&nbsp; **[cadio.ru](https://cadio.ru)**

Saint Petersburg · remote, hybrid or relocation

</div>

## About

I'm Daniil, an **ML / AI engineer** who also builds the backend and frontend around the model, so it ships as a working product.

- **2 years of production ML at [RUTUBE](https://rutube.ru)** (full-time, 2023–2025): video classification and tagging, NLP, computer vision, features for the recommender.
- **Now:** ML & full-stack engineer at TrustDesk (AI contract review). Co-founder and tech lead of Cadio, backend lead of PolyK.
- **Captain of hackathon team 5bit:** 3rd place in the final of Moscow's *Leaders of Digital Transformation 2026*, 2nd place in the *CosmoHack 2026* final.
- **Mentoring:** track mentor at *AI Challenge 2026* (Sber & AI Alliance Russia, Jun–Nov 2026, 3 ML cases), technical expert for RUTUBE's case at *Digital Breakthrough 2024*.
- 3rd-year student in Information Systems & Technologies at Peter the Great St. Petersburg Polytechnic University.

## What I work on

| Area | What I do | Tools |
|---|---|---|
| **ML / LLM** | NLP, computer vision, ranking and recommendations, LLM agents, RAG, evaluation | Python, PyTorch, Transformers, CatBoost, LightGBM, ONNX, YOLO, U-Net, vLLM, LangGraph, MCP |
| **Backend** | services, APIs and data models that survive real load | Go (Gin, chi, pgx, sqlc), FastAPI, gRPC + protobuf, PostgreSQL / PostGIS, Redis, Kafka, WebSocket |
| **Frontend & mobile** | product UIs, dashboards, admin panels, mobile apps | TypeScript, React, Next.js, TanStack Query, Tailwind, Flutter |
| **MLOps & infra** | deployment, CI/CD, monitoring, experiment tracking | Docker, Kubernetes, MLflow, Airflow, GitHub Actions, GitLab CI, Prometheus, Grafana, Caddy |
| **Data & maths** | analytics, A/B tests, optimisation, simulation | SQL, pandas, Polars, SciPy, Monte Carlo, linear and convex optimisation |

**Open to:** ML / LLM Engineer, Backend (Go / Python) and Full-stack roles, plus project work: AI automation, computer-vision video analytics, forecasting.

## Selected work

### Hackathon projects (open source)

| Project | What it does | Results | Stack |
|---|---|---|---|
| **[Vena](https://github.com/BitsOfDanya/Vena)**<br/>3rd place, LDT 2026 final | Forecasts incidents in Moscow utility tunnels 6–72 h ahead from 313M sensor events | ECE ≤ 0.038 (calibrated), SHAP explanations, median 24 s from event to forecast | CatBoost, LightGBM, FastAPI, PostgreSQL, Next.js |
| **[Littora](https://github.com/BitsOfDanya/Littora)**<br/>2nd place, CosmoHack 2026 final | Detects floating marine litter on Sentinel-2 imagery and forecasts its drift | F1 0.91, PR-AUC 0.976, 0.08 s per 256×256 tile on CPU | PyTorch → ONNX (RA-U-Net), FastAPI, Next.js, deck.gl |
| **[KROMA](https://github.com/BitsOfDanya/KROMA)**<br/>CosmoHack 2026 | Wildfire monitoring on VIIRS + Sentinel-2 and patrol-planning optimisation | Active-fire F1 0.958; optimal patrol plan catches 26.4% of new fires vs 6.9% for a uniform plan | LightGBM, U-Net, SciPy, FastAPI, Next.js |
| **[NORD-48](https://github.com/BitsOfDanya/NORD-48)**<br/>CosmoHack 2026 | Resilience simulator for a 48-satellite constellation with a 3D globe | 12 / 12 reference metrics, CatBoost surrogate makes search 4.9× faster, 379 tests | FastAPI, NetworkX, SciPy, CatBoost, three.js |

### Work and products (private repos, walkthrough on request)

- **RUTUBE, video understanding:**
  - hierarchical classifier with 0.885 accuracy and 0.858 macro-F1 (XGBoost baseline: 0.72);
  - IAB taxonomy classifier on a fine-tuned RuBERT, accuracy from 0.55 to 0.68;
  - multimodal tagging with YOLOv8 and MMAction2: up to +30% quality on new videos and half the manual labelling.
- **TrustDesk (Otmera), AI contract review:** a gRPC ML service (PDF / DOCX parsing, clause chunking, fact extraction, 16 risk rules, BM25 retrieval, LLM via vLLM or YandexGPT), contracts checked in CI with buf, and a Next.js frontend.
- **[Cadio](https://cadio.ru), sports communities:** a Go modular monolith (OpenAPI-first, PostGIS), a Next.js web app and a Flutter app, plus custom APNs / FCM / RuStore push clients. 5 partner clubs; closed beta with 100 users.
- **PolyK, student super-app for SPbPU:** Go, PostgreSQL, Redis and WebSocket. The pilot ran with 80 students. A k6 load test after optimisation showed **1,290 RPS at p95 23 ms**, up from 739 RPS at p95 222 ms.
- **Client work:**
  - cattle-farm video analytics with YOLO11 teacher→student and tracking: a ~47-camera design, 3–5 ms per frame;
  - an AI risk radar for an investor on MOEX data: in a 2020–2026 backtest the max drawdown was −18.1% against −32.8%;
- **LLM agents:** a travel assistant on Tutu MCP, Lua code generation with self-repair (True Tech Hack), and an LLM business assistant (Alfa Hack).

## Research & coursework

- **Kadrograf (HireMap):** decision support for IT hiring, a university R&D project (team of 4). I'm first author of the papers for SPbPU Science Week 2026 and InnoTech 2026.
  - Query parsing was correct in 401 of 412 fields on 80 queries written by a teammate who had not seen the code.
  - A Monte-Carlo time-to-hire model (hiring-funnel stages, 4,000 runs) stays within 0.29 p.p. of the exact solution.
  - LLM text is rejected if any number differs from the computed values.
  - The study covered 1,915 vacancies and 108 scenarios.
  - Stack: React 19, Go + PostgreSQL + SSE, a Python gRPC service, hh.ru and "Rabota Rossii" APIs.
- **Wildfire patrol optimisation:** coursework that continues the KROMA hackathon project. The task is to split 40 flight hours a day across 77 districts, using 564k VIIRS hotspots.
  - I implemented 7 methods from scratch in NumPy: simplex, piecewise-linear programming, gradient projection with Barzilai–Borwein steps, KKT in O(n log n), dynamic programming, and a projection-operator method with a Newton scheme.
  - Results match SciPy / HiGHS to 1e-15. The KKT method solves the task in 0.04 ms.
  - The optimal plan catches 26.4% of new fires, against 6.9% for a uniform plan.
- **Blood-glucose regulation model:** nonlinear ODEs, stability analysis, SimInTech + Python, Monte-Carlo sensitivity analysis.

## Awards

- **Leaders of Digital Transformation 2026** (Moscow Mayor's contest): 3rd place in the final.
- **CosmoHack 2026:** 2nd place in the final, ₽200,000 prize. Qualifier projects: KROMA and NORD-48.
- **Avito product-ranking competition 2026:** top-40 on the public leaderboard, NDCG 0.390.
- **Digital Breakthrough: AI Season:** prizes every year.
  - 2023: regional winner (video object detection), plus 6th place at a second regional hackathon.
  - 2024: regional winner and prize-winner (flood segmentation, score 0.93; speech recognition).
- **Leaders of Digital Transformation 2023:** finalist, 5th place, as team lead.
- **2023:**
  - National Technology Olympiad prize-winner;
  - winner of the All-Russian Engineering Challenge;
  - winner of the Kurchatov Tournament;
  - 1st place at the Antihackathon;
  - 3rd place at RLT.Hack;
  - SechenovTech accelerator finalist (SmartBlood Test won a grant);
  - Neva CTF.
- **Also took part in:** ProfBuh Hack, Sovcombank Team Challenge 2024, Digital Breakthrough Central District 2024, the Rosatom case 2024, GO.ALGO, IT_one Cup 2025, VK RecSys Challenge 2025, Alfa Hack 2025, True Tech Hack 2026 and the Kryptonite datathon 2026.

<div align="center">

<br/>

<sub>Have a hard ML or product problem? Write to <a href="https://t.me/bits_of_danya">@bits_of_danya</a>.</sub>

</div>
