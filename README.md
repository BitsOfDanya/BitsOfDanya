<picture>
  <source media="(max-width: 767px)" srcset="./assets/portrait-small.svg">
  <img src="./assets/whoami.svg" width="100%" alt="Daniil Chepko · ML engineer in Saint Petersburg · Python and Go · Cadio. · PolyK · berestor · ex-RUTUBE · Captain of 5bit">
</picture>

<p align="center">
  <a href="https://t.me/bits_of_danya"><img width="145" src="./assets/link-telegram.svg" alt="Telegram"></a>&nbsp;<a href="https://www.linkedin.com/in/daniil-chepko/"><img width="145" src="./assets/link-linkedin.svg" alt="LinkedIn"></a>
  <a href="https://gitlab.com/bitsofdanya"><img width="145" src="./assets/link-gitlab.svg" alt="GitLab"></a>&nbsp;<a href="mailto:bitsofdanya@gmail.com"><img width="145" src="./assets/link-email.svg" alt="Email"></a>
</p>

I spent two years at **RUTUBE** working on video tagging and recommendations. Combining text and video cut manual labelling in half.

I co-founded **[Cadio.](https://github.com/Cadio-Team)**, lead **PolyK** and build contract review tools at **berestor**. My current client project is a market risk dashboard for a private investor.

**Open to ML and full-stack projects or part-time work.**

### Hackathons with 5bit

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

[Explore eight hackathon problems and solutions →](https://github.com/BitsOfDanya/BitsOfDanya/blob/main/HACKS.md#more-experiments)


<details>
<summary><b>Product work</b> · ML, web &amp; mobile</summary>

- **RUTUBE** · ML engineer, 2023–25. My first-level video classifier reached **0.885 accuracy** against a 0.72 baseline. For a separate IAB taxonomy with 30 categories, fine-tuning RuBERT improved accuracy from 0.55 to 0.68. I also worked on YOLO and MMAction2 tagging and features for recommendations.
- **berestor** · I own the ML service, gRPC contracts and frontend. The service extracts facts, checks 16 risk rules and retrieves clauses with BM25 for the LLM. On our first run it parsed **14 of 15** public procurement contracts and extracted 182 facts. The remaining scan needed OCR.
- **[Cadio.](https://github.com/Cadio-Team)** · Co-founder and tech lead. I built the Go/PostGIS backend, Next.js web app and Flutter client. In closed beta with **100 users and 5 partner clubs**.
- **PolyK** · I lead the project and coordinate a team of about ten. I wrote the Go backend and most of the React frontend. After optimisation our k6 test went from 739 to **1,290 requests/s**, with p95 latency down from 222 to **23 ms**. We piloted the app with 80 students.

</details>

<details>
<summary><b>Client projects</b> · markets, video &amp; apps</summary>

- **Farm cameras** · Cattle counting, feed deliveries and Telegram alerts using YOLO11, tracking and RTSP. I surveyed 17 cameras and designed the system for about 47.
- **Marketplace research** · Built a Wildberries review pipeline that turns complaints into product recommendations. The pilot covered four listings with 19,231 reviews, including a 520-review sample for LLM analysis.
- **Market risk** · I’m building a dashboard for a private investor to track news by ticker, monitor risk and compare forecasts with outcomes.
- **Kareta** · Delivered a Flutter app with Firebase and a Flask backend for a gaming platform. Earlier work included Telegram bots, websites and a sneaker resale app.

Client code stays private. [Ask me for a walkthrough](https://t.me/bits_of_danya).

</details>

<details>
<summary><b>Hackathons &amp; mentoring</b> · 15+ prizes</summary>

I captain **5bit** and have taken part in 25+ hackathons and olympiads.

- **3rd, Leaders of Digital Transformation, Moscow** · I worked on ML and backend for Vena. We forecast incidents 6–72 hours ahead across 78 sites. Median time from a sensor event to a fresh forecast was **24 seconds**.
- **2nd, CosmoHack** · For Littora I worked on ML and the full stack. We detected floating debris on Sentinel-2 imagery in **80 ms per tile on CPU** and forecast its drift for 72 hours.
- **Digital Breakthrough** · National winner and three regional wins. I also served as a technical expert on RUTUBE’s video description challenge in 2024.
- **AI Challenge 2026** · Mentored the student track across three ML cases.
- **True Tech Hack** · LocalScript used a local LLM to generate Lua, check it with luac and repair failing code.

I also built **Dozhim**, a chat assistant that turns text, voice notes and photos into orders and payment requests via YooKassa MCP.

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

Russian · English B2 · German A2. Away from the keyboard, I play football and train at the gym.

</details>

### After hours

I make games and music apps. **Wave by Narrowbird** is my Flutter player for local files. It remembers your queue, even after a restart. [WildWorld](https://github.com/BitsOfDanya/WildWorld) is an earlier game I wrote in Python with Pygame.

<picture>
  <source media="(max-width: 767px)" srcset="./assets/record-small.svg">
  <img src="./assets/on-repeat.svg" width="100%" alt="On repeat · flow in a hurricane (GTA VI) by VIZIOFF · animated vinyl">
</picture>

### GitHub contributions · updated daily

<a href="https://github.com/BitsOfDanya/BitsOfDanya/actions/workflows/snake.yml"><img src="https://raw.githubusercontent.com/BitsOfDanya/BitsOfDanya/gh-pages/activity.svg" width="100%" alt="Daily GitHub activity · contributions over the past year, active days and contributions over the past 30 days · animated snake"></a>
