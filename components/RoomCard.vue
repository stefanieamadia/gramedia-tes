<template>
  <div>
    <div class="grid">
      <RoomCard
        v-for="r in rooms"
        :key="r.id"
        :room="r"
        :isBooked="checkBooked(r.id)"
        @book="$emit('book', r.id)"
        @details="$emit('details', r.id)"
      />
    </div>
  </div>
</template>

<script setup>
import RoomCard from './RoomCard.vue'
import roomsJson from '~/data/rooms.json'
import { useBookingStore } from '~/stores/bookingStore'

const props = defineProps({ date: { type: String, required: true } })
const emit = defineEmits(['book','details'])
const store = useBookingStore()

const rooms = roomsJson

function checkBooked(roomId) {
  return store.bookings.some(b => b.roomId === roomId && b.date === props.date)
}
</script>
