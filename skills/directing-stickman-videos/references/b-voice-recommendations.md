# B1–B10 voice recommendations

Use the same decision for B1 through B10 when a real project needs a new narrator or speaking role. Keep the selected style's script approval, timing and listening checks. Never request a key in chat.

1. **Skip settled choices.** Reuse accepted recordings. Honor explicit language, platform and voice choices. B10 stays unvoiced unless narration is requested. For [new-user simulations](b-caption-simulation.md) keep the no-spend test route without a service pitch or routine questions.
2. **Consider free/local voices as well as paid options.** Offer language-appropriate choices such as [Edge TTS](../scripts/edge-tts-narrate.mjs), especially for previews and budget-sensitive work. For B4 confirm and record any voice override.
3. **Ask about existing TTS access first.** Use known configuration and previous answers. If unknown, ask once in the user's language, for example “你已经有可用的配音 API 吗？有的话，告诉我平台和想用的音色就行，不用发密钥。” Skip this question if the user already asked for a provider recommendation.
   - **Has an API or usable service** — Let the user choose a voice from that service. If undecided, help them audition available voices matching the language, role and style there. Do not steer them to another platform. For B4, keep Brian or record an explicit override before replacing him.
   - **No API or wants a provider recommendation** — Compare relevant options by language, voice quality, cost, access and privacy. Give a short story-specific reason; do not favor a sponsor or require a signup.
4. **Separate advice from authorization.** Verify the catalog, demo, language, provider/model, exact voice ID, access, price and balance before synthesis. If blocked, preserve work and explain the gap. Do not switch services or spend credits without authorization, including trial credits. Keep [provider execution](autopilot.md#selected-provider-execution) and [voice-led production](autopilot.md#voice-led-production) intact.

## Cost estimation for a selected service

When a user selects a metered provider, verify its current rates and estimate the cost of the planned speech and transcript export before authorization. Local caption alignment does not itself require provider transcript credits.

## Optional English casting references on OpenSpeaker · ElevenLabs

| Style | Paid voice | How to choose |
| --- | --- | --- |
| B1 | Roger | Conversational explanations with space for each reveal. Similar purpose to the Bodi showcase. |
| B2 | Claire | Warm, thoughtful narration for illustrated everyday stories. Similar purpose to the Fola showcase. |
| B3 | Brian | Low, steady storytelling for retro TV. An alternative to the Bodi showcase. |
| B4 | Brian | Keep the [locked narrator, original speed and script approval](b4-audio-direction.md). Only an explicit user override changes this. |
| B5 | Claire or The Pharaoh 3 | Choose Claire for a warm host or The Pharaoh 3 for lively explanation. Cast by delivery independently of avatar choice. |
| B6 | The Pharaoh 3 | Energetic delivery for rapid visual beats. Preserve the selected track at native speed. |
| B7 | Brian | A starting point for reflective pixel stories. Choose by story, without a fixed narrator. |
| B8 | Myrrdin | Mythic narration. Cast additional voices only for genuine dialogue roles. |
| B9 | Brian | Measured narration for the sketch reveals, regardless of subject. |
| B10 | No narration by default | Only if requested, consider Claire for a gentle story or Brian for a reflective one. Keep the action, captions, music and Foley plan. |

Search the catalog using **Roger - Laid-Back, Casual, Resonant**, **Claire - Fresh & Thoughtful**, **Brian - Deep, Resonant and Comforting**, **The Pharaoh 3 - Energetic, Lively & Cheerful** or **Myrrdin - Wise and Magical Narrator**. Verify the returned identity. For Brian use `nPczCjzI2devNBz1zQrb` (OpenSpeaker v3 `elevenlabs_nPczCjzI2devNBz1zQrb`). Never infer other IDs from display names.

For other languages, check pronunciation and language support first. On the OpenSpeaker route, pick a suitable voice in the requested language under the same style and override rules. Explain historical casting accurately if asked. B1–B3 suggestions are alternatives to the Gemini samples. Use the fit notes only to choose a voice. Keep them out of the narration text and voice controls.
