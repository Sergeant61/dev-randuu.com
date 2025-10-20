<script lang="ts">
  import { Random } from 'meteor/random'
  import type { Snippet } from 'svelte'
  import type { HTMLInputTypeAttribute } from 'svelte/elements'

  interface IProps {
    id?: string
    label: string
    type?: HTMLInputTypeAttribute
    value: string
    placeholder?: string
    name?: string
    path?: string
    errors?: Record<string, string>
    required?: boolean
    disabled?: boolean
    icon?: Snippet
    maxlength?: number
    minlength?: number
  }

  let { id = Random.id(), label, type = 'text', value = $bindable(), placeholder = '', name, path = name || id, errors, required = false, disabled, icon, maxlength, minlength }: IProps = $props()
</script>

<div>
  <label for={id} class="block text-sm font-medium text-gray-700 mb-1">
    {label}
  </label>
  <div class="relative">
    {#if icon}
      <div class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none">
        {@render icon()}
      </div>
    {/if}

    <input
      {type}
      {required}
      {name}
      bind:value
      {placeholder}
      class="w-full {icon ? 'pl-10 pr-4' : 'px-4'} py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
      class:border-red-300={errors?.[path]}
      class:focus:border-red-500={errors?.[path]}
      class:focus:ring-red-500={errors?.[path]}
      {id}
      {disabled}
      {maxlength}
      {minlength}
    />
    {#if errors?.[path]}
      <p class="text-red-500 text-xs mt-1">{errors[path]}</p>
    {/if}
  </div>
</div>
