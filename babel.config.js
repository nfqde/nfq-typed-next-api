module.exports = {
    comments: false,
    env: {test: {plugins: ['istanbul']}},
    overrides: [
        {
            parserOpts: {plugins: ['typescript']},
            test: /\.ts$/u
        },
        {
            presets: [['@babel/preset-react']],
            test: /\.[jt]sx$/u
        }
    ],
    plugins: [
        ['@babel/plugin-proposal-decorators', {version: '2023-11'}],
        '@babel/plugin-transform-typescript',
        ['styled-components', {
            fileName: true,
            preprocess: false,
            pure: true,
            ssr: true
        }]
    ],
    presets: [
        ['@babel/preset-env', {modules: false}],
        ['@babel/preset-typescript']
    ]
};