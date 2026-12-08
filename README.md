<!--
BITS OF DANYA — PROFILE README
Facts only: every number below comes from the linked repos, their reports, or my CV.
-->

<div align="center">

<img src="./assets/hero.svg" width="100%" alt="Daniil Chepko — ML Engineer, Software Engineer, Tech Lead"/>

<br/>

<a href="mailto:bitsofdanya@gmail.com"><b>Email</b></a> &nbsp;·&nbsp;
<a href="https://t.me/bits_of_danya"><b>Telegram</b></a> &nbsp;·&nbsp;
<a href="https://www.linkedin.com/in/daniil-chepko"><b>LinkedIn</b></a> &nbsp;·&nbsp;
<a href="https://cadio.ru"><b>cadio.ru</b></a>

<sub>Saint Petersburg, Russia</sub>

</div>

<br/>

I build ML systems end to end: **the model, the service around it and the interface people use.** **2.5+ years in production**, including two years of ML at **[RUTUBE](https://rutube.ru)**, now LLM contract review at TrustDesk and two products where I'm the tech lead. In my spare time I captain the hackathon team **5bit**.

<br/>

<img src="./assets/highlights.svg" width="100%" alt="2.5+ years in production, 2 at RUTUBE · 3rd place, Leaders of Digital Transformation 2026 · 2nd place, CosmoHack 2026 final · 313.5M sensor events · F1 0.91 · 1,290 RPS at p95 23 ms"/>

## ⚡ What I do

| | |
|---|---|
| 🧠 **Machine learning** | NLP and text classification, computer vision on video and satellite imagery, ranking and recommendations, time-series forecasting, calibration and evaluation |
| 🤖 **LLM systems** | RAG, agents on LangGraph and MCP, structured output, self-repairing code generation, self-hosted models on vLLM / Ollama, eval sets |
| ⚙️ **Backend** | Go and Python services, gRPC + protobuf contracts, PostgreSQL / PostGIS, Redis, Kafka, WebSocket, load testing |
| 🔐 **Security** | OAuth 2.0 / OIDC with PKCE, JWT with refresh-token rotation, TOTP MFA, argon2id, RBAC and audit logs, upload scanning, encrypted backups, govulncheck in CI |
| 🖥️ **Product** | Next.js / React dashboards and web apps, Flutter mobile apps, maps with MapLibre and deck.gl |
| 🚀 **Delivery** | Docker, Kubernetes, MLflow, Airflow, CI/CD on GitHub Actions and GitLab CI, Prometheus + Grafana |
| 📐 **Maths** | convex and linear optimisation, Monte-Carlo simulation, statistics and A/B tests |

<details>
<summary><b>Full stack list</b></summary>
<br/>

**ML / DL:** Python, PyTorch, Hugging Face Transformers, scikit-learn, CatBoost, LightGBM, XGBoost, ONNX Runtime, YOLOv8 / YOLO11, U-Net, DeepLab, MMAction2, ECAPA-TDNN, FAISS, SHAP<br/>
**LLM:** vLLM, Ollama, LangGraph, MCP, OpenAI-compatible APIs, YandexGPT, BM25, bge-m3<br/>
**Backend:** Go (Gin, chi, pgx, sqlc), FastAPI, Django, gRPC, buf, PostgreSQL / PostGIS, Redis, Kafka, DuckDB<br/>
**Frontend & mobile:** TypeScript, React, Next.js, TanStack Query, Tailwind, MapLibre, deck.gl, three.js, Flutter<br/>
**Infra:** Docker, Kubernetes, MLflow, Airflow, GitHub Actions, GitLab CI, Caddy, Prometheus, Grafana, k6<br/>
**Data & maths:** SQL, pandas, Polars, NumPy, SciPy, HiGHS, Monte Carlo

</details>

## 🛰️ Featured projects

<table>
<tr>
<td width="50%"><a href="https://github.com/BitsOfDanya/Vena"><img src="./assets/card-vena.svg" width="100%" alt="Vena"/></a></td>
<td width="50%"><a href="https://github.com/BitsOfDanya/Littora"><img src="./assets/card-littora.svg" width="100%" alt="Littora"/></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/BitsOfDanya/KROMA"><img src="./assets/card-kroma.svg" width="100%" alt="KROMA"/></a></td>
<td width="50%"><a href="https://github.com/BitsOfDanya/NORD-48"><img src="./assets/card-nord48.svg" width="100%" alt="NORD-48"/></a></td>
</tr>
</table>

**Vena.** The case came from Moscow's utility-tunnel operator. The system forecasts pump, ventilation, power and flooding incidents and builds a morning inspection list. A streaming replay of 64k events confirmed the timing: median 24 s and p95 48 s from an event to an updated forecast, against a 300 s requirement. It has 435 tests across the backend, frontend and ML.

**Littora.** The detector exported to ONNX gives a calibrated probability. On known clean Black Sea background it made 1 false positive in 489k pixels. Litter density comes with an 80% conformal interval. The drift forecast has a calibrated 90% cloud that contains 90–100% of real positions.

**KROMA.** It segments active fire on VIIRS and estimates burn severity on Sentinel-2 with a U-Net ensemble. Its patrol module splits flight hours across districts with 7 solvers I wrote from scratch. The public score went from 0.553 to 0.818 over six versions.

## 💼 Work

> Production and client code is private. Walkthroughs on request.

**RUTUBE** · *ML Engineer, full-time, 2023–2025*: video understanding for one of Russia's largest video platforms.
- Hierarchical video classifier: **0.885 accuracy, 0.858 macro-F1**, against 0.72 for the XGBoost baseline.
- IAB taxonomy classifier on a fine-tuned RuBERT: accuracy up from **0.55 to 0.68**.
- Multimodal tagging with YOLOv8 + MMAction2: **up to +30%** quality on new videos, **half** the manual labelling.

**TrustDesk (Otmera)** · *ML & full-stack engineer, 2026–now*: LLM contract review for B2B.
- gRPC ML service: PDF / DOCX parsing, clause chunking, fact extraction, **16 risk rules**, BM25 retrieval, LLM on vLLM.
- First run on 15 real public-procurement contracts: **14 of 15 parsed, 791k characters in 2.4 s** before the LLM, 182 facts extracted, **61 tests**.
- Eval protocol for 100 labelled contracts, sized with Wilson intervals. Targets: extraction F1 ≥ 0.85, critical-risk recall ≥ 0.90.

**[Cadio](https://cadio.ru)** · *co-founder & tech lead*: a platform for sports communities.
- Go modular monolith (OpenAPI-first, PostGIS), a Next.js web app and a Flutter app, and our own APNs / FCM / RuStore push clients.
- Team of **8** with 2 engineers. **5 partner clubs**, closed beta with **100 users**.

**PolyK** · *backend lead*: student super-app for SPbPU.
- Team of about **10**. Go, PostgreSQL, Redis, WebSocket. Pilot with **80 students**.
- A k6 load test went from **739 RPS at p95 222 ms to 1,290 RPS at p95 23 ms** after optimisation.

**Client projects**
- Cattle-farm video analytics: YOLO11 teacher → student with tracking, **3–5 ms per frame**, designed for about 47 cameras.
- AI risk radar on MOEX data: in a 2020–2026 backtest, max drawdown **−18.1% vs −32.8%** for the market.

## 🔬 Research

- **Kadrograf (HireMap)**: decision support for IT hiring, a university R&D project. I'm first author of the papers for SPbPU Science Week 2026 and InnoTech 2026.
  - Query parsing was correct in **401 of 412 fields**.
  - A Monte-Carlo time-to-hire model with **4,000 runs** stays within **0.29 pp** of the exact solution.
  - **1,915 vacancies** and 108 scenarios.
  - Stack: React 19, Go + PostgreSQL + SSE, Python gRPC service.
- **Wildfire patrol optimisation**: coursework that continues KROMA. It splits 40 flight hours a day across 77 districts using 564k VIIRS hotspots.
  - 7 methods in NumPy (simplex, gradient projection with Barzilai–Borwein steps, KKT in O(n log n), DP, a Newton projection scheme), checked against SciPy / HiGHS to **1e-15**.
  - The optimal plan catches **26.4%** of new fires vs **6.9%** for a uniform plan.
- **Blood-glucose regulation model**: nonlinear ODEs, stability analysis, Monte-Carlo sensitivity.

## 🏆 Hackathons

| Event | Result | Project · key numbers |
|---|---|---|
| **Leaders of Digital Transformation 2026** (Moscow) | 🥉 3rd place, final | Vena · 313.5M events, 24 s median latency |
| **CosmoHack 2026** | 🥈 2nd place, final | Littora · F1 0.91, 0.08 s per tile on CPU |
| CosmoHack 2026, qualifiers | qualified for the final | KROMA · F1 0.881 → 0.960; NORD-48 · N-1 / N-2 passed |
| True Tech Hack 2026 | — | LocalScript · local-LLM Lua generation: 10 / 10 tasks, 5 / 5 repairs |
| Tutu MCP case | — | TuTuMCP · LangGraph travel agent, 5 services, 154 tests |
| Avito ranking competition 2026 | top-20 teams | LightGBM lambdarank + listwise transformer, NDCG 0.390 |
| Digital Breakthrough: AI Season 2023–2024 | 🏅 national winner, 3× regional winner | flood segmentation on satellite imagery (score 0.93), video object detection, speech recognition |
| Leaders of Digital Transformation 2023 | finalist, 5th, team lead | travel-package recommender |

<details>
<summary><b>More: 2023 awards and other hackathons</b></summary>
<br/>

**2023**
- National Technology Olympiad: prize-winner.
- All-Russian Engineering Challenge and the Kurchatov Tournament: winner.
- Antihackathon: 1st place.
- RLT.Hack: 3rd place.
- SechenovTech accelerator (Sechenov University): finalist; SmartBlood Test won a grant and press coverage.
- Neva CTF.

**Also competed, as captain of 5bit:**
- Alfa Hack 2025: LLM business assistant.
- Kryptonite datathon 2026: speaker search across 11,053 voices.
- Rosatom case 2024: 1,000 synthetic marking images for YOLO.
- IT_one Cup 2025: antifraud service.
- VK RecSys Challenge 2025.
- Sovcombank Team Challenge 2024.
- ProfBuh Hack.
- GO.ALGO.

</details>

## 🤝 Community

- **AI Challenge 2026** (Sber & AI Alliance Russia, Jun–Nov 2026): track mentor for the student track, 3 ML cases.
- **Digital Breakthrough 2024**: technical expert for RUTUBE's case on generating video descriptions.
- Attended HighLoad++ 2024.

<br/>

<div align="center">
<img src="./assets/footer-signal.svg" width="100%" alt="research → architecture → engineering → integration → ship"/>

<sub>Have a hard ML or product problem? Write to <a href="https://t.me/bits_of_danya">@bits_of_danya</a>.</sub>
</div>
