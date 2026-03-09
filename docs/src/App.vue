<script setup>
import { ref } from 'vue';

const activeTab = ref('buttons');

const components = [
  { id: 'buttons', name: 'Buttons', description: 'Buttons with dynamic colors and 3D border effect' },
  { id: 'inputs', name: 'Inputs', description: 'Form inputs with validation states' },
  { id: 'cards', name: 'Cards', description: 'Content cards with headers and footers' },
  { id: 'toggles', name: 'Toggles', description: 'Toggle switches with various sizes' },
  { id: 'notifications', name: 'Notifications', description: 'Alert and notification components' },
  { id: 'tooltips', name: 'Tooltips', description: 'Tooltip overlays for additional info' },
  { id: 'containers', name: 'Containers', description: 'Layout containers' },
];
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <div class="container-pix py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-bold text-gray-900">PIXCSS</h1>
          <nav class="flex gap-4">
            <a href="#" class="text-gray-600 hover:text-gray-900">Docs</a>
            <a href="#" class="text-gray-600 hover:text-gray-900">GitHub</a>
          </nav>
        </div>
      </div>
    </header>

    <div class="container-pix py-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Sidebar -->
        <aside class="md:col-span-1">
          <nav class="space-y-1">
            <button
              v-for="comp in components"
              :key="comp.id"
              @click="activeTab = comp.id"
              class="w-full text-left px-4 py-2 rounded-lg transition-colors"
              :class="activeTab === comp.id ? 'bg-blue-500 text-white' : 'hover:bg-gray-100 text-gray-700'"
            >
              {{ comp.name }}
            </button>
          </nav>
        </aside>

        <!-- Main Content -->
        <main class="md:col-span-3">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-3xl font-bold mb-4">Getting Started</h2>
            <p class="text-gray-600 mb-6">
              Welcome to PIXCSS documentation. PIXCSS is a TailwindCSS v4 plugin that provides 
              reusable UI components with dynamic color support.
            </p>

            <h3 class="text-xl font-semibold mb-3">Installation</h3>
            <pre class="code-block mb-6">npm install pixcss</pre>

            <h3 class="text-xl font-semibold mb-3">Usage</h3>
            <pre class="code-block mb-6">@import "tailwindcss";
@plugin "pixcss";</pre>

            <hr class="my-8">

            <div v-if="activeTab === 'buttons'">
              <h2 class="text-2xl font-bold mb-4">Buttons</h2>
              <p class="text-gray-600 mb-6">
                Buttons support dynamic colors using TailwindCSS v4 syntax.
              </p>
              
              <h3 class="text-lg font-semibold mb-3">Basic Usage</h3>
              <div class="flex flex-wrap gap-4 mb-6">
                <button class="btn">Default</button>
                <button class="btn btn-red-500">Red 500</button>
                <button class="btn btn-blue-500">Blue 500</button>
                <button class="btn btn-[#ff00ff]">Custom</button>
              </div>

              <h3 class="text-lg font-semibold mb-3">Sizes</h3>
              <div class="flex flex-wrap gap-4 mb-6">
                <button class="btn btn-xs">XS</button>
                <button class="btn btn-sm">SM</button>
                <button class="btn btn-md">MD</button>
                <button class="btn btn-lg">LG</button>
              </div>

              <h3 class="text-lg font-semibold mb-3">Outline</h3>
              <div class="flex flex-wrap gap-4">
                <button class="btn btn-outline">Outline</button>
                <button class="btn btn-outline btn-blue-500">Blue Outline</button>
              </div>
            </div>

            <div v-else-if="activeTab === 'inputs'">
              <h2 class="text-2xl font-bold mb-4">Inputs</h2>
              <p class="text-gray-600 mb-6">
                Form inputs with validation states and sizes.
              </p>
              
              <div class="flex flex-wrap gap-4 mb-6">
                <input type="text" class="input" placeholder="Default">
                <input type="text" class="input input-error" placeholder="Error">
                <input type="text" class="input input-success" placeholder="Success">
              </div>

              <h3 class="text-lg font-semibold mb-3">Sizes</h3>
              <div class="flex flex-wrap gap-4">
                <input type="text" class="input input-xs" placeholder="XS">
                <input type="text" class="input input-sm" placeholder="SM">
                <input type="text" class="input input-md" placeholder="MD">
                <input type="text" class="input input-lg" placeholder="LG">
              </div>
            </div>

            <div v-else-if="activeTab === 'cards'">
              <h2 class="text-2xl font-bold mb-4">Cards</h2>
              <div class="card mb-4">
                <div class="card-header">
                  <h3 class="text-lg font-semibold">Card Title</h3>
                </div>
                <div class="card-body">
                  <p class="text-gray-600">Card content goes here.</p>
                </div>
                <div class="card-footer">
                  <button class="btn btn-sm btn-blue-500">Action</button>
                </div>
              </div>
            </div>

            <div v-else-if="activeTab === 'toggles'">
              <h2 class="text-2xl font-bold mb-4">Toggles</h2>
              <div class="flex flex-wrap gap-4 items-center">
                <button class="toggle" aria-checked="false">
                  <span class="toggle-knob"></span>
                </button>
                <button class="toggle toggle-checked" aria-checked="true">
                  <span class="toggle-knob"></span>
                </button>
                <button class="toggle toggle-xs" aria-checked="false">
                  <span class="toggle-knob"></span>
                </button>
                <button class="toggle toggle-lg" aria-checked="false">
                  <span class="toggle-knob"></span>
                </button>
              </div>
            </div>

            <div v-else-if="activeTab === 'notifications'">
              <h2 class="text-2xl font-bold mb-4">Notifications</h2>
              <div class="flex flex-col gap-4">
                <div class="notif notif-info">Info notification</div>
                <div class="notif notif-success">Success notification</div>
                <div class="notif notif-warning">Warning notification</div>
                <div class="notif notif-error">Error notification</div>
              </div>
            </div>

            <div v-else-if="activeTab === 'tooltips'">
              <h2 class="text-2xl font-bold mb-4">Tooltips</h2>
              <p class="text-gray-600">Coming soon...</p>
            </div>

            <div v-else-if="activeTab === 'containers'">
              <h2 class="text-2xl font-bold mb-4">Containers</h2>
              <div class="container-pix bg-gray-100 p-4 rounded-lg mb-4">
                <p>Standard container (max-w-7xl)</p>
              </div>
              <div class="container-pix-sm bg-gray-100 p-4 rounded-lg mb-4">
                <p>Small container (max-w-3xl)</p>
              </div>
              <div class="container-pix-lg bg-gray-100 p-4 rounded-lg">
                <p>Large container (max-w-5xl)</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>