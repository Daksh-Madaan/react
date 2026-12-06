import PFP from '../assets/pfp.jpg'
import {
  SiLangchain,
  SiLanggraph,
  SiFastapi,
  SiPostgresql,
  SiReact,
  SiPytorch,
  SiRedis,
  SiTailwindcss,
  SiX,
  SiGithub,
} from 'react-icons/si'
import { FiCode, FiLinkedin } from 'react-icons/fi'

const tones = {
  yellow: 'bg-[linear-gradient(transparent_60%,rgba(250,204,21,0.45)_60%)]',
  green: 'bg-[linear-gradient(transparent_60%,rgba(52,211,153,0.40)_60%)]',
  blue: 'bg-[linear-gradient(transparent_60%,rgba(96,165,250,0.40)_60%)]',
}

const Mark = ({ tone = 'yellow', children }) => (
  <span className={`${tones[tone]} px-0.5`}>{children}</span>
)

const Tool = ({ icon: Icon, color, darkColor, children }) => (
  <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-0.5 bg-black/5 dark:bg-white/10 font-medium align-baseline">
    <Icon className="icon-color" style={{ '--c': color, '--cd': darkColor ?? color }} />
    {children}
  </span>
)

const links = [
  { name: 'X', icon: SiX, href: 'https://x.com/smolDaksh' },
  { name: 'LinkedIn', icon: FiLinkedin,color: '#0A66C2', href: 'https://linkedin.com/in/dakshmadaan' },
  { name: 'GitHub', icon: SiGithub, href: 'https://github.com/Daksh-Madaan' },
  { name: 'Snippets', icon: FiCode, color: '#EAB308', href: '/snippets' },
]

const resources = [
  {
    name: 'Hugging Face Learn',
    note: 'Transformers, fine-tuning, and the NLP course',
    href: 'https://huggingface.co/learn',
  },
  {
    name: 'LangChain Docs',
    note: 'Chains, retrievers, tools, and integrations',
    href: 'https://docs.langchain.com',
  },
  {
    name: 'LangGraph Docs',
    note: 'Stateful agents and graph-based workflows',
    href: 'https://langchain-ai.github.io/langgraph/',
  },
  {
    name: 'Neural Networks: Zero to Hero (Andrej Karpathy)',
    note: 'Building up to GPT in code',
    href: 'https://karpathy.ai/zero-to-hero.html',
  },
  {
    name: 'Stanford CS329Z',
    note: 'Engineering AI agents: from LLM pipelines to compound systems and evals',
    href: 'https://cs329z.stanford.edu',
  },
]

const About = () => (
  <div className="flex flex-col items-center justify-center p-5 gap-5">
    <img
      src={PFP}
      alt="Daksh Madaan"
      className="w-28 border border-gray-300 rounded-xl"
    />
    <h1 className="text-3xl">Daksh Madaan</h1>

    <p className="max-w-prose text-justify leading-relaxed">
      I'm building my way into <Mark>AI Application Engineering</Mark>. That
      mostly means turning <Mark>LLMs</Mark> into{' '}
      <Mark>real, working apps</Mark> with{' '}
      <Tool icon={SiLangchain} color="#1C3C3C" darkColor="#9FD3D3">LangChain</Tool> and{' '}
      <Tool icon={SiLanggraph} color="#1C3C3C" darkColor="#9FD3D3">LangGraph</Tool>, served
      through <Tool icon={SiFastapi} color="#009688">FastAPI</Tool>, with{' '}
      <Tool icon={SiPostgresql} color="#4169E1">PostgreSQL</Tool> for storage,{' '}
      <Tool icon={SiRedis} color="#DC382D">Redis</Tool> for caching, and a{' '}
      <Tool icon={SiReact} color="#61DAFB">React</Tool> +{' '}
      <Tool icon={SiTailwindcss} color="#06B6D4">Tailwind CSS</Tool> frontend. I
      also <Mark tone="green">fine-tune models</Mark> with{' '}
      <Tool icon={SiPytorch} color="#EE4C2C">PyTorch</Tool> on the side, because
      I like knowing <Mark tone="green">what's happening under the hood</Mark>.{' '}
      I <Mark tone="blue">post snippets of my progress</Mark> on all of this, so
      give them a look if you're curious.
    </p>

    {/* Links row */}
    <div className="flex flex-wrap items-center justify-center gap-2">
      {links.map(({ name, icon: Icon, color, href }) => (
        <a
          key={name}
          href={href}
          {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-gray-500 hover:shadow-sm dark:border-white/20 dark:bg-white/10 dark:hover:border-white/40"
        >
          <Icon style={color ? { color } : undefined} />
          {name}
        </a>
      ))}
    </div>

    {/* Resources */}
    <div className="flex flex-col gap-3 p-4 bg-gray-100 rounded-md w-full max-w-prose">
      <h2 className="text-xl tracking-wider">
        <Mark tone="blue">Resources I used</Mark>
      </h2>
      <ul className="flex flex-col gap-2">
        {resources.map(({ name, note, href }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="font-medium underline decoration-gray-400 underline-offset-4 hover:decoration-black"
            >
              {name}
            </a>
            <span className="text-gray-600"> - {note}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
)

export default About