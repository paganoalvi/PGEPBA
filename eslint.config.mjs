import js from "@eslint/js";
import globals from "globals";

// En Google Apps Script todos los archivos .gs comparten un único scope global:
// las funciones definidas en un archivo se usan desde otros, desde triggers o
// desde google.script.run en el cliente. Por eso se desactivan no-undef y
// no-unused-vars, que darían falsos positivos en masa.
export default [
  {
    files: ["apps/*/src/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        ...globals.es2021,
      },
    },
    rules: {
      ...js.configs.recommended.rules,
      "no-undef": "off",
      "no-unused-vars": "off",
      // Deuda técnica conocida: se dejan como advertencia hasta refactorizar.
      "no-case-declarations": "warn",
      "no-prototype-builtins": "warn",
    },
  },
];
