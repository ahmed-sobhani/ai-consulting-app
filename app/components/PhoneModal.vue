<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean;
  loading?: boolean;
  error?: string | null;
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', phone: string): void
}>()

const phone = ref('');

function close() {
  emit('update:modelValue', false);
}

function handleSubmit() {
  if (!phone.value.trim()) return;
  emit('submit', phone.value.trim())
}
</script>

<template>
  <div
      v-if="modelValue"
      class="fixed inset-0 bg-black/45 flex items-center justify-center px-4 z-20"
  >
    <div
        class="bg-white/90 border border-slate-200 rounded-2xl p-6 max-w-sm w-full shadow-xl backdrop-blur"
    >
      <h2 class="text-lg font-semibold mb-2 text-slate-900">Almost there</h2>
      <p class="text-sm text-slate-600 mb-4">
        Enter your phone so we can reach you about your project.
      </p>

      <form @submit.prevent="handleSubmit" class="space-y-3">
        <input
            v-model="phone"
            type="tel"
            class="w-full rounded-xl px-3 py-2 bg-white border border-slate-300
                 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
            placeholder="+971 50 123 4567"
        />

        <button
            type="submit"
            :disabled="loading"
            class="w-full px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold
                 text-sm disabled:opacity-50"
        >
          {{ loading ? "Saving..." : "Continue to chat" }}
        </button>

        <p v-if="error" class="text-sm text-red-500">
          {{ error }}
        </p>

        <button
            type="button"
            class="block mx-auto mt-1 text-xs text-slate-400 hover:text-slate-600"
            @click="close"
        >
          Cancel
        </button>
      </form>
    </div>
  </div>
</template>
