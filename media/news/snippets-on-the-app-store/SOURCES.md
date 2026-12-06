# Redesign announcement assets

These are original exports, without retouching or compositing. The copies freeze
the comparison at the announcement date instead of changing when homepage
screenshots are replaced.

## Before

Restored with `git show` from commit `60e4ac7049c17bacaec4e462892320795baa887f`
(the `main` branch when retrieved).

| Article asset                                                                     | Original Git path                                   |
| --------------------------------------------------------------------------------- | --------------------------------------------------- |
| `media/news/snippets-on-the-app-store/logo-before.png`                            | `static/media/logo.png`                             |
| `media/screenshots/news/snippets-on-the-app-store/editor-before/{light,dark}.png` | `static/media/landing-page/friday/{light,dark}.png` |
| `media/screenshots/news/snippets-on-the-app-store/tasks-before/{light,dark}.png`  | `static/media/landing-page/tasks/{light,dark}.png`  |

## After

The icon is the iPhone app icon from `snippster_api` at commit
`0fca66b2bdf68ed3d44596d9a0e2bbb0933fba9d`. The screenshots were copied from
this website at commit `96ad79ec6abf44d904225e8b51916ee317f6f35f`.

| Article asset                                                                    | Original source                                          |
| -------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `media/news/snippets-on-the-app-store/logo-after.png`                            | `snippster_api/projects/mobile/assets/icon.png`          |
| `media/screenshots/news/snippets-on-the-app-store/editor-after/{light,dark}.png` | `media/screenshots/landing-page/friday/{light,dark}.png` |
| `media/screenshots/news/snippets-on-the-app-store/tasks-after/{light,dark}.png`  | `media/screenshots/landing-page/tasks/{light,dark}.png`  |

Astro generates WebP files at build time. The new icon uses the original 1024px
app asset, with rounded corners applied in CSS. The screenshots retain their
original dimensions and aspect ratios; they are not cropped to force pixel
alignment.

## Blender study

`media/news/snippets-on-the-app-store/logo-reverse-isometric.png` is an
unchanged copy of
`snippets-icon/camera-gallery/renders/08-reverse-isometric/background/frame-0000.png`
at commit `ef7ad7bb58cc2a9ed8392175ab74bfc5f6f51596`. It is the gallery’s
“Reverse isometric” camera study, not the final app-icon export. The original
768px render includes its background and shadow; Astro generates the WebP used
in the article.

`media/news/snippets-on-the-app-store/logo-reverse-isometric-cad.png` is an
unchanged copy of
`snippets-icon/camera-gallery/renders/08-reverse-isometric-wireframe/background/frame-0000.png`.
It was copied from the local, uncommitted render on December 5, 2026. The
gallery labels it “Reverse isometric · CAD viewport.” The original is 2048 ×
2048 pixels and shows the paper surface with a cyan 20 × 20 grid and highlighted
edges. It shares the reverse-isometric camera angle with the rendered study
above. Astro generates a 768px WebP for the article.

SHA-256: `8cacebbd80132c337cb02c522d6d25e64a584de3d57ac9b07c913af5385a5ad1`.

The explanation of the fold follows `CurlGeometry` in `snippets-icon/render.py`:
it builds the curve from 1,600 fixed-length steps, with a gradually changing
angle. Keeping the step length fixed preserves the length of the paper along the
bend. Blender renders the resulting geometry, materials, lighting, and shadows.

## Note animation

`media/news/snippets-on-the-app-store/logo-unfolding.gif` uses the 90 frames
from the homepage’s `public/assets/note/note-opening.webp`, exported on December
5, 2026. The atlas contains 10 × 9 cells, each 480 × 480 pixels, read in the
same row-major order as `src/styles/note-atlas.css`.

The GIF samples the source frames along a cosine easing curve at 50fps, taking
1.6 seconds in each direction. The note moves faster through the middle and
slows towards either end. Consecutive identical frames share a single frame with
a longer delay. An extra 100ms at the flat pose and 180ms at the curled pose
give each turnaround a short pause. The 128-frame loop lasts 3.48 seconds.
Timing is encoded in the GIF itself; no browser animation code is needed. A
shared 256-color palette keeps colors stable between frames. The images are
composited onto `#CCD2DA`, matching the reverse-isometric study, to preserve the
translucent shadow in a format that does not support partial transparency.

`media/news/snippets-on-the-app-store/logo-unfolding-still.webp` is frame 89
with the same background. The article uses this still when reduced motion is
requested. These are finished assets; the website build does not re-encode the
animation.
