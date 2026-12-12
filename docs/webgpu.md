# CPU-only WebGPU on sora

Use headed Chromium under Xvfb with SwiftShader. A headless browser can report a working adapter yet return white screenshots. Confirm actual pixels before recording. Use the isolation rules below for external captures.

Inside Paseo, persist required apt packages in `/home/paseo/apt-packages.txt` across container rebuilds. Set `PLAYWRIGHT_BROWSERS_PATH=$HOME/.local/share/ms-playwright` before installing or launching Chromium.

From `/workspace/catalog`, use the existing Playwright package. If the browser cache is empty, install full Chromium with `npx playwright install --no-shell chromium`. Use one browser at 1280×720, DPR 1, and start with screenshots, not video.

To verify the renderer on Linux without visiting an external website, install `libvulkan1`, `xvfb`, and `xauth`, run `npm ci` and `npx playwright install --with-deps --no-shell chromium`, then run:

```sh
xvfb-run -a -s '-screen 0 1280x720x24' node scripts/check-webgpu.mjs
```

The probe requires a SwiftShader adapter and checks the actual pixels in the screenshot, not just that a WebGPU device was created.

Launch headed under Xvfb (`Xvfb -displayfd 1 -nolisten tcp -screen 0 1280x720x24`, then set `DISPLAY` to `:<printed number>` for Chromium). Alternatively, install `xauth` and run your script with `xvfb-run -a -s '-screen 0 1280x720x24'`. This is the verified Playwright configuration, not a minimal flag set:

```js
const browser = await chromium.launch({
  channel: 'chromium',
  headless: false,
  args: [
    '--enable-unsafe-webgpu',
    '--use-webgpu-adapter=swiftshader',
    '--enable-features=Vulkan,SkiaGraphite',
    '--use-angle=swiftshader',
    '--use-vulkan=swiftshader',
    '--disable-vulkan-surface',
    '--disable-features=CDPScreenshotNewSurface',
  ],
});
```

Playwright already passes `--disable-dev-shm-usage`. Chromium's own sandbox could not start in the current Paseo container (`chromiumSandbox: true` failed), so the in-container test used a localhost-only fixture. The public Tern test used a disposable container with no bot home, credentials, or workspace mounted. **Paseo can reproduce the rendering setup itself, but cannot launch that isolated container:** it has no Docker socket. For untrusted sites, ask the host operator for an isolated run or use the owner's Chrome through the browser relay. Do not expose the Docker socket to the bot.

Reference: [Chromium WebGPU test docs](https://chromium.googlesource.com/experimental/external/gob/dawn/dawn/+/HEAD/webgpu-cts/README.md).
