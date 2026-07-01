const posts = [
  {
    id: 1,
    title: 'ITMktg_CogDotComEDS&PCB_2024_C ',
    href: '#',
    description:
      'Led migration from AEM Cloud to EDS, authoring converter scripts and reusable components.Delivered case study and service pages (EDS Phase 1 & 2) with zero regressions.Conducted EDS training and knowledge transfers, enabling team autonomy.Coordinated cross-team deliverables ensuring timely, high-quality outputs. ',
    date: 'Jan 2024 – Present',
    category: { title: 'Senior Front-End Developer', href: '#' },
    author: {
      name: 'Michael Foster',
      role: 'Co-Founder / CTO',
      href: '#',
      imageUrl:
        'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
  {
    id: 2,
    title: 'I2o-Globalization-C',
    href: '#',
    description: 'Migrated multilingual projects from JEET to Foundation framework. • Built custom JavaScript plugins for advanced charting and data tables. • Enhanced scalability and responsiveness of UI components. ',
    date: 'Apr 2021 – Dec 2023',
    datetime: '2020-03-10',
    category: { title: 'Front-End Developer ', href: '#' },
    author: {
      name: 'Lindsay Walton',
      role: 'Front-end Developer',
      href: '#',
      imageUrl:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
  {
    id: 3,
    title: 'I2O-2019-AEM6.3Upgrade-C ',
    href: '#',
    description:
      'Migrated legacy JEET projects to Foundation framework, reducing plugin dependency.Supported BAU and enhancements in AEM Cloud with Java backend.Delivered responsive UI solutions for enterprise applications.',
    date: 'Jan 2019 – Mar 2021 ',
    datetime: '2020-02-12',
    category: { title: 'Front-End Developer', href: '#' },
    author: {
      name: 'Tom Cook',
      role: 'Director of Product',
      href: '#',
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
   {
    id: 4,
    title: 'React based User Details Dashboard ',
    href: 'https://github.com/sathyavaniv/User-Profile-Dashboard',
    description:
      'Developed a React based User Details Dashboard using functional components to manage and display user information.Integrated REST APIs to perform CRUD operations using GET, POST, PUT, and DELETE methods with JSON data handling.Implemented state and props to dynamically render user data in a tabular format and ensure real time UI updates. Also implemented Redux and router for stage management and navigation.',
    date: 'Jan 2026',
    category: { title: 'React Developer', href: 'https://github.com/sathyavaniv/User-Profile-Dashboard' },
    author: {
      name: 'Tom Cook',
      role: 'Director of Product',
      href: '#',
      imageUrl:
        'https://github.com/sathyavaniv/User-Profile-Dashboard',
    },
  },
   {
    id: 5,
    title: 'Markup Generator – Image & prompt driven',
    href: '#',
    description:
      'Created an HTML markup generator during a vibe coding event using Windsurf tool.Generated HTML components by providing prompt messages and UI images as inputs with brand guide documents to be used as input to generate downloadable, reusable UI components.Improved consistency, reusability, and speed of front-end component creation.',
    date: 'Jan 2019 – Mar 2021 ',
    datetime: '2020-02-12',
    category: { title: 'Front-End Developer', href: '#' },
    author: {
      name: 'Tom Cook',
      role: 'Director of Product',
      href: '#',
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
]

export default function Projects() {
  return (
    <div className="projects py-24 sm:py-32" id="projects">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">My Projects</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-700 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex max-w-xl flex-col items-start justify-between">
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime={post.datetime} className="text-gray-400">
                  {post.date}
                </time>
                <a
                  href={post.category.href}
                  className="relative z-10 rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                >
                  {post.category.title}
                </a>
              </div>
              <div className="group relative grow">
                <h3 className="mt-3 text-lg/6 font-semibold text-white group-hover:text-gray-300">
                  <a href={post.href}>
                    <span className="absolute inset-0" />
                    {post.title}
                  </a>
                </h3>
                <p className="mt-5 line-clamp-3 text-sm/6 text-gray-400">{post.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
