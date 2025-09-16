import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,9)
}

export const useBookingStore = defineStore('booking', () => {
  const bookings = ref([])

  function load() {
    try {
      const raw = localStorage.getItem('bookings')
      bookings.value = raw ? JSON.parse(raw) : []
    } catch (e) {
      bookings.value = []
    }
  }

  watch(bookings, (val) => {
    try {
      localStorage.setItem('bookings', JSON.stringify(val))
    } catch (e) {
      // ignore
    }
  }, { deep: true })

  function addBooking({ roomId, userName, date, startTime, endTime }) {
    if (!roomId || !userName || !date || !startTime || !endTime) {
      return { ok: false, reason: 'invalid_input' }
    }
    if (startTime >= endTime) {
      return { ok: false, reason: 'time_order' }
    }

    const conflict = bookings.value.some(b =>
      b.roomId === roomId && b.date === date && (
        (startTime >= b.startTime && startTime < b.endTime) ||
        (endTime > b.startTime && endTime <= b.endTime) ||
        (startTime <= b.startTime && endTime >= b.endTime)
      )
    )

    if (conflict) return { ok: false, reason: 'conflict' }

    bookings.value.push({
      id: genId(),
      roomId,
      userName,
      date,
      startTime,
      endTime,
      createdAt: new Date().toISOString()
    })

    return { ok: true }
  }

  function removeBookingById(id) {
    const idx = bookings.value.findIndex(b => b.id === id)
    if (idx !== -1) bookings.value.splice(idx, 1)
  }

  function bookingsByDate(date) {
    return bookings.value.filter(b => b.date === date)
  }

  function bookingsByRoomAndDate(roomId, date) {
    return bookings.value.filter(b => b.roomId === roomId && b.date === date)
  }

  return { bookings, load, addBooking, removeBookingById, bookingsByDate, bookingsByRoomAndDate }
})
