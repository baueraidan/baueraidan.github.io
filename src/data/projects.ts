export interface Project {
  title?: string;
  /** Start year. */
  start: number;
  /** End year, or 'Present'. Omit for a single year. */
  end?: number | 'Present';
  platforms?: string[];
  subtitle: string;
  text: string[];
  links?: { name: string; href: string }[];
}

export const projects: Project[] = [
  {
    title: 'One More Run',
    start: 2026,
    platforms: ['Web'],
    subtitle: 'Endless racing game',
    text: [
      'One More Run is a casual racing game I made over the holidays, set on a winding cliffside road. Weave through traffic, drift around corners for a boost, and hit the ramps to flip over whatever’s in the way. The road is different every time, and it only gets harder.',
      'It’s drawn in real time in the browser, and works on phones and computers.',
    ],
    links: [{ name: 'Play', href: '/one-more-run' }],
  },
  {
    title: 'Grok Voice',
    start: 2026,
    end: 'Present',
    subtitle: 'Voice conversations with Grok',
    text: [
      'I currently lead the Grok Voice engineering teams. We’re building the next generation of voice models.',
    ],
    links: [{ name: 'Grok Voice', href: 'https://grok.com/product/voice' }],
  },
  {
    title: 'Starlink',
    start: 2021,
    end: 'Present',
    platforms: ['Web', 'iOS', 'Android'],
    subtitle: 'The Starlink app and Starlink.com',
    text: [
      'As an engineer at SpaceX, I lead the teams behind the Starlink mobile app and Starlink.com frontend. My first project was the app’s “Check for Obstructions” tool and setup flow.',
      'Our team went on to rebuild the app from scratch and redesign the Starlink.com landing page, order flow, and shop. We also created Starlink’s customer support chatbot and all of its internal support tooling.',
    ],
    links: [
      { name: 'Starlink.com', href: 'https://starlink.com/' },
      { name: 'iOS app', href: 'https://apps.apple.com/us/app/starlink/id1537177988' },
      { name: 'Android app', href: 'https://play.google.com/store/apps/details?id=com.starlink.mobile' },
    ],
  },
  {
    title: 'FaceFuse',
    start: 2020,
    platforms: ['iOS', 'Android'],
    subtitle: 'AI face blending app',
    text: [
      'FaceFuse is a machine learning project from the summer of 2020. Upload two photos of faces, and it generates a realistic mashup using Nvidia’s StyleGAN2. You can then adjust the result’s age, gender, emotion, hair, and makeup.',
    ],
  },
  {
    title: 'Word Surge',
    start: 2020,
    platforms: ['Web', 'iOS', 'Android'],
    subtitle: 'Game about forming words and clearing levels',
    text: [
      'Word Surge is a casual word game. Players swipe to form words and advance through levels of increasing difficulty. Each level has a distinct shape, which hints at the theme of the words hidden in the puzzle. As you clear words, the remaining letters tumble down and reveal others.',
      'I licensed Word Surge to Coolmath, LLC in February of 2020. Since then, it has been played by millions of people in more than 150 countries.',
    ],
  },
  {
    title: 'Rentingway',
    start: 2019,
    end: 2020,
    platforms: ['Web', 'iOS', 'Android'],
    subtitle: 'Rental management platform',
    text: [
      'I designed and built the website and mobile app for Rentingway, a small Boston-based startup. That included a property management dashboard for landlords, tenant-to-landlord messaging, a social media platform, account registration, and the landing page.',
    ],
  },
  {
    title: 'Slipslot',
    start: 2019,
    platforms: ['iOS', 'Android'],
    subtitle: 'Brain-teasing puzzle game',
    text: [
      'Slide each piece into the hole that matches its color and shape. It starts out simple, but later levels take real forethought and creativity.',
    ],
  },
  {
    start: 2019,
    platforms: ['iOS', 'Android'],
    subtitle: 'Cute casual puzzle game',
    text: [
      'I worked on this puzzle game to challenge myself more with art and design. I never ended up naming or publishing the project, though.',
      'Players slide the cute tiles around the board to pop groups of 3 or more adjacent tiles. Certain tiles have special abilities, like clearing an entire row or column, or eliminating all tiles of a certain color.',
    ],
  },
  {
    title: 'Traveling Salesman',
    start: 2017,
    platforms: ['Web'],
    subtitle: 'Animated and interactive solution to the classic problem',
    text: [
      'The Traveling Salesman Problem is a classic in computer science: “What’s the shortest route that visits every point exactly once and returns to the start?” Checking every route takes O(n!) time, which is hopeless beyond a couple dozen points.',
      'My solution here combines a greedy algorithm and the 2-opt swap algorithm, and animates the solution in real time.',
    ],
  },
  {
    title: 'Mandelbrot Set',
    start: 2017,
    platforms: ['Web'],
    subtitle: 'Interactive visualization of the famous fractal',
    text: [
      'The Mandelbrot Set is a beautiful fractal that exists in the complex number plane. This interactive visualization lets you click and drag to zoom in and explore its famous patterns, computing and drawing the fractal in real time in the browser.',
    ],
  },
  {
    title: 'Electron Orbitals',
    start: 2017,
    platforms: ['Web'],
    subtitle: 'Interactive visualization of electron orbitals',
    text: [
      'This visualization uses the Schrödinger equation to render electron orbitals in 3D, with controls to switch between orbitals and adjust the model’s appearance and detail.',
    ],
  },
  {
    title: 'Ideal Gas Law',
    start: 2017,
    platforms: ['Web'],
    subtitle: 'Interactive visualization of the ideal gas law',
    text: [
      'The Ideal Gas Law models the pressure of a gas in a container, given its volume, temperature, and amount of particles. You can play around with these values using the sliders, and see how they affect the animated particles.',
    ],
  },
  {
    title: 'Unjumble',
    start: 2016,
    platforms: ['iOS', 'Android'],
    subtitle: 'Puzzle game about tying up loose ends',
    text: [
      'Unjumble is a therapeutic puzzle game. Tap tiles to rotate them into place, forming closed loops and tying up each loose end with another of the same color. There are about 30 levels of increasing complexity.',
    ],
  },
  {
    title: 'Hexel',
    start: 2015,
    platforms: ['Web', 'iOS', 'Android'],
    subtitle: 'Puzzle game about connecting and combining colorful dots',
    text: [
      'Hexel is a puzzle game I made in the summer of 2015, and it’s the first project I ever published. Your goal is to combine dots, similar to 2048, trading up through the rainbow until you reach the rainbow dot. The game ends when you run out of room inside of the hexagon and no more dots can be combined.',
      'Although the objective is simple and the mechanics are easy to learn, your moves require progressively more planning and forethought as the board fills up.',
    ],
  },
];
