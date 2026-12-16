# Malibu for SillyTavern

Adds **Malibu** to SillyTavern's Chat Completion sources.

Malibu is an OpenAI-compatible router for uncensored, frontier, and hardware-isolated TEE models, including 1M free tokens per day on GLM 5.3 Flash Uncensored.

## Requirements

- SillyTavern 1.20.0 or newer (use the `staging` branch until 1.20.0 is released).
- A Malibu account and API key from <https://malibu.tech/console/keys/>.

## Install

1. In SillyTavern, open **Extensions > Install extension**.
2. Paste `https://github.com/malibu-integrations/sillytavern-malibu` and confirm.

## Connect

1. Open **API Connections** and set **API** to **Chat Completion**.
2. Under **Chat Completion Source**, pick **Malibu** in the **Custom Providers** group.
3. Enter your Malibu API key, or pick one you saved before.
4. Click **Connect**, then choose a model.

If you are on SillyTavern 1.19 or earlier without Custom Provider API v1, use the built-in **Custom (OpenAI-compatible)** source with base URL `https://api.malibu.tech/v1` as described in <https://malibu.tech/docs/guides/sillytavern/>.

## Feature support

- Model discovery through `/v1/models`: yes (plus suggested models before first connection).
- Streaming: yes.
- Tool calling: yes, depending on the selected model.
- Reasoning: yes, via `reasoning_effort` on reasoning models.
- Structured output: yes, depending on the selected model.

## Privacy and data handling

- This extension runs locally in your browser and never reads or stores API keys. SillyTavern handles key storage and attaches your key when sending requests.
- Prompts and requests go directly from your SillyTavern backend to `https://api.malibu.tech/v1`.
- Models ending in `-tee` run inside hardware-isolated Intel TDX enclaves. Standard community pool models (including the free GLM 5.3 Flash Uncensored tier) run on host nodes without enclave isolation.

## Support

- Maintained by Malibu.
- Documentation: <https://malibu.tech/docs/guides/sillytavern/>
- Extension and API issues: <https://github.com/malibu-integrations/sillytavern-malibu/issues>
- SillyTavern core bugs belong in the [SillyTavern issue tracker](https://github.com/SillyTavern/SillyTavern/issues).

Last verified with SillyTavern `staging` (Custom Provider API v1) on 2026-12-17.

## License

AGPL-3.0. Based on [SillyTavern/Extension-ProviderExample](https://github.com/SillyTavern/Extension-ProviderExample).
