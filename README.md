<picture>
  <source media="(max-width: 767px)" srcset="./assets/profile-mini-en.svg">
  <img src="./assets/profile-en.svg" width="100%" alt="Daniil Chepko · ML Engineer · Data science, analytics and data engineering · Web and mobile apps · ex-RUTUBE · Saint Petersburg · English and Russian">
</picture>

<p align="center">
  <a href="https://t.me/bits_of_danya"><img width="126" src="./assets/link-telegram.svg" alt="Telegram"></a>&nbsp;<a href="https://www.linkedin.com/in/daniil-chepko/"><img width="126" src="./assets/link-linkedin.svg" alt="LinkedIn"></a>
  <a href="https://gitlab.com/bitsofdanya"><img width="126" src="./assets/link-gitlab.svg" alt="GitLab"></a>&nbsp;<a href="https://x.com/bitsofdanya"><img width="126" src="./assets/link-x.svg" alt="Follow @bitsofdanya on X"></a>&nbsp;<a href="mailto:bitsofdanya@gmail.com"><img width="126" src="./assets/link-email.svg" alt="Email"></a>
</p>

For two years at **RUTUBE**, I built models that classified and tagged videos and helped power recommendations. Combining text analysis with object and action recognition cut manual labelling in half.

I build data pipelines, train models and deploy them behind APIs. Two projects I’m working on are a **market risk dashboard** for a private investor and an **LLM contract review tool** that cites the clauses behind each answer.

<details>
<summary><b>Applied ML</b> · video, recommendations and LLMs</summary>

- **RUTUBE** · ML Engineer, 2023–2025. My video classifier reached **88.5% accuracy** at the top level of a three-level hierarchy, up from a 72% baseline. For IAB classification, I fine-tuned RuBERT on 48,000 texts and improved accuracy from 55% to 68%.
- **Video tagging** · I combined text embeddings with YOLO detections and action recognition from MMAction2. Embeddings also let us add new topics without retraining the classifier.
- **berestor** · I develop the contract review service, its gRPC interface and the web client. The service extracts facts, checks 16 risk rules and uses BM25 to retrieve clauses for the LLM. The first run parsed **14 of 15** procurement contracts and extracted 182 facts. The remaining scan needed OCR.

</details>

<details>
<summary><b>Client work</b> · data pipelines, analytics, computer vision and mobile</summary>

- **Market risk** · I combine market data with news by ticker, calculate a risk index and track how forecasts compare with outcomes.
- **Kareta** · I delivered a Flutter app and Flask backend for a gaming platform. The app includes player profiles, chat and tournaments. I used Firebase for sign-in, data and push notifications.
- **Farm analytics** · I surveyed 17 cameras and designed a video system for about 47. It uses YOLO11 on RTSP streams to count cattle, track feed deliveries and trigger Telegram alerts.
- **Wildberries** · I built a Python pipeline to compare competing products. Four listings had 19,231 reviews in total. I sampled 520 for LLM analysis and turned recurring complaints into product recommendations in an HTML report.

</details>

<details>
<summary><b>My apps</b> · sports, campus life and music</summary>

