import {NFQEslintConfig} from '@nfq/eslint-config';
import {defineConfig} from 'eslint/config';

export default defineConfig([
    {
        ignores: [
            'dist/**',
            'types/**',
            'coverage/**',
            '.nyc_output/**',
            '.history/**'
        ]
    },
    {extends: [NFQEslintConfig]}
]);