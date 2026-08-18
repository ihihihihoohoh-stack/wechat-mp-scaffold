# WeChat MP Scaffold

A lightweight CLI tool to quickly scaffold WeChat Mini Program projects with common modules built-in. Stop writing boilerplate code for every new mini program.

## Features

- ✅ One-command project generation
- ✅ Built-in basic page structure (index + logs)
- ✅ Pre-configured app.js / app.json / app.wxss
- ✅ Utility modules: request wrapper, auth helper, common utils
- ✅ Standard project.config.json and sitemap.json
- ✅ Zero dependencies, pure Node.js

## Quick Start

### Generate a new project

```bash
node index.js my-miniprogram basic
```

Or with npx (after publishing):

```bash
npx wechat-mp-scaffold my-miniprogram
```

### List available templates

```bash
node index.js --list
```

### Open in WeChat DevTools

1. Open WeChat Developer Tools
2. Click "Import Project"
3. Select the generated `my-miniprogram/` folder
4. Start coding!

## Project Structure

```
my-miniprogram/
├── app.js                 # App entry
├── app.json               # Global config
├── app.wxss               # Global styles
├── project.config.json    # DevTools config
├── sitemap.json           # Sitemap config
├── pages/
│   ├── index/             # Home page
│   │   ├── index.js
│   │   ├── index.json
│   │   ├── index.wxml
│   │   └── index.wxss
│   └── logs/              # Logs page
│       ├── logs.js
│       ├── logs.json
│       ├── logs.wxml
│       └── logs.wxss
└── utils/
    ├── util.js            # Common utilities
    ├── request.js         # HTTP request wrapper
    └── auth.js            # Login & auth helpers
```

## Built-in Utilities

### request.js
Promise-based HTTP request wrapper with base URL configuration and error handling.

```js
const { get, post } = require('../../utils/request.js')

// GET request
const data = await get('/api/list', { page: 1 })

// POST request
const result = await post('/api/submit', { name: 'test' })
```

### auth.js
Login and user profile helpers.

```js
const { login, getUserProfile } = require('../../utils/auth.js')

const code = await login()
const userInfo = await getUserProfile()
```

### util.js
Time formatting, toast, loading helpers.

## Templates

- `basic` - Standard mini program template with common utilities

## Roadmap

- [x] Basic project scaffold
- [ ] E-commerce template with product list & cart
- [ ] Content/news template with article list & detail
- [ ] AI-powered page generation (describe page, generate wxml/wxss/js)
- [ ] Component library integration
- [ ] Custom template import support

## License

MIT License
