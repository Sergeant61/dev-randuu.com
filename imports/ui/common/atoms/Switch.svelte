<script lang="ts">
  import { Random } from 'meteor/random'

  export let id: string = Random.id()
  export let label: string
  export let checked: boolean = false
  export let name: string
  export let path: string = name // Validation path - defaults to name for backward compatibility
  export let errors: Record<string, string>
  export let required: boolean = false
  export let description: string = ''
</script>

<div class="flex items-center justify-between">
  <div class="flex-1">
    <label for={id} class="block text-sm font-medium text-gray-700">
      {label}
    </label>
    {#if description}
      <p class="text-xs text-gray-500 mt-1 mr-2">{description}</p>
    {/if}
  </div>
  <div class="flex items-center">
    <input {id} {name} {required} type="checkbox" bind:checked class="sr-only" />
    <label for={id} class="relative inline-flex items-center cursor-pointer">
      <span class="relative w-11 h-6 rounded-full transition-all duration-300 ease-in-out shadow-inner" class:bg-emerald-500={checked && !errors[path]} class:bg-gray-300={!checked && !errors[path]} class:bg-red-400={errors[path]}>
        <!-- Switch handle/knob -->
        <span class="absolute top-0.5 bg-white rounded-full h-5 w-5 transition-all duration-300 ease-in-out shadow-md transform" class:translate-x-5={checked} class:translate-x-0.5={!checked}></span>

        <!-- Active indicator (checkmark) -->
        {#if checked}
          <div class="absolute inset-0 flex items-center justify-start pl-1">
            <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
            </svg>
          </div>
        {:else}
          <!-- Inactive indicator (cross) -->
          <div class="absolute inset-0 flex items-center justify-end pr-1">
            <svg class="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
            </svg>
          </div>
        {/if}
      </span>
    </label>
  </div>
</div>
{#if errors[path]}
  <p class="text-red-500 text-xs mt-1">{errors[path]}</p>
{/if}
