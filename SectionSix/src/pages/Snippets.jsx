const tones = {
  yellow: 'bg-[linear-gradient(transparent_60%,rgba(250,204,21,0.45)_60%)]',
  green: 'bg-[linear-gradient(transparent_60%,rgba(52,211,153,0.40)_60%)]',
  blue: 'bg-[linear-gradient(transparent_60%,rgba(96,165,250,0.40)_60%)]',
}

const Mark = ({ tone = 'yellow', children }) => (
  <span className={`${tones[tone]} px-0.5`}>{children}</span>
)

const blogs = [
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

const Snippets = () => {
  return (
    <div className="flex mt-3 m-auto flex-col gap-3 p-4 bg-gray-100 rounded-md w-full max-w-prose">
      <h2 className="text-xl tracking-wider">
        <Mark tone="blue">Snippets</Mark>
      </h2>
      <ul className="flex flex-col gap-2">
        {blogs.map(({ name, note, href }) => (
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
  )
}

export default Snippets
