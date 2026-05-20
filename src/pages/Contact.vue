<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-700 to-blue-500 px-4 py-10"
  >
    <div
      class="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8"
    >
      <!-- Title -->
      <div class="text-center mb-6">
        <h1 class="text-3xl font-bold text-blue-700 mb-2">
          Contact Us
        </h1>

        <p class="text-gray-500 text-sm">
          Send your message quickly and easily.
        </p>
      </div>

      <!-- Form -->
      <form class="space-y-6">

        <!-- Name -->
        <div class="space-y-2">
          <label class="block text-gray-700 font-medium text-sm">
            Your Name
          </label>

          <input
            type="text"
            placeholder="Full name"
            class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <!-- Email -->
        <div class="space-y-2">
          <label class="block text-gray-700 font-medium text-sm">
            Your Email
          </label>

          <input
            type="email"
            placeholder="Email address"
            class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <!-- Message -->
        
        <div>
  <label
    class="block text-gray-700 font-medium text-sm mb-2"
  >
    Your Message
  </label>

  <textarea
    rows="2"
    placeholder="Write message..."
    class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
  ></textarea>
</div>

        <!-- Button -->
        <button
          class="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition"
        >
          Send Message
        </button>

      </form>
    </div>
  </div>
</template>