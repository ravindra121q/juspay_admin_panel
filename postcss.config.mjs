export default {
  plugins: {
    "@tailwindcss/postcss": {},
    autoprefixer: {},
    "postcss-preset-env": {
      stage: 3,
      features: {
        "color-functional-notation": { preserve: false }, 
      },
    },
  },
};
