<script lang="ts">
  import { Random } from 'meteor/random'

  interface IProps {
    id?: string
    label: string
    value?: string
    placeholder?: string
    name: string
    path?: string
    errors?: Record<string, string>
    required?: boolean
  }

  let { id = Random.id(), label, value = $bindable(), placeholder = '', name, path = name || id, errors = {}, required = false }: IProps = $props()
</script>

<div>
  <label for={id} class="block text-sm font-medium text-gray-700 mb-1">
    {label}
  </label>
  <textarea
    {required}
    {name}
    bind:value
    {placeholder}
    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
    class:border-red-300={errors[path]}
    class:focus:border-red-500={errors[path]}
    class:focus:ring-red-500={errors[path]}
    {id}
  ></textarea>
  {#if errors[path]}
    <p class="text-red-500 text-xs mt-1">{errors[path]}</p>
  {/if}
</div>
