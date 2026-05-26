export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="px-8 md:px-20 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
            Machine Learning & NLP Engineer
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            HEMANTH <span className="text-gray-400">GOLLA</span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 max-w-4xl leading-relaxed">
            ML · NLP · LLM Fine-tuning · RAG · Agentic AI
          </p>

          <div className="flex flex-wrap gap-4 mt-10 text-sm text-gray-300">
            <div className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5">
              📧 hemanthgolla314@gmail.com
            </div>

            <div className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5">
              📱 +91 9542641337
            </div>

            <div className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5">
              📍 Hyderabad, India
            </div>
          </div>

          <div className="flex gap-4 mt-10 flex-wrap">
            <a
              href="#"
              className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="px-8 md:px-20 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
              About Me
            </p>

            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Building scalable GenAI systems for real-world applications.
            </h2>
          </div>

          <div>
            <p className="text-gray-300 text-lg leading-8">
              I am a GenAI Engineer specializing in building scalable, production-ready AI systems across LLMs, voice AI, and agentic workflows. My work focuses on LLM fine-tuning, RAG architectures, inference optimization, and real-time conversational AI systems. I have experience working on multilingual NLP, model benchmarking, prompt optimization, async inference pipelines, and scalable AI deployments using modern AI frameworks and orchestration tools.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-8 md:px-20 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
            Experience
          </p>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <h3 className="text-3xl font-bold">Associate Engineer – GenAI / LLM Engineer</h3>
                <p className="text-gray-400 mt-2">Kore.ai</p>
              </div>

              <div className="text-gray-400">
                Aug 2024 – Present
              </div>
            </div>

            <div className="space-y-6 text-gray-300 leading-8 text-lg">
              <p>
                • Developed and optimized RAG pipelines for Question Answering, long-context retrieval, and multilingual AI systems improving contextual accuracy and hallucination handling.
              </p>

              <p>
                • Benchmarked and optimized LLM inference systems using vLLM, Async vLLM, AWQ quantization, and prompt optimization techniques to improve throughput, latency, and scalability.
              </p>

              <p>
                • Designed agentic AI workflows using LangChain and CrewAI enabling tool calling, workflow orchestration, and external API integrations.
              </p>

              <p>
                • Built real-time voice AI systems integrating STT → LLM → TTS pipelines with streaming-based interactions and low-latency conversational workflows.
              </p>

              <p>
                • Worked on LLM fine-tuning using LoRA/QLoRA for summarization, rephrasing, and conversational generation while also contributing to Kubernetes-based scaling and load testing systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-8 md:px-20 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
            Skills
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              {
                title: 'GenAI / LLMs',
                skills: 'LLM Fine-Tuning, LoRA, QLoRA, RAG, Prompt Engineering, Agentic AI, Conversational AI'
              },
              {
                title: 'Inference & Optimization',
                skills: 'vLLM, Async vLLM, AWQ, Quantization, Benchmarking, Load Testing, Autoscaling'
              },
              {
                title: 'Frameworks & Tools',
                skills: 'LangChain, CrewAI, Hugging Face, FastAPI, Docker, Kubernetes, Bitbucket, Jira'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white/5 border border-white/10"
              >
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-gray-300 leading-7">{item.skills}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-8 md:px-20 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
            Contact
          </p>

          <h2 className="text-5xl font-bold mb-6">
            Let’s Build AI Systems.
          </h2>

          <p className="text-gray-300 text-lg mb-10 leading-8">
            Interested in GenAI, LLM optimization, RAG systems, Voice AI, and scalable AI infrastructure.
          </p>

          <a
            href="mailto:hemanthgolla314@gmail.com"
            className="inline-block px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
          >
            Contact Me
          </a>
        </div>
      </section>
    </div>
  )
}