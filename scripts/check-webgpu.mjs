import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import sharp from 'sharp';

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
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.route('http://localhost/', (route) => route.fulfill({
    contentType: 'text/html', body: '<canvas width="64" height="64"></canvas>',
  }));
  await page.goto('http://localhost/');
  const architecture = await page.evaluate(async () => {
    const adapter = await navigator.gpu?.requestAdapter();
    if (!adapter) throw new Error('No WebGPU adapter');
    const device = await adapter.requestDevice();
    const context = document.querySelector('canvas').getContext('webgpu');
    context.configure({ device, format: navigator.gpu.getPreferredCanvasFormat() });
    const encoder = device.createCommandEncoder();
    encoder.beginRenderPass({
      colorAttachments: [{ view: context.getCurrentTexture().createView(), clearValue: [1, 0, 1, 1], loadOp: 'clear', storeOp: 'store' }],
    }).end();
    device.queue.submit([encoder.finish()]);
    await device.queue.onSubmittedWorkDone();
    return adapter.info.architecture;
  });
  assert.equal(architecture, 'swiftshader');
  const png = await page.locator('canvas').screenshot();
  const pixel = await sharp(png).extract({ left: 32, top: 32, width: 1, height: 1 }).ensureAlpha().raw().toBuffer();
  assert.deepEqual([...pixel], [255, 0, 255, 255]);
  console.log(`Chromium ${browser.version()}: ${architecture} canvas screenshot passed (RGBA ${[...pixel].join(', ')})`);
} finally {
  await browser.close();
}