- **[Cadio.](https://github.com/Cadio-Team)** · I co-founded a sports app that helps people find local clubs and training partners. I built the Go and PostGIS backend, Next.js web app and Flutter client. Five clubs and 100 users joined the closed beta.
- **PolyK** · I lead a team of about ten building a campus app for timetables, study materials and peer mentoring. I wrote the Go backend and most of the React client. We piloted it with **80 students**. In a k6 load test, optimisation raised throughput from 739 to **1,290 requests/s** and cut p95 latency from 222 to **23 ms**.
- **Wave by Narrowbird** · I wanted shuffle to be reversible. Even after a restart, switching it off restores the original queue.

</details>

### Hackathons with 5bit

I captain **5bit**. I’ve earned **15+ prizes** across **25+ hackathons and olympiads**.

<p align="center">
  <a href="https://github.com/BitsOfDanya/Vena"><img src="./assets/vena.svg" width="405" alt="Vena · forecasting tunnel incidents from 313.5M events · 3rd in the 2026 Moscow Leaders of Digital Transformation final"></a>
  <a href="https://github.com/BitsOfDanya/Littora"><img src="./assets/littora.svg" width="405" alt="Littora · marine litter detection and drift forecasting · F1 0.91 · 2nd in the CosmoHack 2026 final"></a>
  <br>
  <a href="https://github.com/BitsOfDanya/KROMA"><img src="./assets/kroma.svg" width="405" alt="KROMA · wildfire mapping and patrol planning · active-fire F1 0.96"></a>
  <a href="https://github.com/BitsOfDanya/NORD-48"><img src="./assets/nord48.svg" width="405" alt="NORD-48 · tested every pair of satellite failures in a 48-satellite network"></a>
  <br>
  <a href="https://github.com/BitsOfDanya/BitsOfDanya/blob/main/HACKS.md#tutumcp"><img src="./assets/tutu.svg" width="405" alt="TuTuMCP · how our travel agent balances group preferences"></a>
  <a href="https://github.com/BitsOfDanya/BitsOfDanya/blob/main/HACKS.md#voice-search"><img src="./assets/voices.svg" width="405" alt="Voice search · how we ranked recordings across 11,053 voices"></a>
</p>

[Explore eight hackathon problems and solutions →](https://github.com/BitsOfDanya/BitsOfDanya/blob/main/HACKS.md)

<details>
<summary><b>Competition results &amp; mentoring</b></summary>

- **3rd, Leaders of Digital Transformation, Moscow** · I worked on ML and backend for Vena. We forecast incidents 6–72 hours ahead across 78 sites. Median time from a sensor event to a fresh forecast was **24 seconds**.
- **2nd, CosmoHack** · For Littora I worked on ML and the full stack. We detected floating debris on Sentinel-2 imagery in **80 ms per tile on CPU** and forecast its drift for 72 hours.
- **Digital Breakthrough** · National winner and three regional wins. I also served as a technical expert on RUTUBE’s video description challenge in 2024.
- **AI Challenge 2026** · Mentored the student track across three ML cases.
- **True Tech Hack** · LocalScript used a local LLM to generate Lua, check it with luac and repair failing code.
- **YooKassa MCP** · I built Dozhim, a chat assistant that turns text, voice notes and photos into orders and payment requests.

Earlier highlights include the National Technology Olympiad, a Kurchatov Tournament win, 3rd at RLT.Hack and a grant for SmartBlood Test.

</details>

<details>
<summary><b>Research, education &amp; stack</b></summary>

I'm studying Information Systems and Technologies at **Peter the Great St. Petersburg Polytechnic University** (2024–28). Before that I spent two years learning Python backend development at Yandex Lyceum.

- **Wildfire patrols** · How should 77 districts share 40 flight hours? I implemented seven solvers in NumPy. On historical data, the optimised KROMA plan found **26.4%** of new fires versus **6.9%** with an even split.
- **HireMap** · First author on research into hiring decisions. Our parser got 401 of 412 fields right. I modelled time to hire with 4,000 Monte Carlo runs and checked generated text against the computed numbers.
- **Glucose regulation** · Modelled a nonlinear system of differential equations and studied its stability and sensitivity.

**ML** · PyTorch, Transformers, CatBoost, LightGBM, ONNX, YOLO, U-Net, ranking, RAG, MCP, LangGraph, vLLM, Ollama and LLM evaluation.<br>
**Services** · Go, Python, FastAPI, gRPC, WebSocket, PostgreSQL, PostGIS, Redis, Kafka, OAuth and OIDC.<br>
**Clients** · TypeScript, React, Next.js and Flutter.<br>
**Operations** · Docker, Kubernetes, MLflow, Airflow, GitHub Actions, GitLab CI, Prometheus and Grafana.

Languages I speak · English (B2), Russian (native) and German (A2).

</details>

### After hours

I built [WildWorld](https://github.com/BitsOfDanya/WildWorld) in Python with Pygame. These days I’m working on **Wave**, a Flutter player for my local music library.

<picture>
  <source media="(max-width: 767px)" srcset="./assets/record-small.svg">
  <img src="./assets/on-repeat.svg" width="100%" alt="On repeat · flow in a hurricane (GTA VI) by VIZIOFF · animated vinyl">
</picture>

### GitHub contributions · updated daily

<a href="https://github.com/BitsOfDanya/BitsOfDanya/actions/workflows/snake.yml"><img src="https://raw.githubusercontent.com/BitsOfDanya/BitsOfDanya/gh-pages/activity.svg" width="100%" alt="Daily GitHub activity · contributions over the past year, active days and contributions over the past 30 days · animated snake"></a>
