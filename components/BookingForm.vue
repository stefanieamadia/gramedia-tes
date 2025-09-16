<template>
  <div class="modal" @click.self="$emit('close')">
    <div class="content card">
      <h3>Booking - {{ room?.name }}</h3>
      <form @submit.prevent="onSubmit">
        <label class="small">Nama pengguna</label>
        <input v-model="userName" class="input" required />

        <div class="row" style="margin-top:8px">
          <div class="col">
            <label class="small">Mulai</label>
            <input type="time" v-model="startTime" required />
          </div>
          <div class="col">
            <label class="small">Selesai</label>
            <input type="time" v-model="endTime" required />
          </div>
        </div>

        <div style="display:flex;gap:8px;margin-top:12px;justify-content:flex-end">
          <button type="button" class="btn secondary" @click="$emit('close')">Close</button>
          <button class="btn" type="submit">Confirm</button>
        </div>

        <p v-if="error" style="color:#ef4444;margin-top:8px">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBookingStore } from '~/stores/bookingStore'
import roomsJson from '~/data/rooms.json'

const props = defineProps({
  roomId: { type: Number, required: true },
  date: { type: String, required: true }
})
const emit = defineEmits(['close','success'])

const store = useBookingStore()
const room = computed(() => roomsJson.find(r => r.id === props.roomId) || null)

const userName = ref('')
const startTime = ref('09:00')
const endTime = ref('10:00')
const error = ref('')

function onSubmit() {
  error.value = ''
  if (!userName.value) { error.value = 'Nama wajib diisi'; return }
  if (startTime.value >= endTime.value) { error.value = 'Waktu selesai harus after mulai'; return }

  const res = store.addBooking({ roomId: props.roomId, userName: userName.value.trim(), date: props.date, startTime: startTime.value, endTime: endTime.value })
  if (!res.ok) {
    if (res.reason === 'conflict') error.value = 'Waktu bentrok dengan booking lain'
    else if (res.reason === 'time_order') error.value = 'Waktu tidak valid'
    else error.value = 'Gagal booking'
    return
  }
  emit('success')
  emit('close')
}
</script>
