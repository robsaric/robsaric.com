import sharp from 'sharp';

// Register the hat from Rob's December portrait to the forehead in each
// original 256px pose. The last two frames turn toward the reader.
const poses = [
  [145, 37, 11], [142, 45, 16], [109, 40, 13], [142, 43, 14],
  [141, 34, 14], [165, 70, 22], [101, 115, 13], [155, 90, 22],
  [141, 22, 14], [126, 25, 12], [122, 22, 12], [127, 23, 12],
  [147, 27, 14], [123, 27, 14], [128, 25, 20], [125, 24, 27],
];
const runner = 'public/illustrations/rob-ink/runner-glance.webp';
const portrait = 'docs/editorial/2026-12/december-runner.jpg';
const hatCrop = { left: 476, top: 134, width: 211, height: 168 };
const hatPixels = await sharp(portrait).extract(hatCrop).png().toBuffer();
const cell = 280;
const insetX = 12;
const insetY = 24; // Leave room for the hat during the spring-up pose.
const overlays = [];
for (const [frame, [x, y, tilt]] of poses.entries()) {
  const body = await sharp(runner).extract({ left: frame * 256, top: 0, width: 256, height: 256 })
    .grayscale().toColourspace('srgb').png().toBuffer();
  overlays.push({ input: body, left: frame * cell + insetX, top: insetY });
  // The silhouette follows the existing ink outline, including the folded
  // brim. There is no background paper or second face behind the runner.
  const hat = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${cell}" height="${cell}">
    <defs><clipPath id="hat"><path d="M 497 255 C 500 242 494 222 497 208 C 498 190 512 170 527 153 C 539 139 562 137 580 138 C 601 138 623 149 638 158 C 659 157 671 175 678 192 Q 681 202 677 209 C 672 198 662 192 652 192 C 628 190 597 207 576 226 Q 557 244 553 272 Q 539 269 532 248 Q 528 241 529 228 L 516 257 Q 524 264 525 275 C 525 290 515 297 503 299 C 489 300 479 292 478 280 Q 477 262 491 256 Z"/></clipPath></defs>
    <g transform="translate(${x + insetX} ${y + insetY}) rotate(${tilt}) scale(.29) translate(-613 -215)" clip-path="url(#hat)">
      <image x="476" y="134" width="211" height="168" xlink:href="data:image/png;base64,${hatPixels.toString('base64')}"/>
    </g></svg>`;
  overlays.push({ input: Buffer.from(hat), left: frame * cell, top: 0 });
}
await sharp({ create: { width: cell * poses.length, height: cell, channels: 4, background: '#00000000' } })
  .composite(overlays).webp({ quality: 92, alphaQuality: 100 })
  .toFile('public/illustrations/rob-ink/holiday-runner.webp');
