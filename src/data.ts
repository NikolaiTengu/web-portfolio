export const person = {
  name: 'Marlowe Ian Jumagbas',
  email: 'jumagbasmarlowe@gmail.com',
  github: 'https://github.com/NikolaiTengu',
  linkedin: 'https://www.linkedin.com/in/marlowe-ian-jumagbas',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'off-hours', label: 'Off hours' },
  { id: 'contact', label: 'Contact' },
]

export type Project = {
  name: string
  summary: string
  credit: string
  stack: string[]
  image: string
  /** Page colour while this project is in the middle of the screen */
  color: string
}

export const projects: Project[] = [
  {
    name: 'Noona Cafe',
    summary: 'A full-stack café website where customers can browse the menu, place orders and manage their accounts.',
    credit: 'Personal project',
    stack: ['React + Vite', 'Express.js', 'MongoDB'],
    image: '/projects/noona-cafe.webp',
    color: '#a9c596',
  },
  {
    name: 'Sinaing Express',
    summary: 'Online takeout for all things rice, built to scale on a microservices architecture with message queuing.',
    credit: 'Built with Renz, Dwyane and Andrei',
    stack: ['React + Vite', 'Express.js', 'Mongoose', 'Docker', 'RabbitMQ'],
    image: '/projects/sinaing-express.webp',
    color: '#ffb27a',
  },
  {
    name: 'MDLAB Direct',
    summary: 'A diagnostic laboratory site for booking appointments and managing laboratory results.',
    credit: 'Built with Renz, Dwyane and Madelene',
    stack: ['React', 'Node.js', 'Express.js'],
    image: '/projects/mdlab-direct.webp',
    color: '#8fe3c9',
  },
]

export const skills = [
  { name: 'Frontend', level: 85, items: ['React + Vite', 'Next.js', 'Tailwind CSS', 'Expo'] },
  { name: 'Backend', level: 75, items: ['Node.js', 'Express', 'Laravel', 'MySQL', 'MongoDB', 'SQLite', 'Firebase'] },
  { name: 'DevOps', level: 70, items: ['Docker', 'AWS', 'Azure'] },
  { name: 'Tools', level: 80, items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Postman', 'Linux', 'Python', 'C#'] },
]

export const stats = [
  { name: 'Creativity', value: 88 },
  { name: 'Problem solving', value: 90 },
  { name: 'Adaptability', value: 85 },
  { name: 'Teamwork', value: 82 },
]

export type Cover = { title: string; by: string; image: string }

const cover = (title: string, by: string, file: string): Cover => ({ title, by, image: `/covers/${file}.webp` })

export const music: Cover[] = [
  cover('Tek It', 'Cafuné', 'cafune-tek-it'),
  cover('I Really Want to Stay at Your House', 'Samuel Kim', 'cyberpunk'),
  cover('Fallen', 'Lola Amour', 'fallen-lola-amour'),
  cover('Ghost', 'Hoshimachi Suisei', 'ghost-suisei'),
  cover('Falling Behind', 'Laufey', 'laufey'),
  cover('Monitoring (Best Friend Remix)', 'DECO*27, Hatsune Miku', 'monitoring-deco-27'),
  cover('End of a Life', 'Mori Calliope', 'mori-end-of-life'),
  cover('Multo', 'Cup of Joe', 'multo-album'),
  cover('Mundo', 'IV of Spades', 'mundo'),
  cover('Why Do I', 'Set It Off', 'set-it-off-why-do-i'),
  cover('Tibok', 'Earl Agustin', 'tibok-earl-agustin'),
  cover('Calling After Me', 'Wallows', 'wallows'),
  cover('Umapyoi Densetsu', 'Akihiro Honda', 'umapyoi-densetsu'),
  cover('Free Bird', 'Lynyrd Skynyrd', 'freebird'),
  cover('From the Start', 'Good Kid', 'goodkid-from-the-start'),
  cover('Brainrot', 'Tokyo Manaka', 'brainrot'),
  cover('Low Cortisol (ai đưa em về)', 'TIA', 'low-cortisol'),
  cover('Sunday', 'Emotional Oranges', 'sunday-emotional-orange'),
]

export const anime: Cover[] = [
  cover('Guilty Crown', 'Production I.G', 'guilty-crown'),
  cover('K-On!', 'Kyoto Animation', 'k-on'),
  cover('Umamusume: Pretty Derby', 'P.A. Works / Studio Kai', 'pretty-derby'),
  cover('Umamusume: Cinderella Gray', 'CygamesPictures', 'cinderella-gray'),
  cover('One Punch Man', 'Madhouse / J.C.Staff', 'one-punch-man'),
  cover('Parasyte: The Maxim', 'Madhouse', 'parasyte'),
  cover('Sword Art Online', 'A-1 Pictures', 'sword-art-online'),
  cover('Fullmetal Alchemist', 'Bones', 'alchemist-brotherhood'),
  cover('Code Geass', 'Sunrise', 'code-geass'),
  cover('Bleach', 'Pierrot', 'bleach'),
  cover('Naruto', 'Pierrot', 'naruto'),
  cover('Fate/stay night: Unlimited Blade Works', 'Ufotable', 'fate-stay-night-ubw'),
  cover('Hunter x Hunter', 'Madhouse', 'hunter-hunter-2011'),
  cover('My Youth Romantic Comedy Is Wrong, As I Expected', "Brain's Base / Feel", 'snafu'),
  cover('Toradora!', 'J.C.Staff', 'toradora'),
  cover('Your Lie in April', 'A-1 Pictures', 'lie-in-april'),
  cover('My Dress-Up Darling', 'CloverWorks', 'my-dress-up-darling'),
  cover('Puella Magi Madoka Magica', 'Shaft', 'magical-girl-madoka'),
  cover('Wotakoi: Love Is Hard for Otaku', 'A-1 Pictures', 'otaku'),
  cover('Jujutsu Kaisen', 'MAPPA', 'jujutsu-kaisen'),
  cover('Fate/strange Fake', 'A-1 Pictures', 'fate-strange-fake'),
  cover('Devil May Cry', 'Madhouse', 'devil-may-cry'),
  cover('Nichijou: My Ordinary Life', 'Kyoto Animation', 'nichijou'),
  cover('Ouran High School Host Club', 'Bones', 'ouran-host-high-school-club'),
]

export const games = [
  'League of Legends',
  'Apex Legends',
  'Star Wars Battlefront II',
  "Baldur's Gate 3",
  'StarCraft II',
  'Helldivers 2',
  'Space Marine 2',
  'Minecraft',
]

/** Hours Marlowe replies to messages, in Philippine time (24h clock) */
export const openHours = [
  { from: 10, to: 12 },
  { from: 18, to: 19 },
]
