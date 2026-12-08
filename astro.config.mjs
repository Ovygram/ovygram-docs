// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

export default defineConfig({
	site: 'https://ovygram.github.io',
	base: '/ovygram-docs',
	trailingSlash: 'ignore',
	integrations: [
		starlight({
			title: {
				en: 'Ovygram Plugin SDK',
				ru: 'Ovygram Plugin SDK',
			},
			description:
				'Official documentation for Ovygram Desktop Plugin SDK 6 — Python 3.13 plugins for Telegram Desktop.',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'English',
					lang: 'en',
				},
				ru: {
					label: 'Русский',
					lang: 'ru',
				},
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/Ovygram/Ovygram',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/Ovygram/ovygram-docs/edit/docs-init/',
			},
			customCss: ['./src/styles/custom.css'],
			plugins: [
				starlightLlmsTxt({
					projectName: 'Ovygram Desktop Plugin SDK',
					description:
						'Ovygram Desktop Plugin SDK 6 lets developers build Python 3.13 plugins (.ovyplugin / .ovyzip) for Ovygram (a Telegram Desktop client) with native Telegram Qt UI, contextual menus, autosaving settings, optional offline WebView, Telegram TL API access, message/RPC hooks, commands, actions, media helpers, and EN/RU localization.',
					details: [
						'Key rules when writing Ovygram Desktop plugins:',
						'- Always declare literal module-level metadata: __id__, __name__, __description__, __author__, __version__, __release__, __platform__ = "desktop", __desktop_sdk__ = 6, and __requirements__ = [].',
						'- Always localize user-facing strings in both English and Russian using __name_i18n__, __description_i18n__, and self.tr(...) / desktop.i18n (with English fallback).',
						'- Never block the UI thread: keep hooks (before_send, before_rpc, after_rpc, before_updates) fast and synchronous; run network, disk, and long tasks in async def or desktop_utils.run_in_background.',
						'- Never use Android/Java/Xposed APIs; use desktop.client, desktop.tl, desktop.ui, desktop.media, desktop.commands, desktop.actions, desktop.lists, desktop.search, desktop.notifications, desktop.components, and desktop.i18n.',
						'- Use native borderless Telegram UI components via desktop.ui (primary, tonal, tonal_accent, text, text_muted, text_danger, danger, action_row, link, choice, chip, code, settings_row; ui.Toggle; ui.Dot) and at most one primary action per dialog (Dialog(..., footer_action=...)).',
					].join('\n'),
					promote: [
						'index*',
						'getting-started/**',
						'sdk/**',
						'ui/**',
						'modules/**',
						'ai-agents*',
					],
					demote: ['ru/**'],
					exclude: ['ru/**'],
					customSets: [
						{
							label: 'Core SDK & Packaging',
							description: 'Quickstart, metadata, packaging, BasePlugin lifecycle, settings, client/TL RPC, hooks, events, and i18n.',
							paths: ['getting-started/**', 'sdk/**'],
						},
						{
							label: 'UI & Telegram Integration',
							description: 'Native desktop.ui widgets, surfaces, menus, panel buttons, placements, decorations, editor APIs, and desktop.native.',
							paths: ['ui/**'],
						},
						{
							label: 'SDK 4 Modules',
							description: 'Commands, named actions, media & playback, lists, search filters, desktop notifications, and proxy components.',
							paths: ['modules/**'],
						},
					],
					optionalLinks: [
						{
							label: '32 Working Example Plugins',
							url: 'https://github.com/Ovygram/Ovygram/tree/a6fa767e03a41b89b9ea78cbdd07a1c8d22a3627/tools/ovygram/examples',
							description: 'SDK examples with EN/RU localization, including the SDK 6 settings demo.',
						},
						{
							label: 'Multi-File Plugin Template (.ovyzip)',
							url: 'https://github.com/Ovygram/Ovygram/tree/main/tools/ovygram/template',
							description: 'Starter template with plugin.json, pack.py, and Pyright config.',
						},
						{
							label: 'SDK Type Stubs (.pyi)',
							url: 'https://github.com/Ovygram/Ovygram/tree/a6fa767e03a41b89b9ea78cbdd07a1c8d22a3627/Telegram/PluginSDK',
							description: 'Authoritative Python type stubs for desktop.* and BasePlugin.',
						},
					],
				}),
			],
			sidebar: [
				{
					label: 'Getting Started',
					translations: { ru: 'Начало работы' },
					items: [
						{
							label: 'Quickstart',
							translations: { ru: 'Быстрый старт' },
							slug: 'getting-started/quickstart',
						},
						{
							label: 'Install and Update Ovygram',
							translations: { ru: 'Установка и обновление Ovygram' },
							slug: 'getting-started/install-ovygram',
						},
						{
							label: 'Install and Manage Plugins',
							translations: { ru: 'Установка и управление плагинами' },
							slug: 'getting-started/manage-plugins',
						},
						{
							label: 'Packaging & Dependencies',
							translations: { ru: 'Упаковка и зависимости' },
							slug: 'getting-started/packaging',
						},
						{
							label: 'Publishing Plugins',
							translations: { ru: 'Публикация плагинов' },
							slug: 'getting-started/publishing',
						},
					],
				},
				{
					label: 'Core SDK',
					translations: { ru: 'Основы SDK' },
					items: [
						{
							label: 'What’s new in SDK 7',
							translations: { ru: 'Что нового в SDK 7' },
							slug: 'sdk/sdk-7',
						},
						{
							label: 'Lifecycle, Settings & Async',
							translations: { ru: 'Жизненный цикл, настройки и потоки' },
							slug: 'sdk/lifecycle-settings',
						},
						{
							label: 'Accounts, Client & TL API',
							translations: { ru: 'Аккаунты, клиент и TL API' },
							slug: 'sdk/client-tl',
						},
						{
							label: 'Events & Hooks',
							translations: { ru: 'События и хуки' },
							slug: 'sdk/events-hooks',
						},
						{
							label: 'Localization (i18n)',
							translations: { ru: 'Локализация (i18n)' },
							slug: 'sdk/i18n',
						},
					],
				},
				{
					label: 'UI & Telegram Integration',
					translations: { ru: 'Интерфейс и интеграция' },
					items: [
						{
							label: 'Surfaces & Widgets',
							translations: { ru: 'Поверхности и виджеты' },
							slug: 'ui/surfaces-widgets',
						},
						{
							label: 'Menus, Panels, Placements & Native Qt',
							translations: { ru: 'Меню, панели, встраивание и Qt' },
							slug: 'ui/telegram-integration',
						},
					],
				},
				{
					label: 'SDK 4 Modules',
					translations: { ru: 'Модули SDK 4' },
					items: [
						{
							label: 'Commands',
							translations: { ru: 'Команды с подсказками' },
							slug: 'modules/commands',
						},
						{
							label: 'Named Actions',
							translations: { ru: 'Именованные действия' },
							slug: 'modules/actions',
						},
						{
							label: 'Media, Files & Playback',
							translations: { ru: 'Медиа, файлы и плеер' },
							slug: 'modules/media',
						},
						{
							label: 'Lists, Search & Notifications',
							translations: { ru: 'Списки, поиск и уведомления' },
							slug: 'modules/lists-search-notifications',
						},
						{
							label: 'Native Components & Proxy Routes',
							translations: { ru: 'Компоненты и маршруты прокси' },
							slug: 'modules/components-proxy',
						},
					],
				},
				{
					label: 'Resources',
					translations: { ru: 'Ресурсы' },
					items: [
						{
							label: 'Example Plugins (32)',
							translations: { ru: 'Примеры плагинов (32)' },
							slug: 'examples',
						},
						{
							label: 'For AI Agents (llms.txt)',
							translations: { ru: 'Для ИИ-агентов (llms.txt)' },
							slug: 'ai-agents',
						},
					],
				},
			],
		}),
	],
});
