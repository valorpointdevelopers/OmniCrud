<template>
  <div class="container">
    <h1>Gestión de Snow</h1>
    
    <div class="form-section">
      <SnowForm
        :snowToEdit="snowToEdit"
        @refresh="fetchSnow"
        @resetEdit="snowToEdit = null"
      />
    </div>

    <div class="list-section">
      <SnowList
        v-model:snow="snow"
        @edit="editSnow"
        @refresh="fetchSnow"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import SnowForm from '../components/SnowForm.vue';
import SnowList from '../components/SnowList.vue';
import snowService from '../services/snow.service.js'; 

const snow = ref([]);
const snowToEdit = ref(null);

// NUEVO: Llamadas al service dinámicas
const fetchSnow = async () => {
    const res = await snowService.list();
    snow.value = res.data;
};

const editSnow = (snow) => {
  snowToEdit.value = snow;
};

onMounted(fetchSnow);
</script>

<style scoped>
.container {
  max-width: 700px;
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid rgba(89, 93, 97, 0.57);
  border-radius: 10px;
  background-color:rgba(39, 10, 10, 0.01);
}

h1 {
  text-align: center;
  color: #ddd;
}

.form-section,
.list-section {
  margin-top: 2rem;
}

form input {
  margin: 0.5rem;
  padding: 0.5rem;
  width: calc(50% - 1rem);
  border: 1px solid #ccc;
  border-radius: 5px;
}

form button {
  margin: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

form button[type="button"] {
  background-color: #6c757d;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin: 0.5rem 0;
  background: #fff;
  padding: 0.8rem;
  border-radius: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #ccc;
}

li button {
  margin-left: 0.5rem;
  padding: 0.3rem 0.6rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

li button:first-of-type {
  background-color: #ffc107;
  color: #000;
}

li button:last-of-type {
  background-color: #dc3545;
  color: #fff;
}
</style>
