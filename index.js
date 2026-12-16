/**
 * Malibu provider extension for SillyTavern.
 *
 * Registers Malibu in the Chat Completion Source list under "Custom Providers"
 * using SillyTavern's Custom Provider API v1.
 */

/* global SillyTavern */

/** @typedef {import('../../../custom-providers.js').CustomProviderDefaults} CustomProviderDefaults */
/** @typedef {import('../../../custom-providers.js').ModelSetup} ModelSetup */
/** @typedef {import('../../../custom-providers.js').AuthPolicy} AuthPolicy */
/** @typedef {import('../../../custom-providers.js').Registration} Registration */

const PROVIDER_ID = 'malibu';
const PROVIDER_LABEL = 'Malibu';

/** @type {CustomProviderDefaults} */
const CONNECTION = {
    custom_url: 'https://api.malibu.tech/v1',
    custom_model: '',
    custom_include_headers: '',
    custom_exclude_body: '',
    custom_include_body: '',
    custom_prompt_post_processing: '',
};

/** @type {ModelSetup} */
const MODELS = {
    mode: 'discover',
    suggestions: [
        { id: 'glm-5.3-flash-uncensored', label: 'GLM 5.3 Flash Uncensored (1M free tokens/day)' },
        { id: 'deepseek-v4.1-flash-uncensored', label: 'DeepSeek V4.1 Flash Uncensored' },
        { id: 'deepseek-v4.1-flash-1214-uncensored', label: 'DeepSeek V4.1 Flash 1214 Uncensored' },
        { id: 'deepseek-v4.1-flash-uncensored-tee', label: 'DeepSeek V4.1 Flash Uncensored (TEE)' },
        { id: 'kimi-k3.1-pro-uncensored', label: 'Kimi K3.1 Pro Uncensored' },
    ],
};

/** @type {AuthPolicy} */
const AUTH = { mode: 'bearer', required: true };

const LINKS = {
    documentationUrl: 'https://malibu.tech/docs/guides/sillytavern/',
    supportUrl: 'https://github.com/malibu-integrations/sillytavern-malibu/issues',
    note: 'Create an API key at malibu.tech/console/keys/ (includes 1M free tokens/day on GLM 5.3 Flash Uncensored).',
};

const LOG_PREFIX = `[Provider: ${PROVIDER_LABEL}]`;
/** @type {Registration|null} */
let registration = null;

/** Runs on "activate" and "enable". Both can fire, so registering twice must be harmless. */
export function onActivate() {
    if (registration) {
        return;
    }

    const { customProviders } = SillyTavern.getContext();
    if (!customProviders || customProviders.apiVersion !== 1) {
        console.warn(`${LOG_PREFIX} This SillyTavern version does not support Custom providers (API version 1). Nothing was added.`);
        return;
    }

    try {
        registration = customProviders.register(PROVIDER_ID, {
            label: PROVIDER_LABEL,
            defaults: CONNECTION,
            models: MODELS,
            auth: AUTH,
            ...LINKS,
        });
    } catch (error) {
        console.error(`${LOG_PREFIX} Could not register the provider:`, error);
        return;
    }
}

/** Runs on "disable", "delete" and "clean". Connections the user saved keep working without the extension. */
export function onDisable() {
    if (!registration) {
        return;
    }

    registration.unregister();
    registration = null;
}
