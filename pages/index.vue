<template>
  <div class="container">
    <h1 class="title">MeetReserve</h1>

    <!-- Pilih tanggal -->
    <div class="card date-picker">
      <label for="date" class="small">Pilih tanggal</label>
      <input id="date" type="date" v-model="selectedDate" />
    </div>

    <!-- Grid daftar ruang -->
    <div v-if="selectedDate" class="rooms-grid">
      <div v-for="room in rooms" :key="room.id" class="card room-card">
        <img :src="room.image" :alt="room.name" class="room-img" />
        <h3>{{ room.name }}</h3>
        <p class="small">{{ room.location }} • Kapasitas: {{ room.capacity }}</p>
        <p class="small">
          Status:
          <span :style="{ color: isRoomBooked(room.id) ? 'red' : 'green' }">
            {{ isRoomBooked(room.id) ? 'Booked' : 'Available' }}
          </span>
        </p>
        <button
          class="btn"
          :disabled="isRoomBooked(room.id)"
          @click="openBooking(room.id)"
        >
          Book
        </button>
      </div>
    </div>

    <!-- Modal Booking -->
    <BookingForm
      v-if="showForm"
      :room-id="selectedRoomId"
      :date="selectedDate"
      @close="showForm = false"
      @success="refreshBookings"
    />

    <!-- Daftar Booking -->
    <div class="mt">
      <BookingList />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useBookingStore } from '~/stores/bookingStore'
import BookingForm from '~/components/BookingForm.vue'
import BookingList from '~/components/BookingList.vue'
import roomsJson from '~/data/rooms.json'

const store = useBookingStore()
const rooms = ref(roomsJson)
const selectedDate = ref('')
const showForm = ref(false)
const selectedRoomId = ref(null)

onMounted(() => {
  store.load()
  // Set tanggal hanya di client biar tidak mismatch
  selectedDate.value = new Date().toISOString().split('T')[0]
})

function isRoomBooked(roomId) {
  if (!selectedDate.value) return false
  return store.bookingsByRoomAndDate(roomId, selectedDate.value).length > 0
}

function openBooking(id) {
  selectedRoomId.value = id
  showForm.value = true
}

function refreshBookings() {
  // reactive dari Pinia otomatis
}
</script>
