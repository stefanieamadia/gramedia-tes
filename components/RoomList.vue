<template>
  <div class="booking-list">
    <h3>Daftar Booking</h3>
    <ul>
      <li v-for="(b, i) in bookings" :key="i">
        {{ getRoomName(b.roomId) }} - {{ b.userName }} | {{ b.date }} {{ b.startTime }}-{{ b.endTime }}
        <button @click="cancel(i)">Cancel</button>
      </li>
    </ul>
    <p v-if="bookings.length===0">Belum ada booking</p>
  </div>
</template>

<script setup>
import { useBookingStore } from '~/stores/bookingStore'
import { computed } from 'vue'

const store = useBookingStore()
const bookings = computed(() => store.bookings)

const rooms = [
  { id: 1, name: 'Meeting Room A' },
  { id: 2, name: 'Meeting Room B' },
  { id: 3, name: 'Meeting Room C' }
]

const getRoomName = (id) => rooms.find(r => r.id === id)?.name || 'Unknown'

const cancel = (index) => {
  if (confirm('Apakah yakin ingin membatalkan booking ini?')) {
    store.removeBooking(index)
  }
}
</script>

<style scoped>
.booking-list ul { list-style: none; padding: 0; }
.booking-list li { padding: 8px; margin-bottom: 6px; background: #ecf0f1; display: flex; justify-content: space-between; border-radius: 6px; }
.booking-list button { background-color: #e74c3c; color: white; border: none; padding: 4px 8px; border-radius: 5px; cursor: pointer; }
.booking-list button:hover { background-color: #c0392b; }
</style>
