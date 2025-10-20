<script lang="ts">
  import { Random } from 'meteor/random'
  import type { Snippet } from 'svelte'

  interface IProps {
    id?: string
    label?: string
    checked?: boolean
    name?: string
    path?: string
    errors?: Record<string, string>
    required?: boolean
    children?: Snippet
    onclick?: (event: Event) => void
    onchange?: (event: Event) => void
  }

  let { id = Random.id(), label, checked = $bindable(false), name, path = name || id, errors, required = false, children, onclick, onchange }: IProps = $props()
</script>

<div class="flex items-center gap-3">
  <input
    {id}
    {name}
    {required}
    type="checkbox"
    bind:checked
    class="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
    class:border-red-300={errors?.[path]}
    class:focus:border-red-500={errors?.[path]}
    class:focus:ring-red-500={errors?.[path]}
    {onclick}
    {onchange}
  />

  <label for={id} class="text-sm font-medium text-gray-700">
    {#if label}
      {label}
    {:else if children}
      <span class="text-xs text-neutral-600 select-none">
        {@render children()}
      </span>
    {/if}
  </label>
</div>
{#if errors?.[path]}
  <p class="text-red-500 text-xs mt-1">{errors[path]}</p>
{/if}
