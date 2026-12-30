# AI or Hey, Hi source notes

## Daily Load

The first 40 editions run from December 29, 2026 through February 6, 2027, inclusive, in America/New_York. Each entry of `daily-catalog.js` contains five questions with source information and one weekday game. To extend the run, append entries in calendar order, add the files under `assets/daily/`, and run `node build-song-waves.js`. Update the test dates and length for the longer run. The browser and leaderboard both use `daily.js`. A regular game uses the catalog available when it starts, including every previous daily edition. Daily results are unranked.

The images use the WasItAIGenerated benchmark described below. The human video excerpts use the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree). Generated clips come from [Synthetic Street Scenes, Mehmet Kerem Turkcan, Columbia University, Center for Smart Streetscapes (CS3)](https://huggingface.co/datasets/mehmetkeremturkcan/SyntheticStreetScenes), CC BY 4.0, generated with MiniMax H3. See [the model notice](assets/daily/NOTICE.txt). Videos were shortened, muted and transcoded. Photos and page captures were resized and converted to WebP.

The website examples are TemplateMo previews and adaptations of MIT-licensed Landfolio themes with new branding and copy. The music excerpts use individual credits and licenses in the catalog. They have been trimmed, normalized and faded. The AI label includes recordings with AI-generated music or vocals and human contributions. Email bodies pair short [W3C www-style excerpts from January 2010](https://lists.w3.org/Archives/Public/www-style/2010Jan/) with fictional messages. Sender labels and subject lines were edited for the quiz. The weekday games use public-domain books linked through Project Gutenberg with punctuation and case adjusted for display. The invented alternatives were written for this game.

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

### Modern vocal excerpts

Each recording was trimmed to a 20-second vocal excerpt, level-matched, faded at both ends and encoded as a stereo MP3. Josh Woodward’s recordings use [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) or [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), as linked in each in-game credit. Kellee Maize, Mise Darling, Mild Wild, David Mumford, Chowstér and Lynn Cole use CC BY 4.0. The remaining vocal recordings use [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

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
| [A Thousand Skins (Part 1)](https://freemusicarchive.org/music/Josh_Woodward/Ashes/JoshWoodward-Ashes-11-AThousandSkinsPt1/) | Josh Woodward (CC BY 3.0) | Human-made |
| [Fire in your Hands](https://archive.org/details/ai-rock-music) | James E. Petts | AI-generated |
| [Bags of Water](https://freemusicarchive.org/music/Josh_Woodward/The_Beautiful_Machine/JoshWoodward-BagsOfWater-Standalone/) | Josh Woodward (CC BY 4.0) | Human-made |
| [Memory Replaced](https://freemusicarchive.org/music/Josh_Woodward/The_Beautiful_Machine/JoshWoodward-TBM-06-MemoryReplaced/) | Josh Woodward (CC BY 4.0) | Human-made |
| [Turn to Me](https://archive.org/details/ai-italo-disco) | James E. Petts | AI-generated |
| [Set the World in Motion](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [Motionless Land](https://freemusicarchive.org/music/Josh_Woodward/Ashes/JoshWoodward-Ashes-12-MotionlessLand/) | Josh Woodward (CC BY 3.0) | Human-made |
| [North Star](https://archive.org/details/ai-eurodisco) | James E. Petts | AI-generated |
| [The Snail and the Moss](https://archive.org/details/ai-rock-music) | James E. Petts | AI-generated |
| [Sugar rush](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [I'm Gonna' Work](https://freemusicarchive.org/music/holiznacc0/everything-hurts/im-gonna-work/) | HoliznaCC0 | Human-made |
| [Synthetic Heartbeat](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [The Farmer And The Idea](https://freemusicarchive.org/music/holiznacc0/washed-up/the-farmer-and-the-idea/) | HoliznaCC0 | Human-made |
| [Danger! Danger!](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [Tick Tock](https://freemusicarchive.org/music/Josh_Woodward/The_Beautiful_Machine/JoshWoodward-TBM-07-TickTock/) | Josh Woodward (CC BY 4.0) | Human-made |
| [For The Love Of God](https://freemusicarchive.org/music/holiznacc0/washed-up/for-the-love-of-god/) | HoliznaCC0 | Human-made |
| [Digital heart](https://archive.org/details/ai-eurodisco) | James E. Petts | AI-generated |
| [Thunder After Midnight](https://archive.org/details/ai-eurodisco) | James E. Petts | AI-generated |
| [Dancing in Paris](https://archive.org/details/ai-eurodisco) | James E. Petts | AI-generated |
| [Wide Open Spaces](https://freemusicarchive.org/music/holiznacc0/washed-up/wide-open-spaces/) | HoliznaCC0 | Human-made |
| [Together On Our Own](https://freemusicarchive.org/music/Josh_Woodward/Ashes/JoshWoodward-Ashes-08-TogetherOnOurOwn/) | Josh Woodward (CC BY 3.0) | Human-made |
| [The Fish on Bicycles](https://archive.org/details/ai-rock-music) | James E. Petts | AI-generated |
| [Evolution](https://freemusicarchive.org/music/Josh_Woodward/The_Beautiful_Machine/JoshWoodward-TBM-05-Evolution/) | Josh Woodward (CC BY 4.0) | Human-made |
| [Ballad of the Last Song Writer](https://freemusicarchive.org/music/holiznacc0/everything-hurts/ballad-of-the-last-song-writer/) | HoliznaCC0 | Human-made |
| [Set the Music Free](https://archive.org/details/ai-new-wave) | James E. Petts | AI-generated |
| [Let It In](https://freemusicarchive.org/music/Josh_Woodward/Ashes/JoshWoodward-Ashes-01-LetItIn/) | Josh Woodward (CC BY 3.0) | Human-made |
| [Cool Blue Air](https://archive.org/details/ai-rock-music) | James E. Petts | AI-generated |
| [This Wolf Ain't No Teenager](https://freemusicarchive.org/music/holiznacc0/washed-up/this-wolf-aint-no-teenager/) | HoliznaCC0 | Human-made |
| [The Last Status](https://archive.org/details/ai-rock-music) | James E. Petts | AI-generated |
| [Space Mountain](https://freemusicarchive.org/music/holiznacc0/washed-up/space-mountain/) | HoliznaCC0 | Human-made |
| [Already There](https://freemusicarchive.org/music/Josh_Woodward/Ashes/JoshWoodward-Ashes-07-AlreadyThere/) | Josh Woodward (CC BY 3.0) | Human-made |
| [Airplane Mode](https://freemusicarchive.org/music/Josh_Woodward/The_Beautiful_Machine/JoshWoodward-TBM-11-AirplaneMode/) | Josh Woodward (CC BY 4.0) | Human-made |
| [You Don’t Decide](https://archive.org/details/ai-new-wave) | James E. Petts | AI-generated |
| [The Dull Blade Of Repetition](https://freemusicarchive.org/music/holiznacc0/washed-up/the-dull-blade-of-repetition/) | HoliznaCC0 | Human-made |
| [Engine Jim](https://freemusicarchive.org/music/holiznacc0/everything-hurts/engine-jim/) | HoliznaCC0 | Human-made |
| [Anchor](https://freemusicarchive.org/music/Josh_Woodward/Ashes/JoshWoodward-Ashes-06-Anchor/) | Josh Woodward (CC BY 3.0) | Human-made |
| [If Only to Kill](https://freemusicarchive.org/music/holiznacc0/everything-hurts/if-only-to-kill/) | HoliznaCC0 | Human-made |
| [Riding Through the Night](https://archive.org/details/ai-eurodisco) | James E. Petts | AI-generated |
| [You Can Hear It Here](https://archive.org/details/ai-new-wave) | James E. Petts | AI-generated |
| [Echoes on a Wire](https://archive.org/details/ai-new-wave) | James E. Petts | AI-generated |
| [Fake Tears, the Georgia Years](https://freemusicarchive.org/music/holiznacc0/everything-hurts/fake-tears-the-georgia-years/) | HoliznaCC0 | Human-made |
| [Broad Street](https://archive.org/details/ai-rock-music) | James E. Petts | AI-generated |
| [Swimming in Turpentine](https://freemusicarchive.org/music/Josh_Woodward/Ashes/JoshWoodward-Ashes-10-SwimmingInTurpentine/) | Josh Woodward (CC BY 3.0) | Human-made |
| [Yellow bloom](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [Shot Down](https://freemusicarchive.org/music/Josh_Woodward/The_Beautiful_Machine/JoshWoodward-TBM-02-ShotDown/) | Josh Woodward (CC BY 4.0) | Human-made |
| [Spin That Night Away](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [It's Raining](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [The Handyman's Lament](https://freemusicarchive.org/music/Josh_Woodward/Ashes/JoshWoodward-Ashes-05-TheHandymansLament/) | Josh Woodward (CC BY 3.0) | Human-made |
| [Window Shopping](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [Wide Open](https://archive.org/details/ai-synthpop) | James E. Petts | AI-generated |
| [Darling Corina [DEMO BONUS TRACK]](https://freemusicarchive.org/music/David_Mumford/Night_Moves/David_Mumford_-_Darling_Corina/) | David Mumford (CC BY 4.0) | Human-made |
| [Grey Sky Blues](https://archive.org/details/ai-blues) | James E. Petts (CC0 1.0) | AI-generated |
| [In Tune - Remix 2 (2017 brand new!)](https://freemusicarchive.org/music/Kellee_Maize/The_Remixes/In_Tune_-_Remix_2/) | Kellee Maize (CC BY 4.0) | Human-made |
| [Clear Enough for Me](https://archive.org/details/ai-country-western-music) | James E. Petts (CC0 1.0) | AI-generated |
| [Wavy Daisy](https://freemusicarchive.org/music/Mild_Wild/a-medium-weekend-b-wavy-daisy/wavy-daisy/) | Mild Wild (CC BY 4.0) | Human-made |
| [No Substitutions](https://archive.org/details/ai-disco) | James E. Petts (CC0 1.0) | AI-generated |
| [Young Lovers](https://freemusicarchive.org/music/Mise/Rebel_1433/Mise_Darling_-_Rebel_-_14_Young_Lovers_1196/) | Mise Darling (CC BY 4.0) | Human-made |
| [Love Conquers All](https://archive.org/details/ai-power-ballads) | James E. Petts (CC0 1.0) | AI-generated |
| [Gotta Love Me](https://freemusicarchive.org/music/Kellee_Maize/The_5th_Element/03_Gotta_Love_Me/) | Kellee Maize (CC BY 4.0) | Human-made |
| [Sign It, Baby](https://archive.org/details/ai-jazz-standards) | James E. Petts (CC0 1.0) | AI-generated |
| [Sleep Right](https://freemusicarchive.org/music/Mise/Rebel_1433/Mise_Darling_-_Rebel_-_13_Sleep_Right_1925/) | Mise Darling (CC BY 4.0) | Human-made |
| [January Blues](https://archive.org/details/ai-blues) | James E. Petts (CC0 1.0) | AI-generated |
| [Dancing With Lightning](https://freemusicarchive.org/music/Kellee_Maize/The_5th_Element/01_Dancing_With_Lightning/) | Kellee Maize (CC BY 4.0) | Human-made |
| [Local Hearts](https://archive.org/details/ai-power-ballads) | James E. Petts (CC0 1.0) | AI-generated |
| [Anyway](https://freemusicarchive.org/music/Kellee_Maize/The_5th_Element/02_Anyway/) | Kellee Maize (CC BY 4.0) | Human-made |
| [We’ll Meet Again](https://archive.org/details/well-meet-again_202511) | Chowstér (CC BY 4.0) | AI-generated |
| [Love Me, Just Tonight](https://freemusicarchive.org/music/Mise/Rebel_1433/Mise_Darling_-_Rebel_-_04_Love_Me_Just_Tonight_1606/) | Mise Darling (CC BY 4.0) | Human-made |
| [Vision](https://freemusicarchive.org/music/Kellee_Maize/The_5th_Element/05_Vision/) | Kellee Maize (CC BY 4.0) | Human-made |
| [Can't Stop My Brain](https://archive.org/details/saferoom) | Lynn Cole (CC BY 4.0) | AI-generated |
| [Sip They Hate](https://archive.org/details/sip-they-hate) | Scott Lowry (Paul Patrick) (CC0 1.0) | AI-generated |
| [Ignite the Future](https://archive.org/details/20251118_20251118_1758) | Chowstér (CC BY 4.0) | AI-generated |
| [Iconic](https://freemusicarchive.org/music/Mise/Rebel_1433/Mise_Darling_-_Rebel_-_07_Iconic_1406/) | Mise Darling (CC BY 4.0) | Human-made |

### Song reveal images

Free Music Archive profile thumbnails for [Josh Woodward](https://freemusicarchive.org/music/Josh_Woodward/), [holiznacc0](https://freemusicarchive.org/music/holiznacc0/), [Monplaisir](https://freemusicarchive.org/music/Monplaisir/), [David Mumford](https://freemusicarchive.org/music/David_Mumford/), [Kellee Maize](https://freemusicarchive.org/music/Kellee_Maize/), [Mild Wild](https://freemusicarchive.org/music/Mild_Wild/), [Mise](https://freemusicarchive.org/music/Mise/). AI creator profile images come from [Lynn Cole](https://archive.org/details/@lynn_cole313), [Chowstér](https://archive.org/details/@chowst_r_royalty_free) and [Scott Lowry’s Digital Areopagus Radio](https://archive.org/details/@paul_patrick512). James E. Petts collections use the Internet Archive cover thumbnail at `https://archive.org/services/img/{identifier}` for the linked release because [the uploader](https://archive.org/details/@jamespetts) has a default avatar. Image credits are separate from audio licenses.
