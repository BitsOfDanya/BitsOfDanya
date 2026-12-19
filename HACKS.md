[← Daniil Chepko](https://github.com/BitsOfDanya) · [Telegram](https://t.me/bits_of_danya) · [LinkedIn](https://www.linkedin.com/in/daniil-chepko/) · [X](https://x.com/bitsofdanya)

# Hackathon notebook

Some of my favourite engineering problems from competitions. Pick a question to see how the project worked.

## TuTuMCP

<img src="./assets/tutu.svg" width="405" alt="TuTuMCP · travel planning with five Python services">

**Three people want to take a trip. One has a tight budget, another needs to arrive by noon. What can we change?**

<details>
<summary>How the travel agent handles conflicting requests</summary>

The agent collects constraints in conversation and searches real transport and hotel options through Tutu MCP. Hard limits rule options out. The remaining choices get ranked for the group. If nothing fits, the assistant explains the trade-off and lets the travellers decide which constraint to change.

For example, moving departure to the previous evening could preserve the arrival time. If that adds a hotel night, the cost belongs in the comparison.

The React client talks to one FastAPI backend. Behind that boundary we split the work across five Python services, with LangGraph managing the conversation. The prototype also tracks prices and replans a selected route.

</details>

## Voice search

<img src="./assets/voices.svg" width="405" alt="Kryptonite datathon · speaker search">

**Can you find the same speaker when the next recording comes from a noisy room?**

<details>
<summary>How we searched across 11,053 voices</summary>

For the Kryptonite datathon, our team turned audio clips into speaker embeddings. For each query we ranked other recordings by cosine similarity and returned the ten closest matches.

The interesting failure cases involved distance, room echo and channel distortion. Precision@K measures how many of the first K recordings actually belong to the speaker. A single correct first result can hide a poor shortlist.

</details>

## More experiments

<details>
<summary><b>Avito</b> · How much of a click comes from being shown first?</summary>

People tend to click what appears at the top of a feed. I compared a position-aware LightGBM ranker with a listwise transformer that scored candidates together. The final solution combined models. Our team finished in the top 20 with NDCG 0.390.

</details>

<details>
<summary><b>IT_ONE Cup</b> · Why was a transaction flagged?</summary>

Our Django service applies filters and thresholds to incoming transactions. It stores the rules that fired so a reviewer can trace a flag to a particular condition. Prometheus and Grafana cover the operational side.

</details>

<details>
<summary><b>Digital Breakthrough</b> · How do you train a detector when labels are scarce?</summary>

For an industrial marking challenge we generated 1,000 labelled examples for YOLO. We varied the lettering and the surface underneath it, including matte, reflective and scratched metal. The generator supplied the locations of the markings along with each image.

</details>

<details>
<summary><b>Alfa Hack</b> · What could a small business do from a Telegram chat?</summary>

With ShiftX, I worked on an assistant that helps a business owner review documents, brainstorm marketing ideas and run basic analysis inside Telegram.

</details>

<details>
<summary><b>YooKassa MCP</b> · Can a voice note become a payment request?</summary>

Dozhim takes an order from text, a photo or a voice note and prepares a payment request. It tracks payment status and reminders. The business owner confirms refunds. We tested voice input on eight examples, a small prototype check.

</details>

<details>
<summary><b>VK RecSys</b> · Can a recommender work in reverse?</summary>

For the reverse recommendation challenge the starting point was a cosine-similarity baseline. The pipeline extracted embeddings, allocated candidates and measured item-level NDCG@100.

</details>

[Back to my projects](https://github.com/BitsOfDanya#hackathons-with-5bit)
