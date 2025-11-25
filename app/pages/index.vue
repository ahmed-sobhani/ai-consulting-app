<script setup lang="ts">
import PhoneModal from '~/components/PhoneModal.vue'

const router = useRouter();
const {isLoggedIn, setUserPhone} = useAuth();
const {initialMessage} = useConsulting();

const idea = ref('');
const showPhoneModal = ref(false);
const isSubmitting = ref(false);
const error = ref('');


function goToChat() {
  initialMessage.value = idea.value.trim() || null
  router.push('/consulting-chat')
}

async function handleSubmit() {
  error.value = '';
  if (!idea.value.trim()) {
    error.value = 'Please describe what you want to build.';
    return;
  }

  if (isLoggedIn.value) {
    goToChat();
  } else {
    showPhoneModal.value = true;
  }
}

async function handlePhoneSubmit(phone: string) {
  error.value = '';
  isSubmitting.value = true;

  try {
    setUserPhone(phone);
    showPhoneModal.value = false;
    goToChat();
  } catch (e) {
    error.value = 'Something went wrong, please try again.';
  } finally {
    isSubmitting.value = false;
  }
}

</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-100 text-slate-900 relative">

    <!-- Background gradient (very subtle) -->
    <div class="absolute inset-0 hero-bg pointer-events-none"></div>

    <!-- Top nav -->
    <header class="relative z-10 flex items-center justify-between px-6 py-4">
      <div class="flex items-center gap-2 font-semibold">
        <span class="inline-block w-6 h-6 rounded-full bg-gradient-to-br from-indigo-300 via-blue-300 to-emerald-300"/>
        <span>AI Dev Studio</span>
      </div>
      <nav>
<!--        <button-->
<!--            class="px-4 py-1.5 rounded-full border border-slate-300/70 bg-white/80 hover:bg-white shadow-sm text-sm text-slate-700 backdrop-blur"-->
<!--        >-->
<!--          Log in-->
<!--        </button>-->
      </nav>
    </header>

    <!-- Hero -->
    <main class="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pb-20">
      <div class="max-w-3xl w-full text-center">
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight text-slate-900">
          Build something <span class="text-indigo-600">professional</span> for your idea
        </h1>

        <p class="text-base sm:text-lg text-slate-600 mb-8">
          Tell us what app you need. We analyze it as senior engineers, ask smart questions,
          refine requirements, and estimate timeline & cost.
        </p>

        <!-- Input card -->
        <div class="bg-white/90 border border-slate-200 rounded-2xl p-4 shadow-lg backdrop-blur max-w-2xl mx-auto">
          <form @submit.prevent="handleSubmit" class="flex flex-col sm:flex-row gap-3 items-stretch">
            <input
                v-model="idea"
                type="text"
                class="flex-1 rounded-xl px-4 py-3 bg-white border border-slate-300 text-sm sm:text-base
                     focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="E.g. A booking app where trainers can offer sessions"
            />
            <button
                type="submit"
                class="px-6 py-3 rounded-xl font-semibold bg-indigo-600 hover:bg-indigo-500 text-white
                     text-sm sm:text-base transition"
            >
              Start analysis →
            </button>
          </form>

          <p v-if="error" class="text-sm text-red-500 mt-2 text-left">
            {{ error }}
          </p>

          <div class="flex flex-wrap gap-2 mt-4 text-xs text-slate-700">
            <span class="px-3 py-1 rounded-full bg-slate-200/70 border border-slate-300">SaaS dashboard</span>
            <span class="px-3 py-1 rounded-full bg-slate-200/70 border border-slate-300">Marketplace</span>
            <span class="px-3 py-1 rounded-full bg-slate-200/70 border border-slate-300">Mobile-friendly web app</span>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <PhoneModal
          v-model="showPhoneModal"
          :loading="isSubmitting"
          :error="error"
          @submit="handlePhoneSubmit"
      />
    </main>
  </div>
</template>

<style scoped>
/* ————————————————
   TRUE OPTION C MUTED GRADIENT
   soft, gentle, pastel, premium
   ———————————————— */
.hero-bg::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(196, 181, 253, 0.35), transparent 60%),
  radial-gradient(circle at 80% 35%, rgba(147, 197, 253, 0.35), transparent 65%),
  radial-gradient(circle at 50% 110%, rgba(253, 186, 116, 0.25), transparent 70%);
  z-index: 0;
  filter: blur(50px);
  opacity: 0.9;
}
</style>
