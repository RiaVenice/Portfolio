export type GalleryItem = { title: string; image: string; category?: string };
export type PortfolioProject = { title: string; role?: string; description?: string; technologies?: string[]; images: GalleryItem[]; url?: string; kind?: 'design' };

export const credentials = [
  { name: 'Cisco Certified Support Technician — Networking', id: 'cba28d71-3457-4ab0-ad5e-08c36cd0c9b9' },
  { name: 'CyberOps Associate', id: '41de476e-f0ed-40fe-88ac-3955b546677e' },
  { name: 'DevNet Associate', id: '01ecf7c3-bdd4-4abd-9225-0c1f9ee19325' },
  { name: 'Linux Essentials', id: 'c0ab53bc-2935-4009-8e3f-165230fee4fc' },
  { name: 'Microsoft Security, Compliance, and Identity Fundamentals', id: '837872f7-1f89-4fcb-aee2-d6008ae03f1f' },
  { name: 'PMI Project Management Ready', id: '3792bed9-ab4a-4e91-b3a9-550cec2fef03' },
];

export const projects: PortfolioProject[] = [
  { title: 'Biosnap: An Intelligent Biodiversity Inventory', role: 'Frontend Developer | QA', description: 'A web and mobile biodiversity inventory system designed to document the flora and fauna of Marikina City for our client City Environment Management Office - Environmental Protection Division (CEMO - EPD). Includes image recognition, interactive maps, species inventory management, and citizen submissions.', technologies: ['Next.js', 'JSX', 'Git', 'GitHub'], url: 'https://www.biosnapph.site/', images: ['biosnap_1.png', 'biosnap_2.png', 'biosnap_3.png'].map((file, i) => ({ title: `BioSnap screenshot ${i + 1}`, image: `/pictures/projects/${file}` })) },
  { title: "PixelCore’s Cocoir Store", role: 'Frontend Developer | Database Designer', description: 'An e-commerce website for coir products with client-side and server-side functionality. Users can login, browse products, and complete checkouts.', technologies: ['Next.js', 'JSX', 'CSS', 'MySQL', 'XAMPP'], images: [{ title: 'Cocoir store', image: '/pictures/projects/cocoir.png' }] },
  { title: "Pokémon’s E-Commerce Website", role: 'Frontend Developer', description: 'A Pokémon-themed e-commerce website that allows users to register, log in, and browse Pokémon products.', technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'], url: 'https://binibirocha.github.io/registration-logIn/main.html', images: ['pokemon_1.png', 'pokemon_2.png'].map((file, i) => ({ title: `Pokémon store screenshot ${i + 1}`, image: `/pictures/projects/${file}` })) },
  { title: 'WhoopsieLoops', role: 'Frontend Developer', description: 'A static website for a small business showcasing its available products and services.', technologies: ['HTML', 'CSS'], images: ['whoopsie_1.png', 'whoopsie_2.png', 'whoopsie_3.png', 'whoopsie_4.png'].map((file, i) => ({ title: `WhoopsieLoops screenshot ${i + 1}`, image: `/pictures/projects/${file}` })) },
];

const artwork = (title: string, file: string, category: string, folder = 'graphic design'): PortfolioProject => ({
  title,
  kind: 'design',
  images: [{ title, category, image: `/pictures/${folder}/${encodeURIComponent(file)}` }],
});

export const designCategories: { slug: string; title: string; description?: string; works: PortfolioProject[] }[] = [
  { slug: 'drawings', title: 'Drawings', works: [artwork('Sleep please', 'sleeppls.jpg', 'Drawing'), artwork('Uhh...', 'drool.jpg', 'Drawing'), artwork('Aliencar FEU', 'aliencar.jpg', 'Drawing'), artwork('Accept Me', 'cooky.jpg', 'Drawing'), artwork('Yumi', 'yumi.jpg', 'Drawing'), artwork('FEU Seal', 'feu_seal.jpg', 'Drawing')] },
  { slug: 'posters', title: 'Posters', works: [artwork('SafeRx', 'SafeRx_poster.png', 'Poster'), artwork('Healband', 'healband.png', 'Poster'), artwork('Beyond the Surface', 'Beyond the Surface_.png', 'Poster')] },
  { slug: 'logos', title: 'Logos', works: [artwork('Healband Logo', 'healband_.png', 'Logo'), artwork('Mellow', 'mellow.png', 'Logo'), artwork('Ovyra', 'ovyra.png', 'Logo')] },
  { slug: 'invitations', title: 'Invitations', works: [artwork('Birthday Invitation', 'birthday_invite.png', 'Invitation'), artwork('Wedding Invitation', 'wedding.png', 'Invitation')] },
  { slug: 'frames', title: 'Frames', works: [artwork('WMA Research Colloquium Frame', 'wma_frame.png', 'University event frame', 'projects'), artwork('BA Research Colloquium Frame', 'ba_frame.png', 'University event frame', 'projects'), artwork('Frames in use at the university', 'frame_used.jpg', 'Posted and used by the university', 'projects')] },
  { slug: 'other-work', title: 'PowerPoint Slides', description: 'Presentation slides created for a TICaP event.', works: [artwork('Exhibit Booth', 'exhibit.png', 'TICaP event slide'), artwork('Project Poster', 'proj_poster.png', 'TICaP event slide'), artwork('Star Night', 'star.png', 'TICaP event slide')] },
];
