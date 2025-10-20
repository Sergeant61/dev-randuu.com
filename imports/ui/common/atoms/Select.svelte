<script lang="ts">
  import clsx from 'clsx'
  import { Random } from 'meteor/random'
  import type { ChangeEventHandler } from 'svelte/elements'

  interface IProps {
    id?: string
    label?: string
    value?: string
    placeholder?: string
    name?: string
    path?: string
    errors?: Record<string, string>
    required?: boolean
    options: { value: string; label: string }[]
    onchange?: ChangeEventHandler<HTMLSelectElement> | null | undefined
    size?: 'sm' | 'md' | 'lg'
    border?: boolean
  }

  let { id = Random.id(), label, value = $bindable(), placeholder = '', name, path = name || id, errors = {}, required = false, options, onchange, size = 'md', border = true }: IProps = $props()

  const sizeClasses = $derived({
    'px-4 py-1 text-sm': size === 'sm',
    'px-4 py-3 text-sm': size === 'md',
    'px-6 py-4 text-sm': size === 'lg',
  })
</script>

<div>
  {#if label}
    <label for={id} class="block text-sm font-medium text-gray-700 mb-1"> {label} </label>
  {/if}
  <select
    {id}
    {name}
    {required}
    bind:value
    {placeholder}
    class="w-full min-w-[100px] mr-3 {clsx(sizeClasses)} rounded-xl {border ? 'border border-gray-200' : 'border-none'} focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-colors appearance-none bg-white"
    class:border-red-300={errors[path]}
    class:focus:border-red-500={errors[path]}
    class:focus:ring-red-500={errors[path]}
    {onchange}
  >
    <option value="" disabled>{placeholder}</option>
    {#each options as option}
      <option value={option.value}>{option.label}</option>
    {/each}
  </select>
  {#if errors[path]}
    <p class="text-red-500 text-xs mt-1">{errors[path]}</p>
  {/if}
</div>
