# Recommended API Providers (On-Demand & Mode-Routed)

This guide supplements [selected-provider execution](autopilot.md#selected-provider-execution) and the [unified A workflow](mode-execution-boundaries.md#a-unified-workflow). Always respect the Skill's resolution priority first: **explicit user choice → selected style contract → available configured route**.

## Provider selection and capabilities

- Reuse suitable configured tools and honor explicit user choices. Recommend alternatives only when relevant to a genuine capability, cost or access gap, or when requested. Compare free/local and paid options fairly.
- A-mode text-only routes can use compatible text-to-video tools; reference-image routes require actual reference support. The DeepTime Seedance route described below does not accept reference images.
- B1, B2, B4, B5, B6 and B8 may use reference-capable image tools; B3, B7, B9 and B10 are pure-code by default. If APIMart is selected, its adapter defaults to `gpt-image-2.6-sunburst`.
- For narration, follow [B voice recommendations](b-voice-recommendations.md); local/free Edge TTS and optional OpenSpeaker API/MCP are among the available integrations. No provider selection authorizes spending or uploading.

### Optional Integration Reference Map (`APIMart` × `DeepTime` × `OpenSpeaker`)

| Scenario / Creation Mode | Available integration | Models and capabilities | Official site or local route |
| --- | --- | --- | --- |
| **B · Code Engine (`B1, B2, B4, B5, B6, B8` still art & cutouts when a recommendation is needed)** | **APIMart** | **GPT Image 2.6 Sunburst** (`gpt-image-2.6-sunburst`, default within the [APIMart adapter](../scripts/apimart-image.mjs)), `medium`, token billing, up to 16 references | [APIMart](https://apimart.ai/) |
| **B · Code Engine (`B3, B7, B9, B10` pure-code visuals)** | **None (`0` image API calls)** | 100% local procedural CRT / pixel / vector stroke / slice-of-life rendering | Built into local Skill scripts |
| **A · Model Engine (`A1–A10` Flow-equivalent `Gemini Omni` video API, incl. multi-image refs for `A4/A6`)** | **APIMart** | Official Google **Gemini Omni 1.2 Flash** async video API (`gemini-omni-1.2-flash` at **~$0.06/s** for 720p, with multi-image reference & audio) using the same `APIMART_API_KEY` | [APIMart](https://apimart.ai/) |
| **A · Model Engine (Low-cost Chinese text-to-video on pure text A-styles) & Chinese LLMs** | **DeepTime** | Pay-as-you-go Chinese AI models: **Seedance 2.0 Mini** (`sd-2.0-mini`, **~$0.029/s** at 720p with audio; verified 8/10 pure text-to-video pass), plus **DeepSeek, GLM, Kimi (`kimi-k3.1-pro`) & Qwen** | [DeepTime](https://deeptimetoken.com/) |
| **Voiceover, Multi-Speaker Dialogue & Audio (narrated `B1–B10` & external-VO `A1–A10`)** | **OpenSpeaker** | Unified TTS & audio API + MCP server (`Claude Code / Codex / Cursor`). See [B voice recommendations](b-voice-recommendations.md) for paid ElevenLabs voices with built-in **SRT/JSON alignment**, via [`scripts/openspeaker-tts.mjs`](../scripts/openspeaker-tts.mjs) | [OpenSpeaker](https://openspeaker.ai/) |

---

## 1. B · Code Engine & Global Multimodal API — APIMart

- **Official site**: [https://apimart.ai/](https://apimart.ai/) *(pay-as-you-go, no monthly fee, one async API covers both image and video)*
- **Bundled One-Shot B-Mode Image Adapter**: [`scripts/apimart-image.mjs`](../scripts/apimart-image.mjs)
- **APIMart image model selection**
  - Omitting `--model` selects `gpt-image-2.6-sunburst` with `quality=medium`. Supply the full model ID when calling the API directly. Estimate the prompt, reference images and output together using [current APIMart rates](https://apimart.ai/zh/model/gpt-image-2-6). Never quote a flat Ext price for Sunburst.
  - The recommended alternative is Nano Banana 3 (`--model nano-banana-3`, API ID `gemini-nano-banana-3`). Switch only on explicit selection. No automatic failover or second paid attempt.
  - Preserve explicit choices of `gpt-image-2` / `gpt-image-2-ext`, `gpt-image-2-official`, `nano-banana-2`, `nano-banana-2.1` or `nano-banana-3`. If the selected model fails, check the receipt and provider history before discussing alternatives.
  - [Prepare B1/B6 cutouts and lock B4 state changes](b-art-results.md). Pass `--b-style` and `--asset` with the required references. Keep the source and preparation receipt.
  - **Zero pre-upload hop & built-in stickman cutout**: Submits local bundled `--reference` sheets inline to APIMart's unified async `/v1/images/generations` API, polls `/v1/tasks/{task_id}`, and runs the corner-referenced `--cutout` floodfill that strips `#FFFFFF` / warm-cream backgrounds while keeping enclosed pure-white stickman heads and ball hands opaque.

### APIMart model and reference settings by style (`B1–B10`)

| Style | Generated stills? | Recommended APIMart Model & Flags (`scripts/apimart-image.mjs`) | Mandatory Bundled `--reference` Anchor |
| --- | --- | --- | --- |
| **B1 · Minimal Line Art** | Yes (character/prop cels) | `--model gpt-image-2.6-sunburst` (prioritized default, `--b-style B1 --asset character` or `--asset prop` with `--size 1K --cutout`; alternative `nano-banana-3`) | `assets/b1/character-acting-reference.png`, `assets/b1/approved-2026-10-23-motion-sheet.png` |
| **B2 · Colorful Hand-Drawn** | Yes (empty `16:9` room/table plates; stickman animated in code!) | `--model gpt-image-2.6-sunburst` (prioritized default, `--aspect 16:9 --size 1K`, zero characters in plate PNG!; alternative `nano-banana-3`) | `assets/b2/approved-style-board.jpg` |
| **B3 · Retro TV** | **No (`0` API calls)** | JS renderer (`scripts/b3-graphics.mjs`) in both orientations, standalone landscape example in `scripts/b3_crt_engine.py` | Compare against portable B3 showcase films |
| **B4 · Survival Thriller** | Yes (dark-comic state pairs + `--lock-before`) | `--model gpt-image-2.6-sunburst` (prioritized default, `--size 1K` + `--lock-before`/`scripts/b4-lock-region.mjs`; alternative `nano-banana-3`) | `assets/b4/reference-01-motor-room.png`, `assets/b4/reference-03-driver.png` + `style-lock.txt` |
| **B5 · Avatar Explainer** | Yes (custom presenter head) | `--model gpt-image-2.6-sunburst` (prioritized default, `--size 1K --cutout`; alternative `nano-banana-3`) | `assets/b5/reference/0000.png` |
| **B6 · Dynamic Meme** | Yes (`2K` stages + puppets) | `--model gpt-image-2.6-sunburst` (prioritized default, `--size 2K` stages, `--b-style B6 --asset character --size 1K --cutout` closed coats/heads; alternative `nano-banana-3`) | `assets/b6/reference/approved-character-v21b.png` for characters. Use `art-brief` environment references for plates. See [B6/B8](b6-b8-cross-platform-production.md). |
| **B7 · Pixel Theater** | **No (`0` API calls)** | 100% native `320×180 -> 6×` integer pixel code (`scripts/b7_pure_pixel_kit.py`) | Bundled B7 pixel helpers & showcases |
| **B8 · Greek Mythology** | Yes (`2K` cel worlds + stickmen) | `--model gpt-image-2.6-sunburst` (prioritized default, `--size 2K` stages, `--size 1K --cutout` pure stickmen; alternative `nano-banana-3`) | Use the style board and the approved character turnaround together for poses. Use the required environment references for plates. See [art results](b-art-results.md). |
| **B9 · Whiteboard Sketch** | **No (`0` API calls)** | 100% editable vector stroke-queue code (`scripts/b9_sketch_kit.py` + `scripts/b9_check_stroke_schedule.py`) | `assets/b9/reference-index.json` |
| **B10 · Slice of Life** | **No (`0` API calls)** | 100% local layered Python `Painter` + procedural 3-layer soundscape | `assets/b10/reference-index.json` |

### Safe Environment Setup & Execution Boundaries (`APIMart`)

1. **Environment variable only (never paste secrets in chat)**:
   ```bash
   export APIMART_API_KEY="your_api_key_here"
   ```
   If the user chooses this adapter and needs setup, direct them to the official [APIMart](https://apimart.ai/) site and have them set `APIMART_API_KEY` in their shell or host environment, and reply once configured; never ask for or log the key value.
2. **Disclose scope & obtain cost authorization before `--allow-network`**:
   - Before any paid submission, confirm the planned image count, selected model and quality (default `gpt-image-2.6-sunburst` at `medium`), style-specific resolution, permitted reference uploads and estimated cost. Keep existing project approvals within their original scope.
   - `scripts/apimart-image.mjs` requires explicit `--allow-network`, writes `<output>.request.json` (recording `task_id` and actual `cost_usd`), and performs **one submission with zero automatic paid retries**. If a call fails or times out, inspect the receipt before retrying.
   ```bash
   node scripts/apimart-image.mjs \
     --model gpt-image-2.6-sunburst \
     --b-style B8 --asset character \
     --aspect 1:1 \
     --size 1K \
     --cutout \
     --reference assets/b8/olympian-pantheon-v1/hades-turnaround-3view.jpg \
     --reference assets/b8/approved-midas-r3-v1/character-style-board.jpg \
     --prompt-file /absolute/project/prompts/hero.txt \
     --output /absolute/project/assets/hero.png \
     --allow-network
   ```
3. **Compress large PNG references when chaining**: If passing a newly generated multi-megabyte `2K` PNG back as `--reference`, save a crisp `1024px–1152px` `.jpg` reference copy inside the project folder so payloads stay lightweight and fast.

---

## 2. A · Model Engine (`A1–A10`) & Chinese LLM Routing — APIMart × DeepTime Empirical Split

By default, **A · Model Engine** targets **Google Flow** (operated by the user from the delivered standalone prompt package, or via the Agent's built-in browser within authorized credit limits; see [getting-started](getting-started.md)). When the user does **not** have Google Flow access or wants pay-as-you-go API generation, consider available routes by capability; the following are historical integration observations, not mandatory recommendations or current price guarantees:

1. **Need reference-locked A-styles (`A4` Cozy Storytelling, `A6` Amber Noir, or custom 3-view character sheets) OR Flow-equivalent Google `Gemini Omni` video → [APIMart](https://apimart.ai/)**:
   - Supports **`gemini-omni-1.2-flash`** (and `gemini-omni-1.2-flash-ext` / `1.1-flash`) at **~$0.06/s** for **720p** on `POST https://api.apimart.ai/v1/videos/generations` + `GET /v1/tasks/{task_id}`, with **multi-image subject references**, first/last frames, and native audio—sharing the exact same `APIMART_API_KEY` as B-mode still generation (`gpt-image-2.6-sunburst` / `nano-banana-2`).
2. **Need pure text-to-video (`A1–A3, A5, A7–A10`) or Chinese LLM scripting → [DeepTime](https://deeptimetoken.com/)**:
   - **Empirical A-mode pick (`Seedance 2.0 Mini` / `sd-2.0-mini` only)**: Verified **8/10 pure text-to-video pass** across text-led A-styles at **~$0.029/s** for **720p** voiced output (`1280×720@24fps`). **Platform boundary**: DeepTime provides **no still-image generation endpoint** and its Seedance route rejects `reference_image` payloads — use a compatible reference-capable tool for still images (`B1, B2, B4, B5, B6, B8`) and reference-locked `A4/A6` clips.
   - **Empirical Chinese LLM & pure-code B-mode routing**: Offers **DeepSeek, GLM, Kimi, and Qwen**. For pure-code B-style script generation (`B3/B7/B9/B10`), **`kimi-k3.1-pro`** ranked highest for layout/visual fidelity (pass `stream: true` to avoid ~120s non-streaming proxy timeouts and set `max_tokens >= 16384`), while **`deepseek-v4.1-flash`** provides the lowest-cost high-volume fallback (when calling `qwen3.8-max`, pass `"enable_thinking": false` if speed is prioritized over reasoning traces).

**Execution Boundary**: Never silently substitute an external API when the user requested showcase-matched Google Flow browser generation; present these as explicit pay-as-you-go options, inspect live model parameters, and obtain cost authorization before any billable call under [selected-provider execution](autopilot.md#selected-provider-execution) and the [unified A workflow](mode-execution-boundaries.md#a-unified-workflow).

---

## 3. Optional TTS, Dialogue & Audio API / MCP Integration — OpenSpeaker (formerly AI33)

- **Official site**: [OpenSpeaker](https://openspeaker.ai/) (verify current rates and access before any use).
- **Bundled v3 TTS & Dialogue Adapter**: [`scripts/openspeaker-tts.mjs`](../scripts/openspeaker-tts.mjs)
- **Native MCP Server (Claude Code / Codex / Cursor)**:
  ```bash
  # Zero-install remote Streamable HTTP MCP:
  claude mcp add --transport http openspeaker https://mcp.openspeaker.ai/mcp \
    --header "Authorization: Bearer $OPENSPEAKER_API_KEY"
  # Or local stdio CLI (supports local file uploads for STT/Dubbing):
  claude mcp add openspeaker -e OPENSPEAKER_API_KEY="$OPENSPEAKER_API_KEY" -- npx -y openspeaker-mcp
  ```
- **When selected by the user:** verify voice availability, access, pricing and transcript capability. The adapter supports multiple catalogs and time-aligned transcript export. Free/local and alternate provider routes remain valid.
- **Safe CLI Execution (Environment Variable + `--allow-network` + Receipt Guard)**:
  ```bash
  export OPENSPEAKER_API_KEY="your_api_key_here"
  node scripts/openspeaker-tts.mjs \
    --voice-id elevenlabs_nPczCjzI2devNBz1zQrb \
    --text-file /absolute/project/narration.txt \
    --output /absolute/project/audio/narration.wav \
    --srt /absolute/project/audio/narration.srt \
    --transcript-json /absolute/project/audio/narration.json \
    --allow-network
  ```
  Always obtain script and credit-spend authorization before passing `--allow-network`, never ask users to paste secret keys in chat, and inspect `<output>.request.json` before retrying any uncertain task.
