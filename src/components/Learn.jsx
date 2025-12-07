import React from 'react'

function Learn() {
  return (
    <div>
      <div class="flex flex-col">
  <div>Box 1</div>
  <div>Box 2</div>

  <div class="flex justify-center items-center h-100 bg-gray-200">
  Centered!
</div>
<div class="flex justify-between">
  <p>A</p>
  <p>B</p>
  <p>C</p>
</div>
<div class="grid grid-cols-2 gap-4">
  <div class="bg-gray-200 p-4">Item 1</div>
  <div class="bg-gray-200 p-4">Item 2</div>
</div>
<div class="p-6 bg-white rounded-xl shadow-md">
  <h2 class="text-2xl font-semibold mb-4">Dashboard</h2>

  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    <div class="p-4 bg-blue-100 rounded-lg">Card 1</div>
    <div class="p-4 bg-green-100 rounded-lg">Card 2</div>
    <div class="p-4 bg-yellow-100 rounded-lg">Card 3</div>
  </div>
</div>
<div class="grid grid-cols-2 gap-4">
  <div class="bg-red-200">1</div>
  <div class="bg-blue-200">2</div>
</div>
<div class="flex justify-between items-center p-4 bg-white shadow">
  <h1 class="text-xl font-bold">Logo</h1>
  <div class="flex gap-6">
    <p>Home</p>
    <p>About</p>
    <p>Contact</p>
  </div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
  <div class="p-4 bg-white rounded-xl shadow">Card 1</div>
  <div class="p-4 bg-white rounded-xl shadow">Card 2</div>
  <div class="p-4 bg-white rounded-xl shadow">Card 3</div>
</div>

</div>
<div class="flex">
  <div class="flex-1 bg-red-200">Left</div>
  <div class="flex-1 bg-blue-200">Right</div>
</div>

<div class="grid grid-cols-2 gap-6">
  <div class="bg-red-200 p-4">Box 1</div>
  <div class="bg-blue-200 p-4">Box 2</div>
</div>
<div class="flex justify-between items-center p-4 bg-white shadow">
  <h1 class="text-xl font-bold">Logo</h1>
  <div class="flex gap-4">
    <p>Home</p>
    <p>About</p>
    <p>Contact</p>
  </div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
  <div class="p-6 bg-white shadow rounded-xl">Card 1</div>
  <div class="p-6 bg-white shadow rounded-xl">Card 2</div>
  <div class="p-6 bg-white shadow rounded-xl">Card 3</div>
</div>

<div class="flex justify-center items-center h-screen">
  <div class="p-8 bg-white shadow-lg rounded-xl">
    Login Form
  </div>
</div>
<div class="flex justify-between items-center p-4 bg-white shadow">
  <h1 class="text-xl font-bold">Logo</h1>
  <button class="bg-blue-500 text-white px-4 py-2 rounded">Login</button>
</div>
<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  <div class="p-4 bg-white shadow rounded">Card 1</div>
  <div class="p-4 bg-white shadow rounded">Card 2</div>
  <div class="p-4 bg-white shadow rounded">Card 3</div>
  <div class="p-4 bg-white shadow rounded">Card 4</div>
</div>
<div class="grid grid-cols-3 gap-4">
  <div class="bg-red-200">1</div>
  <div class="bg-red-200">2</div>
  <div class="bg-red-200">3</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
  <div class="p-6 bg-white shadow rounded-xl flex flex-col gap-2">
    <h3 class="text-xl font-bold">Title</h3>
    <p class="text-gray-600">Card description...</p>
    <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
      View
    </button>
  </div>
</div>


    </div>
  )
}

export default Learn
