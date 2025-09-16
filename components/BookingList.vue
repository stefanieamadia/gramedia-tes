<template>
  <div class="card list">
    <h3>Daftar Booking</h3>
    <div v-if="bookings.length === 0" class="small">Belum ada booking</div>

    <div v-for="b in bookings" :key="b.id" class="booking-item">
      <div>
        <div style="font-weight:600">{{ getRoomName(b.roomId) }}</div>
        <div class="small">{{ b.userName }} • {{ b.date }} • {{ b.startTime }} - {{ b.endTime }}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn" @click="onCancel(b.id)">Cancel</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useBookingStore } from '~/stores/bookingStore'
import roomsJson from '~/data/rooms.json'

const store = useBookingStore()
const bookings = computed(() => store.bookings)

function getRoomName(id) {
  return roomsJson.find(r => r.id === id)?.name || 'Unknown'
}

function onCancel(id) {
  if (confirm('Batalkan booking ini?')) store.removeBookingById(id)
}
</script>
