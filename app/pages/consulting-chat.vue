<script setup lang="ts">
import MarkdownIt from "markdown-it"

definePageMeta({
  middleware: "auth",
})

const {initialMessage} = useConsulting()


const md = new MarkdownIt({
  breaks: true,
  linkify: true,
})

const renderMarkdown = (text: string) => {
  return md.render(text || "")
}
type ChatMessage = { role: 'user' | 'assistant'; content: string }

const input = ref('');
const messages = ref<Array<ChatMessage>>([]);

const isLoading = ref(false);

const projectSummary = computed(() => {
  // later we can generate this from AI
  const first = messages.value.find((m) => m.role === "user")
  return (
      first?.content ||
      "Start describing your app idea and we'll build a quick technical brief here."
  )
})

onMounted(() => {
  if (initialMessage.value) {
    input.value = initialMessage.value
    initialMessage.value = null
    sendMessage()
  }
})

watch(
    () => messages.value.length,
    () => {
      nextTick(scrollToBottom)
    }
)

async function sendMessage() {
  const content = input.value.trim();
  if (!content || isLoading.value) return;

  messages.value.push({content, role: 'user'});
  input.value = '';
  isLoading.value = true;

  try {
    const {data} = await $fetch("/api/chat", {
      method: 'POST',
      body: {
        messages: messages.value
      }
    });

    messages.value.push({
      role: 'assistant',
      content: data.answer
    })
    scrollToBottom()
  } catch (e) {
    messages.value.push({
      role: "assistant",
      content: "❌ Something went wrong. Please try again.",
    })
  } finally {
    isLoading.value = false
  }
}

function scrollToBottom() {
  setTimeout(() => {
    const el = document.getElementById('chat-bottom');
    if (el) el.scrollIntoView({behavior: 'smooth'});
  }, 50)
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
    <!-- Top bar -->
    <header
        class="border-b border-slate-200 bg-white/90 backdrop-blur sticky top-0 z-20"
    >
      <div
          class="max-w-6xl mx-auto flex items-center justify-between px-4 py-3"
      >
        <div class="flex items-center gap-2">
          <span
              class="h-6 w-6 rounded-full bg-gradient-to-br from-blue-500 via-sky-400 to-emerald-400"
          />
          <span class="text-sm font-semibold tracking-tight">
            AI Dev Studio · Consulting
          </span>
        </div>
        <span class="text-xs text-slate-500">
          Powered by AI · Structured estimates
        </span>
      </div>
    </header>

    <!-- Main layout -->
    <main
        class="flex-1 max-w-6xl mx-auto w-full flex flex-col lg:flex-row gap-4 px-4 py-4"
    >
      <!-- Chat column -->
      <section
          class="flex-1 flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
      >
        <!-- Chat header -->
        <div
            class="px-4 py-3 border-b border-slate-200 flex items-center justify-between"
        >
          <div>
            <h2 class="text-sm font-semibold text-slate-900">
              Requirement analysis chat
            </h2>
            <p class="text-xs text-slate-500">
              Explain your app. We’ll ask questions, suggest features, and
              estimate time &amp; cost.
            </p>
          </div>
        </div>

        <!-- Messages -->
        <div
            class="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50/70"
            id="chat-scroll"
        >
          <div
              v-if="messages.length === 0 && !isLoading"
              class="text-xs text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-3"
          >
            Start by typing your idea below. For example:
            <br/>
            <span class="italic">
              “I want a web app where tutors can create profiles, students can
              book sessions, pay online, and join live video calls.”
            </span>
          </div>

          <div
              v-for="(msg, idx) in messages"
              :key="idx"
              class="flex"
              :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
          >
            <div
                class="max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed"
                :class="
                msg.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-900'
              "
            >
              <div
                  v-if="msg.role === 'assistant'"
                  class="markdown-body"
                  v-html="renderMarkdown(msg.content)"
              />
              <span v-else>
                {{ msg.content }}
              </span>
            </div>
          </div>

          <!-- Typing indicator -->
          <div v-if="isLoading" class="flex justify-start">
            <div
                class="inline-flex items-center gap-2 rounded-2xl bg-white border border-slate-200 px-3 py-2"
            >
              <span
                  class="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs text-slate-500"
              >
                AI
              </span>
              <div class="typing-dots">
                <span class="dot"/>
                <span class="dot"/>
                <span class="dot"/>
              </div>
            </div>
          </div>

          <div id="chat-bottom"/>
        </div>

        <!-- Input area -->
        <form
            @submit.prevent="sendMessage"
            class="border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-2"
        >
          <label class="text-xs text-slate-500">
            Tell us more about your idea, or answer AI’s questions:
          </label>
          <div class="flex gap-2 items-end">
            <textarea
                v-model="input"
                rows="1"
                placeholder="Describe features, target users, budget, or tech preferences…"
                class="flex-1 resize-none rounded-xl bg-white text-sm text-slate-900 border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
                type="submit"
                class="shrink-0 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white disabled:opacity-40 disabled:cursor-default"
                :disabled="isLoading || !input.trim()"
            >
              {{ isLoading ? "Sending…" : "Send" }}
            </button>
          </div>
        </form>
      </section>

      <!-- Right side summary / timeline -->
      <aside
          class="lg:w-80 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-4 shadow-sm"
      >
        <div>
          <h3 class="text-sm font-semibold text-slate-900 mb-1">
            Project brief
          </h3>
          <p class="text-xs text-slate-500 mb-2">
            This is a quick summary of your app idea based on the conversation.
          </p>
          <div
              class="text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3 min-h-[80px]"
          >
            {{ projectSummary }}
          </div>
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-semibold text-slate-900">
            Estimation steps
          </h3>
          <ol class="text-xs text-slate-500 space-y-1 list-decimal list-inside">
            <li>Understand the core requirements</li>
            <li>Suggest missing features &amp; improvements</li>
            <li>Ask clarification questions</li>
            <li>Provide time &amp; cost estimation</li>
          </ol>
        </div>

        <div class="mt-auto pt-2 border-t border-slate-200">
          <p class="text-xs text-slate-500">
            Once you are happy with the estimate, we can lock scope and move to
            a proper proposal.
          </p>
        </div>
      </aside>
    </main>
  </div>
</template>

<style scoped>
.typing-dots {
  display: inline-flex;
  gap: 4px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: rgb(148 163 184);
  animation: bounce 1s infinite ease-in-out;
}

.dot:nth-child(2) {
  animation-delay: 0.15s;
}

.dot:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes bounce {
  0%,
  80%,
  100% {
    transform: translateY(0);
    opacity: 0.5;
  }
  40% {
    transform: translateY(-3px);
    opacity: 1;
  }
}

/* Minimal markdown styling inside assistant bubbles (light theme) */
.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3) {
  font-weight: 600;
  margin-top: 0.25rem;
  margin-bottom: 0.25rem;
  font-size: 0.9rem;
}

.markdown-body :deep(p) {
  margin: 0.15rem 0;
}

.markdown-body :deep(ul) {
  margin: 0.25rem 0;
  padding-left: 1rem;
}

.markdown-body :deep(li) {
  list-style-type: disc;
  margin: 0.1rem 0;
}
</style>
