import vueI18nPlugin from '@intlify/eslint-plugin-vue-i18n'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'

/** @type {import('eslint').Linter.Config[]} */
export default [
    {
        name: 'app/files-to-lint',
        files: ['**/*.{ts,tsx,vue}'],
    },
    {
        name: 'app/files-to-ignore',
        ignores: ['**/dist/**', 'shared/components/ui/**/*.{ts,tsx,vue}'],
    },
    ...pluginVue.configs['flat/recommended'],
    ...defineConfigWithVueTs(vueTsConfigs.recommended),
    skipFormatting,
    {
        plugins: {
            'vue-i18n': vueI18nPlugin,
        },
        rules: {
            // --- Ogólne ---
            'no-console': ['warn', { allow: ['warn', 'error'] }],
            'no-debugger': 'error',

            // --- Vue ---
            'vue/multi-word-component-names': 'off',
            'vue/require-default-prop': 'off',
            'vue/no-template-shadow': 'off',
            'vue/no-v-html': 'error',

            // NOWY RULE
            'vue/html-self-closing': [
                'error',
                {
                    html: {
                        void: 'always',
                        normal: 'always',
                        component: 'always',
                    },
                    svg: 'always',
                    math: 'always',
                },
            ],

            // --- TypeScript ---
            '@typescript-eslint/no-var-requires': 'error',
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/explicit-function-return-type': 'warn',

            // --- vue-i18n ---
            'vue-i18n/no-missing-keys': 'warn',
            'vue-i18n/no-raw-text': 'warn',
        },
        settings: {
            'vue-i18n': {
                localeDir: './src/locales/*.json',
                messageSyntaxVersion: '^9.0.0',
            },
            'import/resolver': {
                typescript: {
                    project: ['./tsconfig.json'],
                },
            },
        },
    },
]
