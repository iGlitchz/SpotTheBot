'use strict';

const commons = 'https://commons.wikimedia.org/wiki/File:';
const websiteExamples = 'https://github.com/alexar76/aicom-landing/blob/main/docs/examples/';

const questions = {
  images: [
    {
      ai: false, file: 'photo-01.webp', alt: 'Raindrops on a window with blurred city lights behind them',
      credit: 'H&CO on Pexels', url: 'https://www.pexels.com/photo/drops-of-water-on-glass-1720005/', license: 'Pexels License',
    },
    {
      ai: true, file: 'photo-02.webp', alt: 'A person in a city street',
      credit: 'Amebrahtu1997 / Midjourney on Wikimedia Commons', url: `${commons}Image_made_on_midjourney.ai.png`, license: 'CC BY-SA 4.0',
    },
    {
      ai: false, file: 'photo-03.webp', alt: 'An overhead view of a table full of food',
      credit: 'Alexy Almond on Pexels', url: 'https://www.pexels.com/photo/food-on-the-table-3757988/', license: 'Pexels License',
    },
    { ai: true, file: 'photo-04.webp', alt: 'A plate of lunch on a kitchen table', tool: 'OpenAI ImageGen' },
    {
      ai: false, file: 'photo-05.webp', alt: 'A cat photographed outside',
      credit: 'Epicphotolibrary on Wikimedia Commons', url: `${commons}Public_domain_cat_photo_on_the_streets.jpg`, license: 'CC0 1.0',
    },
    { ai: true, file: 'photo-06.webp', alt: 'A gray and white cat by a doorstep', tool: 'OpenAI ImageGen' },
  ],
  videos: [
    {
      ai: false, file: 'clip-01.mp4', alt: 'Water flowing over the edge of dark basalt columns',
      credit: 'Giles Laurent on Wikimedia Commons', url: `${commons}202_Svartifoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm`, license: 'CC BY-SA 4.0',
    },
    {
      ai: true, file: 'clip-02.mp4', alt: 'A camera moving through a decaying room',
      credit: 'Google Veo 3 on Wikimedia Commons', url: `${commons}Veo-3_animation_example_-_Chernobyl_decaying_room.webm`, license: 'CC0 1.0',
    },
    {
      ai: false, file: 'clip-03.mp4', alt: 'People passing one another at a street crossing',
      credit: 'Mixkit', url: 'https://mixkit.co/free-stock-video/crowds-of-people-cross-a-street-junction-4401/', license: 'Mixkit Free License',
    },
    {
      ai: true, file: 'clip-04.mp4', alt: 'A woman walking along a rainy, neon-lit street',
      credit: 'OpenAI Sora on Wikimedia Commons', url: `${commons}OpenAI_Sora_in_Action-_Tokyo_Walk.webm`, license: 'Public domain in the US',
    },
    {
      ai: false, file: 'clip-05.mp4', alt: 'The far side of the Moon moving across the Earth',
      credit: 'NASA / DSCOVR EPIC', url: 'https://science.nasa.gov/resource/from-a-million-miles-away-nasa-camera-shows-moon-crossing-face-of-earth/', license: 'Public domain in the US',
    },
    {
      ai: true, file: 'clip-06.mp4', alt: 'A low aerial view of a gold-rush town',
      credit: 'OpenAI Sora on Wikimedia Commons', url: `${commons}OpenAI_Sora_in_Action-_Gold_Rush.webm`, license: 'Public domain in the US',
    },
  ],
  websites: [
    {
      ai: true, file: 'site-02.webp', alt: 'A dark website for a task-management product',
      credit: 'aicom-landing task-manager demo', url: `${websiteExamples}saas-task-manager.html`, license: 'MIT',
    },
    {
      ai: true, file: 'site-04.webp', alt: 'A dark website for an international payments service',
      credit: 'aicom-landing payments demo', url: `${websiteExamples}fintech-payments.html`, license: 'MIT',
    },
    {
      ai: true, file: 'site-06.webp', alt: 'A light website for a residential solar company',
      credit: 'aicom-landing solar demo', url: `${websiteExamples}green-solar.html`, license: 'MIT',
    },
  ],
  emails: [
    {
      ai: false, subject: 'Houston, are we there yet?', sender: 'Science News',
      body: [
        'Today’s installment, the second, is about the engines that will propel our future spacecraft.',
      ],
      credit: 'NASA Science News, September 9, 2002', url: 'https://www.mail-archive.com/net-happenings%40listserv.classroom.com/msg00296.html', license: 'Archived excerpt',
    },
    {
      ai: true, subject: 'A shadow at the edge of Saturn', sender: 'Science News',
      body: [
        'The dark mark in this week’s image looks like a gap in the rings. It’s actually a shadow from one of Saturn’s smaller moons.',
        'In the second frame it has already moved halfway across the bright band.',
      ],
    },
    {
      ai: false, subject: 'Mercury crosses the face of the Sun on Monday', sender: 'Science News',
      body: [
        '…the planet Mercury will pass in front of the Sun, creating a speedy dark spot…',
      ],
      credit: 'NASA Science News, November 12, 1999', url: 'https://www.mail-archive.com/search?f=1&l=ctrl%40listserv.aol.com&o=newest&q=date%3A19991113', license: 'Archived excerpt',
    },
    {
      ai: true, subject: 'A better look at the dust', sender: 'Science News',
      body: [
        'The first picture was too bright to see the dust near the comet. A shorter exposure shows a thin streak going the other way.',
        'We’ll have a side-by-side image in tomorrow’s update.',
      ],
    },
    {
      ai: false, subject: 'A New Star in Space', sender: 'Science News',
      body: [
        'Something in the heavens is growing brighter and it will soon become one of the most eye-catching stars…',
      ],
      credit: 'NASA Science News, December 1, 2000', url: 'https://www.mail-archive.com/search?f=1&l=ctrl%40listserv.aol.com&o=newest&q=date%3A20001201', license: 'Archived excerpt',
    },
    {
      ai: true, subject: 'Two chances to see the station', sender: 'Science News',
      body: [
        'Look west about twenty minutes after sunset. The first pass is low and easy to miss. The one later in the evening goes almost straight overhead.',
        'The timing will be a little different if you’re watching from farther north.',
      ],
    },
  ],
};
