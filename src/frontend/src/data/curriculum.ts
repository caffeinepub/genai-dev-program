export type Part = {
  id: number;
  title: string;
  duration: string;
  weeks: number[];
};

export type Week = {
  id: number;
  title: string;
  part: number;
  partLabel: string;
  duration: string;
  topics: string[];
  exercise: {
    title: string;
    description: string;
    steps: string[];
  };
  keyConcepts: string[];
  codeSnippet: {
    language: string;
    filename: string;
    code: string;
    expectedOutput: string;
  };
  resources: { title: string; url: string; type: string }[];
};

export const TOTAL_WEEKS = 4;
export const PROGRAM_TITLE = "GenAI Developer Program";

export const PARTS: Part[] = [
  { id: 1, title: "FOUNDATIONS", duration: "16 hours total", weeks: [1, 2] },
  {
    id: 2,
    title: "ADVANCED CAPABILITIES",
    duration: "8 hours total",
    weeks: [3],
  },
  { id: 3, title: "CAPSTONE", duration: "8 hours total", weeks: [4] },
];

export const WEEKS: Week[] = [
  {
    id: 1,
    title: "LLM Foundations & Tool Use",
    part: 1,
    partLabel: "FOUNDATIONS",
    duration: "8 hrs",
    topics: [
      "LLM API basics — OpenAI & Anthropic SDKs",
      "Prompt engineering fundamentals & chain-of-thought",
      "Managing conversation history & context windows",
      "Function calling API deep-dive",
      "Tool definition schemas with JSON Schema",
      "ReAct (Reason + Act) pattern for agentic loops",
      "Parallel tool calls & error handling",
      "Streaming responses with server-sent events",
    ],
    exercise: {
      title: "Build a Multi-Tool ReAct Agent",
      description:
        "Build a fully-functional ReAct agent that combines conversational history, multi-tool calling (web search, calculator, weather), and an explicit Thought-Action-Observation loop. The agent must handle parallel tool calls and graceful degradation.",
      steps: [
        "Initialize project with OpenAI SDK and configure API keys",
        "Implement conversation history with role-based messages (system/user/assistant/tool)",
        "Define 3 tool schemas: web_search, calculator, get_weather using JSON Schema",
        "Build the ReAct loop with Thought → Action → Observation → Final Answer",
        "Add parallel tool call handling and inject tool results back to model",
        "Implement max-steps guard to prevent infinite loops",
        "Add streaming response support and display reasoning trace",
        "Test with 5+ complex multi-step queries requiring multiple tools",
      ],
    },
    keyConcepts: [
      "Token limits & context window management",
      "Temperature & top_p sampling parameters",
      "JSON Schema for tool definitions",
      "Parallel tool calls in a single response",
      "ReAct pattern (Reason + Act)",
      "Agent loop termination conditions",
      "Tool result injection pattern",
    ],
    codeSnippet: {
      language: "python",
      filename: "react_agent.py",
      code: `from openai import OpenAI

client = OpenAI()

tools = [
    {
        "type": "function",
        "function": {
            "name": "web_search",
            "description": "Search the web for current information",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Search query"}
                },
                "required": ["query"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "calculator",
            "description": "Evaluate a math expression",
            "parameters": {
                "type": "object",
                "properties": {
                    "expression": {"type": "string"}
                },
                "required": ["expression"]
            }
        }
    }
]

def run_react_agent(user_message: str, max_steps: int = 6):
    messages = [
        {"role": "system", "content": "You are a helpful assistant. Think step by step."},
        {"role": "user", "content": user_message}
    ]

    for step in range(max_steps):
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=messages,
            tools=tools,
            tool_choice="auto",
            stream=False
        )
        msg = response.choices[0].message

        if not msg.tool_calls:
            print(f"Final Answer: {msg.content}")
            return msg.content

        messages.append(msg)

        for tool_call in msg.tool_calls:
            result = execute_tool(tool_call.function.name, tool_call.function.arguments)
            print(f"[Tool: {tool_call.function.name}] → {result[:80]}")
            messages.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": result
            })

    return "Max steps reached"

# Run
answer = run_react_agent("What is 15% of the current EUR/USD rate?")
print(answer)
`,
      expectedOutput: `[Tool: web_search] → EUR/USD rate: 1.0823 as of today
[Tool: calculator] → 0.162345
Final Answer: 15% of the current EUR/USD rate (1.0823) is approximately 0.1623.
`,
    },
    resources: [
      {
        title: "OpenAI Chat Completions Guide",
        url: "https://platform.openai.com/docs/guides/chat",
        type: "docs",
      },
      {
        title: "OpenAI Function Calling",
        url: "https://platform.openai.com/docs/guides/function-calling",
        type: "docs",
      },
      {
        title: "ReAct: Synergizing Reasoning and Acting",
        url: "https://arxiv.org/abs/2210.03629",
        type: "paper",
      },
      {
        title: "Prompt Engineering Guide",
        url: "https://www.promptingguide.ai/",
        type: "guide",
      },
    ],
  },
  {
    id: 2,
    title: "RAG, Data & Fine-Tuning",
    part: 1,
    partLabel: "FOUNDATIONS",
    duration: "8 hrs",
    topics: [
      "Vector databases — Chroma, Pinecone, Weaviate",
      "Embedding models & semantic search",
      "Chunking strategies & overlap tuning",
      "Full RAG pipeline from ingestion to generation",
      "Fine-tuning with LoRA & PEFT",
      "Training data preparation in JSONL format",
      "Structured outputs with Pydantic validation",
      "Evaluation metrics: BLEU, ROUGE, perplexity",
    ],
    exercise: {
      title: "Document Q&A + Fine-Tuned Model",
      description:
        "Build a complete RAG pipeline that ingests PDFs, creates vector embeddings, and generates grounded answers with source citations. Then prepare a fine-tuning dataset from your docs and run a fine-tuning job to compare the specialized model vs. baseline.",
      steps: [
        "Set up ChromaDB and load PDF documents with PyPDF2",
        "Implement recursive text chunking (512 tokens, 64 overlap)",
        "Generate embeddings with text-embedding-3-small and store in vector DB",
        "Build semantic similarity search and context injection prompt",
        "Add source citation metadata to every generated answer",
        "Curate 100+ Q&A pairs from docs and format as JSONL",
        "Submit fine-tuning job via OpenAI API and monitor progress",
        "Benchmark fine-tuned model vs. gpt-4o on BLEU and ROUGE",
      ],
    },
    keyConcepts: [
      "Embedding models & vector spaces",
      "Cosine similarity for retrieval",
      "Chunk size vs. retrieval quality tradeoffs",
      "PEFT (Parameter-Efficient Fine-Tuning)",
      "LoRA rank & alpha hyperparameters",
      "JSONL training data format",
      "Pydantic structured output validation",
    ],
    codeSnippet: {
      language: "python",
      filename: "rag_pipeline.py",
      code: `from langchain.vectorstores import Chroma
from langchain.embeddings import OpenAIEmbeddings
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.document_loaders import PyPDFLoader
from openai import OpenAI
from pydantic import BaseModel
from typing import List

client = OpenAI()

class RAGAnswer(BaseModel):
    answer: str
    sources: List[str]
    confidence: float

# 1. Load & chunk
loader = PyPDFLoader("enterprise_docs.pdf")
docs = loader.load()
splitter = RecursiveCharacterTextSplitter(chunk_size=512, chunk_overlap=64)
chunks = splitter.split_documents(docs)

# 2. Embed & store
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vectorstore = Chroma.from_documents(chunks, embeddings)

# 3. RAG query
def answer_with_rag(query: str) -> RAGAnswer:
    retrieved = vectorstore.similarity_search(query, k=4)
    context = "\n\n".join([d.page_content for d in retrieved])
    sources = list({d.metadata.get("source", "unknown") for d in retrieved})

    response = client.beta.chat.completions.parse(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "Answer using only the provided context."},
            {"role": "user", "content": f"Context:\n{context}\n\nQuestion: {query}"}
        ],
        response_format=RAGAnswer
    )
    result = response.choices[0].message.parsed
    result.sources = sources
    return result

# Test
result = answer_with_rag("What is our refund policy?")
print(f"Answer: {result.answer}")
print(f"Sources: {result.sources}")
print(f"Confidence: {result.confidence:.2f}")
`,
      expectedOutput: `Answer: The refund policy allows returns within 30 days of purchase with a full refund.
Sources: ['enterprise_docs.pdf']
Confidence: 0.92
`,
    },
    resources: [
      {
        title: "LangChain RAG Tutorial",
        url: "https://python.langchain.com/docs/use_cases/question_answering/",
        type: "docs",
      },
      {
        title: "ChromaDB Documentation",
        url: "https://docs.trychroma.com",
        type: "docs",
      },
      {
        title: "OpenAI Fine-Tuning Guide",
        url: "https://platform.openai.com/docs/guides/fine-tuning",
        type: "docs",
      },
      {
        title: "Hugging Face PEFT Library",
        url: "https://huggingface.co/docs/peft",
        type: "docs",
      },
      {
        title: "Chunking Strategies Guide",
        url: "https://www.pinecone.io/learn/chunking-strategies/",
        type: "guide",
      },
    ],
  },
  {
    id: 3,
    title: "Multi-Agent Systems & Production",
    part: 2,
    partLabel: "ADVANCED CAPABILITIES",
    duration: "8 hrs",
    topics: [
      "LangGraph state machines for agent orchestration",
      "Supervisor & worker agent patterns",
      "Semantic caching with Redis & GPTCache",
      "LangSmith observability & tracing",
      "Cost optimization — token budgeting & batching",
      "Guardrails: input/output validation",
      "PII redaction & data privacy",
      "Prompt injection defense techniques",
    ],
    exercise: {
      title: "Production Multi-Agent with Guardrails",
      description:
        "Build a 3-agent Planner-Executor-Critic system using LangGraph. Add production-grade safeguards: semantic caching, PII detection, prompt injection defense, cost tracking, and LangSmith traces for every agent call.",
      steps: [
        "Design LangGraph topology: Planner → Executor → Critic with conditional routing",
        "Implement Planner that decomposes tasks into structured sub-tasks",
        "Build Executor that runs tool calls and returns typed results",
        "Create Critic that scores output quality and re-routes on failure",
        "Add Redis semantic cache (GPTCache) to deduplicate expensive calls",
        "Implement PII redaction middleware (names, emails, SSNs) before any LLM call",
        "Add prompt injection scanner using heuristic + classifier approach",
        "Wire LangSmith tracing and export cost dashboard",
      ],
    },
    keyConcepts: [
      "LangGraph state machine & conditional edges",
      "Supervisor-worker agent topology",
      "Semantic caching & cache hit rate",
      "LangSmith traces & latency profiling",
      "PII entity recognition & redaction",
      "Prompt injection attack vectors",
      "Token budget management & cost controls",
    ],
    codeSnippet: {
      language: "python",
      filename: "multi_agent.py",
      code: `from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI
from pydantic import BaseModel
from typing import List, Optional
import re

llm = ChatOpenAI(model="gpt-4o", temperature=0)

class AgentState(BaseModel):
    task: str
    plan: Optional[List[str]] = None
    results: Optional[List[str]] = None
    critique: Optional[str] = None
    passed: bool = False

def redact_pii(text: str) -> str:
    text = re.sub(r'\b[A-Z][a-z]+ [A-Z][a-z]+\b', '[NAME]', text)
    text = re.sub(r'[\w.-]+@[\w.-]+\.\w+', '[EMAIL]', text)
    text = re.sub(r'\b\d{3}-\d{2}-\d{4}\b', '[SSN]', text)
    return text

def planner_node(state: AgentState) -> AgentState:
    safe_task = redact_pii(state.task)
    response = llm.invoke(f"Decompose this task into 3 steps: {safe_task}")
    steps = [line.strip() for line in response.content.split('\n') if line.strip()]
    state.plan = steps[:3]
    print(f"[Planner] Generated {len(state.plan)} steps")
    return state

def executor_node(state: AgentState) -> AgentState:
    results = []
    for step in (state.plan or []):
        result = llm.invoke(f"Execute: {step}").content
        results.append(result)
    state.results = results
    print(f"[Executor] Completed {len(results)} steps")
    return state

def critic_node(state: AgentState) -> AgentState:
    summary = "\n".join(state.results or [])
    critique = llm.invoke(f"Rate quality 1-10 and explain: {summary[:500]}").content
    state.critique = critique
    state.passed = "10" in critique or "9" in critique or "8" in critique
    print(f"[Critic] Passed: {state.passed}")
    return state

workflow = StateGraph(AgentState)
workflow.add_node("planner", planner_node)
workflow.add_node("executor", executor_node)
workflow.add_node("critic", critic_node)
workflow.set_entry_point("planner")
workflow.add_edge("planner", "executor")
workflow.add_edge("executor", "critic")
workflow.add_conditional_edges("critic", lambda s: END if s.passed else "planner")

app = workflow.compile()
result = app.invoke(AgentState(task="Research and summarize quantum computing trends"))
print(f"Final critique: {result.critique[:100]}")
`,
      expectedOutput: `[Planner] Generated 3 steps
[Executor] Completed 3 steps
[Critic] Passed: True
Final critique: 9/10 - The summary is comprehensive, well-structured, and covers all major quantum computing...
`,
    },
    resources: [
      {
        title: "LangGraph Documentation",
        url: "https://langchain-ai.github.io/langgraph/",
        type: "docs",
      },
      {
        title: "LangSmith Observability",
        url: "https://docs.smith.langchain.com/",
        type: "docs",
      },
      {
        title: "OWASP LLM Top 10",
        url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
        type: "guide",
      },
      {
        title: "GPTCache Semantic Caching",
        url: "https://github.com/zilliztech/GPTCache",
        type: "docs",
      },
    ],
  },
  {
    id: 4,
    title: "Capstone — Full GenAI App",
    part: 3,
    partLabel: "CAPSTONE",
    duration: "8 hrs",
    topics: [
      "Docker containerization for GenAI apps",
      "CI/CD pipelines with GitHub Actions",
      "RAGAS evaluation framework",
      "DeepEval automated test suites",
      "Enterprise architecture patterns & scalability",
      "Load balancing & rate limit handling",
      "Async task queues with Celery/Redis",
      "End-to-end monitoring & alerting",
    ],
    exercise: {
      title: "Deploy & Evaluate End-to-End GenAI App",
      description:
        "Containerize your Week 3 multi-agent system, deploy it with Docker Compose, write a full RAGAS evaluation suite, and set up a GitHub Actions CI/CD pipeline that runs eval tests on every PR. Include async task queues and a monitoring dashboard.",
      steps: [
        "Write Dockerfile for the GenAI app with all dependencies",
        "Create docker-compose.yml with app, Redis, ChromaDB services",
        "Implement RAGAS evaluation: faithfulness, answer relevancy, context precision",
        "Write DeepEval unit tests for each agent node (planner, executor, critic)",
        "Set up GitHub Actions workflow: lint → test → eval → deploy",
        "Add Celery async task queue for background agent jobs",
        "Implement rate limiting, retry logic, and circuit breakers",
        "Deploy to cloud (AWS/GCP/Azure) and verify end-to-end with load test",
      ],
    },
    keyConcepts: [
      "Docker multi-stage builds for smaller images",
      "RAGAS metrics: faithfulness & relevancy",
      "DeepEval test assertions for LLM outputs",
      "GitHub Actions matrix testing",
      "Celery task queue patterns",
      "Circuit breaker & retry with exponential backoff",
      "Enterprise GenAI architecture patterns",
    ],
    codeSnippet: {
      language: "python",
      filename: "evaluate_pipeline.py",
      code: `from ragas import evaluate
from ragas.metrics import faithfulness, answer_relevancy, context_precision
from datasets import Dataset
from deepeval import assert_test
from deepeval.metrics import AnswerRelevancyMetric, FaithfulnessMetric
from deepeval.test_case import LLMTestCase

# --- RAGAS Evaluation ---
eval_data = {
    "question": [
        "What is our enterprise refund policy?",
        "How do I reset my API key?",
        "What SLA do you guarantee?",
    ],
    "answer": [
        "Refunds are available within 30 days of purchase.",
        "Navigate to Settings > API Keys > Regenerate.",
        "We guarantee 99.9% uptime per our SLA agreement.",
    ],
    "contexts": [
        ["Enterprise refund policy: 30 days full refund, 60 days partial."],
        ["API keys can be regenerated from the Settings panel."],
        ["Our SLA guarantees 99.9% uptime and 24hr support response."],
    ],
    "ground_truth": [
        "Refunds within 30 days for enterprise tier.",
        "Regenerate API keys in Settings.",
        "SLA is 99.9% uptime.",
    ]
}

dataset = Dataset.from_dict(eval_data)
results = evaluate(dataset, metrics=[faithfulness, answer_relevancy, context_precision])
print(f"Faithfulness: {results['faithfulness']:.3f}")
print(f"Answer Relevancy: {results['answer_relevancy']:.3f}")
print(f"Context Precision: {results['context_precision']:.3f}")

# --- DeepEval Test ---
test_case = LLMTestCase(
    input="What is the refund policy?",
    actual_output="Refunds are available within 30 days.",
    retrieval_context=["Enterprise policy: 30-day full refunds."]
)
assert_test(test_case, [AnswerRelevancyMetric(threshold=0.8), FaithfulnessMetric(threshold=0.8)])
print("All DeepEval tests passed!")
`,
      expectedOutput: `Faithfulness: 0.956
Answer Relevancy: 0.941
Context Precision: 0.923
All DeepEval tests passed!
`,
    },
    resources: [
      {
        title: "RAGAS Evaluation Framework",
        url: "https://docs.ragas.io/",
        type: "docs",
      },
      {
        title: "DeepEval Testing",
        url: "https://docs.confident-ai.com/",
        type: "docs",
      },
      {
        title: "LangSmith Evaluation",
        url: "https://docs.smith.langchain.com/evaluation",
        type: "docs",
      },
      {
        title: "Docker Best Practices",
        url: "https://docs.docker.com/develop/best-practices/",
        type: "guide",
      },
      {
        title: "GitHub Actions for ML",
        url: "https://docs.github.com/en/actions",
        type: "docs",
      },
    ],
  },
];
