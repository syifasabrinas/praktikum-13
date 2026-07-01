<template>
  <div style="padding:20px">
    <h1>Tambah User</h1>

    <input
      v-model="name"
      type="text"
      placeholder="Masukkan Nama"
    />

    <br><br>

    <input
      v-model="job"
      type="text"
      placeholder="Masukkan Pekerjaan"
    />

    <br><br>

    <button @click="createUser">
      Simpan
    </button>

    <div v-if="result">
      <hr>

      <h3>Data Berhasil Ditambahkan</h3>

      <p><b>ID :</b> {{ result.id }}</p>
      <p><b>Nama :</b> {{ result.name }}</p>
      <p><b>Pekerjaan :</b> {{ result.job }}</p>
      <p><b>Dibuat :</b> {{ result.createdAt }}</p>
    </div>

    <br>

    <router-link to="/">
      ⬅ Kembali
    </router-link>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const name = ref("");
const job = ref("");
const result = ref(null);

const API_KEY = "pub_8941782dcf603eb67b86ad4e453aa788a0a8647bed37f1d08a0b2f0d5de42ffd";

const createUser = async () => {
  try {
    const response = await axios.post(
      "https://reqres.in/api/users",
      {
        name: name.value,
        job: job.value,
      },
      {
        headers: {
          "x-api-key": API_KEY,
        },
      }
    );

    result.value = response.data;
  } catch (error) {
    console.log(error);
  }
};
</script>