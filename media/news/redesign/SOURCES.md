# Redesign announcement assets

These are original exports, without retouching or compositing. The copies freeze
the comparison at the announcement date instead of changing when homepage
screenshots are replaced.

## Before

Restored with `git show` from commit `60e4ac7049c17bacaec4e462892320795baa887f`
(the `main` branch when retrieved).

| Article asset                                                    | Original Git path                                   |
| ---------------------------------------------------------------- | --------------------------------------------------- |
| `media/news/redesign/logo-before.png`                            | `static/media/logo.png`                             |
| `media/screenshots/news/redesign/editor-before/{light,dark}.png` | `static/media/landing-page/friday/{light,dark}.png` |
| `media/screenshots/news/redesign/tasks-before/{light,dark}.png`  | `static/media/landing-page/tasks/{light,dark}.png`  |

## After

The icon is the iPhone app icon from `snippster_api` at commit
`0fca66b2bdf68ed3d44596d9a0e2bbb0933fba9d`. The screenshots were copied from
this website at commit `96ad79ec6abf44d904225e8b51916ee317f6f35f`.

| Article asset                                                   | Original source                                          |
| --------------------------------------------------------------- | -------------------------------------------------------- |
| `media/news/redesign/logo-after.png`                            | `snippster_api/projects/mobile/assets/icon.png`          |
| `media/screenshots/news/redesign/editor-after/{light,dark}.png` | `media/screenshots/landing-page/friday/{light,dark}.png` |
| `media/screenshots/news/redesign/tasks-after/{light,dark}.png`  | `media/screenshots/landing-page/tasks/{light,dark}.png`  |

Astro generates WebP files at build time. The new icon uses the original 1024px
app asset, with rounded corners applied in CSS. The screenshots retain their
original dimensions and aspect ratios; they are not cropped to force pixel
alignment.

## Blender study

`media/news/redesign/logo-reverse-isometric.png` is an unchanged copy of
`snippets-icon/camera-gallery/renders/08-reverse-isometric/background/frame-0000.png`
at commit `ef7ad7bb58cc2a9ed8392175ab74bfc5f6f51596`. It is the gallery’s
“Reverse isometric” camera study, not the final app-icon export. The original
768px render includes its background and shadow; Astro generates the WebP used
in the article.

The explanation of the fold follows `CurlGeometry` in `snippets-icon/render.py`:
it builds the curve from 1,600 fixed-length steps, with a gradually changing
angle. Keeping the step length fixed preserves the length of the paper along the
bend. Blender renders the resulting geometry, materials, lighting, and shadows.
