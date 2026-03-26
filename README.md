# Mi Post poster
## _Una aplaicación creada para publicar posts_


## Tecnologias utilizadas

Para desarrollar este proyecto en el backend hemos utilizado:

- [node.js] - evented I/O for the backend
- [Express] - fast node.js network app framework [@tjholowaychuk]
- [Reactjs] - React helps you create interactive user interfaces easily. Design simple views for each state in your application

Podra encontrar nuestro proyecto en los siguientes [back public repository][back], [front public repository][front] en GitHub.

## Installation Back

Dillinger requires [Node.js](https://nodejs.org/) v14+ to run.

Se debe instalar las dependencies and devDependencies y asi mismo se debe instalar [pm2] para inicializar el back.

```sh
npm i -g pm2
cd vecipost
npm i
npm start
```
## Front
Dillinger requires [Reactjs](https://nodejs.org/) v17+ to run.

Se debe instalar las dependencies and devDependencies y asi mismo se debe instalar [pm2] para inicializar el back.

```sh
cd vecipost-front
npm i
npm start
```

## Plugins

Esta aplicacion actualemente requiere lo siguientes plugins.

| Plugin | README |
| ------ | ------ |
| sequelize | [https://sequelize.org/] |
| pg | [https://github.com/briandevelop85/vecipost](https://github.com/juandevelop85/vecipost) |
| pg-hstore | [https://github.com/scarney81/pg-hstore] |
| jest | [https://jestjs.io/] |
| webpack | [https://github.com/webpack/webpack] |
| babel | [https://babel.dev/docs/en/next/babel-core] |


## License

MIT

**Free Software, Hell Yeah!**

---

## TypeScript Migration Guide

### Overview
This project now supports TypeScript alongside JavaScript for the React frontend. This guide will help developers migrate existing JavaScript files to TypeScript incrementally and maintain code quality.

### Migration Steps
1. **Rename Files:** Change file extensions from `.js` or `.jsx` to `.ts` or `.tsx` respectively.
2. **Add Types:** Start adding type annotations to functions, component props, and state.
3. **Use Typings:** Leverage installed `@types` packages for React, Redux, and other libraries.
4. **Fix Errors:** Address TypeScript compiler errors and ESLint warnings.
5. **Update Imports:** Adjust imports if needed to support TypeScript modules.
6. **Test Thoroughly:** Run Jest tests to ensure type-safe code works as expected.

### Tips
- Use `any` type sparingly to gradually improve typing.
- Use interfaces or type aliases for component props and state.
- Utilize React's `FC` type for functional components.
- Refer to `tsconfig.json` for compiler options.

### Additional Resources
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

---

