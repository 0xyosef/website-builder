"use client"

let idCounter = 0;

export function generateId() {
  // Use a counter instead of random values to ensure consistency between server and client
  return `id-${++idCounter}`;
}
