<template>
  <button :class="buttonClasses" :disabled="disabled" @click="$emit('click', $event)">
    <slot>{{ label }} </slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface OrButtonProps {
  label?: string
  severity?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  outlined?: boolean
  disabled?: boolean
  size?: 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<OrButtonProps>(), {
  label: '',
  severity: 'primary',
  outlined: false,
  disabled: false,
  size: 'medium',
})

defineEmits<{
  click: [event: MouseEvent]
}>()

const severityClasses: Record<string, string> = {
  primary: 'bg-primary-600 hover:bg-primary-700 text-white border-primary-600',
  secondary: 'bg-gray-600 hover:bg-gray-700 text-white border-gray-600',
  success: 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600',
  warning: 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500',
  danger: 'bg-red-600 hover:bg-red-700 text-white border-red-600',
}

const outlinedClasses: Record<string, string> = {
  primary: 'border-primary-600 text-primary-600 hover:bg-primary-50',
  secondary: 'border-gray-600 text-gray-600 hover:bg-gray-50',
  success: 'border-emerald-600 text-emerald-600 hover:bg-emerald-50',
  warning: 'border-amber-500 text-amber-500 hover:bg-amber-50',
  danger: 'border-red-600 text-red-600 hover:bg-red-50',
}

const sizeClasses: Record<string, string> = {
  small: 'px-3 py-1.5 text-sm',
  medium: 'px-4 py-2 text-base',
  large: 'px-6 py-3 text-lg',
}

const buttonClasses = computed<string>(() => {
  const base = 'inline-flex items-center justify-center font-medium rounded-lg border-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed'
  const severity = props.outlined
    ? outlinedClasses[props.severity]
    : severityClasses[props.severity]
  const size = sizeClasses[props.size]
  const outlined = props.outlined ? 'bg-transparent' : ''

  return [base, severity, size, outlined].filter(Boolean).join(' ')
})
</script>
