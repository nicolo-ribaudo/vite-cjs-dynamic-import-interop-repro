- Run `pnpm i` to install dependencies
- Run `pnpm dev` and open the browser to see the preview. You'll see
  ```
  {
    "default": {
      "default": {
        "marker": "REAL_DEFAULT_VALUE"
      }
    }
  }
  ```
- Stop the dev server
- Run `pnpm build`
- Serve `./dist`, and open its `index.html` in the browser. You'll see
  ```
  {
    "default": {
      "marker": "REAL_DEFAULT_VALUE"
    }
  }
  ```
