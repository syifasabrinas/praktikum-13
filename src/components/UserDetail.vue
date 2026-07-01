<template>
  <div style="padding:20px">
    <h1>Detail User</h1>

    <p v-if="loading">Memuat data...</p>
    <p v-if="error" style="color:red">{{ error }}</p>

    <div v-if="user">
      <img :src="user.avatar" width="150" />

      <h2>{{ user.first_name }} {{ user.last_name }}</h2>

      <p>{{ user.email }}</p>

      <router-link to="/">⬅ Kembali</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";

const route = useRoute();

const user = ref(null);
const loading = ref(false);
const error = ref("");

const API_KEY = "pub_8941782dcf603eb67b86ad4e453aa788a0a8647bed37f1d08a0b2f0d5de42ffd";

const getUser = async () => {
  loading.value = true;

  try {
    const response = await axios.get(
      `https://reqres.in/api/users/${route.params.id}`,
      {
        headers: {
          "x-api-key": API_KEY,
        },
      }
    );

    console.log(response.data);

    user.value = response.data.data;
  } catch (err) {
    console.error(err);
    error.value = "Gagal mengambil data.";
  } finally {
    loading.value = false;
  }
};

onMounted(getUser);
</script>