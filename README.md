# GenAI Engineering notes

My course notes for learning generative AI engineering, from the basics to production systems.
Each lesson covers one topic in depth: the idea, how it works, Python code, engineering trade-offs, and how to check it works.

Live site: https://sivaramanaiduthattikota.github.io/GenAI-Engineering/

## Lessons so far

- Preview: prompts, tokens and context
- 1.1 How AI, ML, deep learning and GenAI fit together
- 1.2 From prediction models to generative models
- 1.3 Models vs applications
- 1.4 The model landscape and how models are made
- 1.5 How language models got here, and how they are measured
- 2.1 Tokens and tokenization
- 2.2 Embeddings
- 2.3 Attention
- 2.4 The transformer block
- 2.5 Autoregressive generation
- 2.6 Pretraining
- 2.7 Post-training
- 2.8 Decoding
- 2.9 Context limits
- 3.1 Your first API call
- 3.2 Prompting and context construction
- 3.3 Structured output
- 3.4 Streaming
- 3.5 Tool calling
- 3.6 Retries, timeouts and errors
- 3.7 Model selection
- 3.8 Local models
- 3.9 Milestone: a reliable assistant
- 4.1 Document processing
- 4.2 Chunking
- 4.3 Embeddings for retrieval
- 4.4 Vector search
- 4.5 Hybrid retrieval
- 4.6 Reranking
- 4.7 Citations and grounded answers
- 4.8 Permissions and freshness
- 4.9 Evaluating RAG
- 4.10 Milestone: a document Q&A app
- 5.1 Workflows and agents
- 5.2 State and memory
- 5.3 Executing tools safely
- 5.4 Orchestration
- 5.5 Persistence and recovery
- 5.6 Approvals and human in the loop
- 5.7 Milestone: a bounded agent
- 6.1 Evaluation pipelines
- 6.2 Fine-tuning
- 6.3 LoRA and QLoRA
- 6.4 Security
- 6.5 Observability
- 6.6 Cost and latency
- 6.7 Deployment
- 6.8 Monitoring
- 6.9 Milestone: test, improve and deploy
- 7.1 How models see images
- 7.2 Vision-language tasks
- 7.3 Image embeddings
- 7.4 Speech
- 7.5 Image generation
- 7.6 Multimodal retrieval
- 7.7 Milestone: from scans to data
- 8.1 Open-weight models
- 8.2 Local inference and the KV cache
- 8.3 Quantisation
- 8.4 Batching and throughput
- 8.5 Speculative decoding
- 8.6 An OpenAI-compatible server
- 8.7 Milestone: serve and benchmark
- 9.1 Query transformation
- 9.2 Chunk context
- 9.3 Knowledge graphs
- 9.4 Agentic RAG
- 9.5 Long context or RAG
- 9.6 Text-to-SQL
- 9.7 Milestone: beyond the baseline
- 10.1 A design method
- 10.2 Case study: a support assistant
- 10.3 Case study: document extraction at scale
- 10.4 Case study: an analytics assistant
- 10.5 Design reviews and failure modes
- 10.6 Interview preparation
- 10.7 Capstone: plan your own system

## Running locally

Open `index.html` in a browser. No build step. Serving the folder (`python -m http.server`) also enables the native page transitions.

## Adding a lesson

1. Add an entry to `COURSE` in `assets/app.js`.
2. Copy an existing page in `lessons/` and replace the content.

The sidebar, home cards, previous/next links and progress pick it up from the manifest.
