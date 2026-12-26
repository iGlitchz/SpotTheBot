# AI or Hey, Hi source notes

Each question's credit and source link appear after the guess. The linked assets are bundled in `assets/` for local play. Third-party license texts for the website samples and fonts are included in that directory.

The game and logo previews use [Switzer from Fontshare](https://www.fontshare.com/fonts/switzer) under the ITF Free Font License included in `assets/ITF-FFL-Switzer.txt`. The public repository loads Switzer from Fontshare’s CDN. A local copy at `assets/switzer.woff2` allows offline use.

The leaderboard starter handles are fictional. The mix of nicknames, capitalization, numbers, and underscores takes inspiration from the public [TwitchTracker channel directory](https://twitchtracker.com/channels/ranking).

## Expanded media catalog

`media-catalog.js` records the creator, original source, and license for each added photo, clip, and landing page. Photos and clips come from the public split of the [WasItAIGenerated image and video benchmark](https://huggingface.co/datasets/wasitaigeneratedcom/frontier-image-video-bench-2026-10). The creators provide [image methodology and licensing](https://github.com/wasitaigenerated/ai-image-detection-benchmark) and [video methodology and licensing](https://github.com/wasitaigenerated/ai-video-detection-benchmark). The generated assets carry CC BY 4.0 and name the model. The real assets retain the individual licenses and author credits recorded in the published metadata. Images were resized and converted to WebP. Videos were resized and re-encoded as MP4, with up to eight seconds of each original clip used in the game.

The video catalog uses the benchmark’s original clips. Its messenger versions are alternate encodes of those clips.

## Email excerpts

The expanded email catalog includes short, credited excerpts from issues published by [USGS Sound Waves](https://www.usgs.gov/sound-waves-newsletter), [The National Map Corps](https://www.usgs.gov/national-map-corps-newsletter), [EPA Pollution Prevention](https://www.epa.gov/p2/p2-news-archive), [NOAA Fisheries](https://www.fisheries.noaa.gov/resource/outreach-materials/west-coast-region-recreational-fisheries-newsletters), and [NIST Smart Connected Systems](https://www.nist.gov/ctl/smart-connected-systems-division/smart-connected-systems-division-newsletters). The quiz displays shortened excerpts and uses edited subject lines and generic sender labels. The issue link and available page number appear after each answer. The AI examples are fictional messages written for the quiz.

## Original images

| Asset | Credit and license |
| --- | --- |
| `photo-01.webp` | [Drops of Water on Glass by H&CO](https://www.pexels.com/photo/drops-of-water-on-glass-1720005/) under the [Pexels License](https://www.pexels.com/license/) |
| `photo-02.webp` | [Image made on midjourney.ai by Amebrahtu1997 using Midjourney](https://commons.wikimedia.org/wiki/File:Image_made_on_midjourney.ai.png), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Resized and converted to WebP under the same license. |
| `photo-03.webp` | [Food on the Table by Alexy Almond](https://www.pexels.com/photo/food-on-the-table-3757988/) under the [Pexels License](https://www.pexels.com/license/) |
| `photo-04.webp` | OpenAI ImageGen for AI or Hey, Hi. Prompt below. |
| `photo-05.webp` | [Public domain cat photo on the streets by Epicphotolibrary](https://commons.wikimedia.org/wiki/File:Public_domain_cat_photo_on_the_streets.jpg), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `photo-06.webp` | OpenAI ImageGen for AI or Hey, Hi. Prompt below. |

## Original videos

| Asset | Credit and license |
| --- | --- |
| `clip-01.mp4` | [Svartifoss long-exposure timelapse by Giles Laurent](https://commons.wikimedia.org/wiki/File:202_Svartifoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Resized and re-encoded as MP4 under the same license. |
| `clip-02.mp4` | [Chernobyl decaying room, generated with Google Veo 3](https://commons.wikimedia.org/wiki/File:Veo-3_animation_example_-_Chernobyl_decaying_room.webm), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `clip-03.mp4` | [Crowds of people cross a street junction](https://mixkit.co/free-stock-video/crowds-of-people-cross-a-street-junction-4401/), [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree). Excerpt. |
| `clip-04.mp4` | [Tokyo Walk, generated with OpenAI Sora](https://commons.wikimedia.org/wiki/File:OpenAI_Sora_in_Action-_Tokyo_Walk.webm). Excerpt from the [OpenAI demo](https://openai.com/index/sora/). Public domain in the US as listed by Wikimedia Commons. |
| `clip-05.mp4` | [NASA DSCOVR EPIC images of the Moon crossing Earth's face](https://science.nasa.gov/resource/from-a-million-miles-away-nasa-camera-shows-moon-crossing-face-of-earth/). The source animation uses satellite photographs. Converted to MP4. |
| `clip-06.mp4` | [Gold Rush, generated with OpenAI Sora](https://commons.wikimedia.org/wiki/File:OpenAI_Sora_in_Action-_Gold_Rush.webm). Excerpt from the [OpenAI demo](https://openai.com/index/sora/). Public domain in the US as listed by Wikimedia Commons. |

## Websites and email

Human landing-page screenshots come from pre-2022 releases of [HTML5 UP by AJ](https://html5up.net/license), [Start Bootstrap](https://startbootstrap.com/), and [TemplateMo](https://templatemo.com/about). The generated landing pages come from [Instalanding by Ray Velez](https://github.com/RayVelez27/instalanding.ai), [Landfolio by ctlsim](https://github.com/ctlsim/landfolio), and [aicom-landing by alexar76](https://github.com/alexar76/aicom-landing/tree/main/docs/examples). The quiz shows rendered screenshots. Optional demo widgets and loading overlays were closed where they obscured the page.

The genuine email excerpts come from archived federal bulletins published by NOAA, USDA, the Library of Congress, NIST, and NASA. Each excerpt has its own archive link in `email-catalog.js` or `questions.js`. The game uses short excerpts, topical subjects, and standardized sender labels. The remaining emails were generated with ChatGPT for this game.

## Built-in ImageGen prompts

### `assets/photo-04.webp`

```text
Use case: photorealistic-natural. Asset: one unframed 4:3 landscape image for a private media literacy quiz. An ordinary overhead-ish phone photo of lunch at home, a cheap off-white square plate with rounded corners on a dark oak kitchen table. A half-eaten square of spinach-and-cheese lasagna, rough sliced edge visible, two detached pasta crumbs, and a little leftover salad at the edge. Boxy afternoon daylight from left kitchen window, some natural tint from old amber pendant. Unplanned high three-quarter composition with the upper rim near the top, a used silver fork partly entering frame on the right resting by the plate, one corner of pale blue paper napkin. Visible lens perspective, shallow tilt, soft edge due to slight movement, ordinary phone HDR bright window reflection in one spot, natural shadows, low-level grain and slight imperfect white balance. Keep utensils singular, plausibly shaped, and shadows coherent. An unretouched casual photo, with ordinary proportions and rough textures. No people, no text, no markings, no watermarks, no stylized staging.
```

### `assets/photo-06.webp`

```text
Use case: photorealistic-natural. Asset type: one unframed photo for a personal visual-media literacy quiz. Generate a single 4:5 portrait-ish handheld snapshot of an ordinary adult gray and white domestic shorthair cat halfway through stepping from a worn concrete sidewalk onto a single low pink-gray granite stoop outside a small anonymous neighborhood storefront. Cat facing left in partial profile with right forepaw lifting, tail lightly blurred, plausible proportions and limbs. Handheld phone held around hip height at 29 mm equivalent, f/2.2, ISO 400 around 1/90s. The photographer caught it by chance, a tiny clockwise camera tilt, negative space over the old brick at the top, cat toward lower-left away from the exact center, a strip of a blurred doormat enters along the right edge. Early overcast daylight between buildings, cool cast, bounce reflected warm brick, small local shadow under the cat. The litter-free lower sidewalk has a hairline crack and one damp section. Mild lens softness and real-looking sensor grain in dark areas, modest sharpening, very slight movement in the closer paw and tail, readable whiskers and eyes at naturally limited resolution. No cinematic depth-blur, no text, no logos, no watermarks, no humans. Ordinary, imperfect observational phone photography.
```

## Songs beta

### Instrumental excerpts

The AI instrumentals are original clips generated with Sound for AI or Hey, Hi. The human instrumentals were published before 1923 and are in the U.S. public domain. They come from the [Citizen DJ public-domain audio release](https://citizen-dj.labs.loc.gov/public-domain-2022/) and retain their individual [Library of Congress, National Jukebox](https://www.loc.gov/collections/national-jukebox/about-this-collection/rights-and-access/) credits. These excerpts are level-matched, 20-second mono MP3s.

| Recording | Performer | Recorded |
| --- | --- | --- |
| [A classical spasm](https://www.loc.gov/item/jukebox-20378/) | Harry Thomas | 1916-12-04 |
| [A rag-time episode](https://www.loc.gov/item/jukebox-129854/) | Fred Van Eps | 1911-01-31 |
| [Desecration rag (A classic nightmare)](https://www.loc.gov/item/jukebox-134701/) | Felix Arndt | 1914-03-06 |
| [Devil's dream reel](https://www.loc.gov/item/jukebox-41434/) | John Witzmann | 1921-06-30 |
| [Don't leave me, daddy](https://www.loc.gov/item/jukebox-25136/) | Harold Veo’s Orchestra | 1917-06-29 |
| [Laughing rag](https://www.loc.gov/item/jukebox-42053/) | Sam Moore and Horace Davis | 1921-08-24 |
| [Medley of old-time reels](https://www.loc.gov/item/jukebox-248482/) | Charles D’Almaine | 1905-11-28 |
| [Money blues](https://www.loc.gov/item/jukebox-19693/) | Joseph C. Smith’s Orchestra | 1916-09-25 |
| [Polka scherzo](https://www.loc.gov/item/jukebox-127835/) | W. Eugene Page and Roy Butin | 1909-09-21 |
| [Rose](https://www.loc.gov/item/jukebox-39353/) | All Star Trio Orchestra | 1921-02-02 |
| [Sweet memories](https://www.loc.gov/item/jukebox-126586/) | Valentine Abt and Roy Butin | 1908-08-05 |
| [West lawn polka](https://www.loc.gov/item/jukebox-259688/) | F. J. Bacon and Fred Bachman | 1912-04-15 |
| [Al fresco : Intermezzo](https://www.loc.gov/item/jukebox-122399/) | Ossman–Dudley Trio | 1906-01-24 |
| [Desert dreams](https://www.loc.gov/item/jukebox-36064/) | Green Brothers’ Novelty Band | 1920-03-25 |
| [Roses at twilight](https://www.loc.gov/item/jukebox-34228/) | Yerkes Jazarimba Orchestra | 1919-12-11 |
| [My isle of golden dreams](https://www.loc.gov/item/jukebox-34239/) | Selvin’s Novelty Orchestra | 1919-11-20 |
| [Immortellen waltz](https://www.loc.gov/item/jukebox-130405/) | Victor Dance Orchestra | 1911-06-01 |
| [Serenade](https://www.loc.gov/item/jukebox-134352/) | Vessella’s Italian Band | 1914-01-14 |

### Modern vocal excerpts

These are 20-second stereo excerpts from recordings explicitly released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). They are level-matched and start in sections with sung lyrics.

| Recording | Credit | Quiz answer |
| --- | --- | --- |
| [Let me bring you back](https://archive.org/details/ai-italo-disco) | James E. Petts | AI-generated |
| [Girl From the City of Steel](https://freemusicarchive.org/music/holiznacc0/everything-hurts/girl-from-the-city-of-steel/) | HoliznaCC0 | Human-made |
| [Gimme’ Back My Shoelaces](https://freemusicarchive.org/music/holiznacc0/washed-up/gimme-back-my-shoelaces/) | HoliznaCC0 | Human-made |
| [Love on Low Battery](https://archive.org/details/ai-rock-music) | James E. Petts | AI-generated |
| [Midnight Escape](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [Reincarnation](https://freemusicarchive.org/music/holiznacc0/washed-up/reincarnation/) | HoliznaCC0 | Human-made |
| [Under the Orange Lights](https://archive.org/details/ai-new-wave) | James E. Petts | AI-generated |
| [Liz Berg of the radio](https://freemusicarchive.org/music/Monplaisir/THIS_IS_FOR_LIZ_BERG_of_the_radio/liz_berg_extended/) | Monplaisir | Human-made |
