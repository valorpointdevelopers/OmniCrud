<template>
  <div>
    <h2>Lista de Snow</h2>
    <ul>
      <li v-for="u in snow" :key="u.idSnow">
                <span>{{ u.nombre }}</span>
        <span>{{ u.fecha }}</span>
        <span>{{ u.hora }}</span>
        <button @click="$emit('edit', u)">Editar</button>
        <button @click="deleteSnow(u.idSnow)">Eliminar</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { defineProps, onMounted } from 'vue';
import axios from 'axios';
import snowService from '../services/snow.service.js';
const emit = defineEmits(['edit']);
const snow = defineModel('snow', { type: Array });

// NUEVO: Llamadas al service dinámicas
const fetchSnow = async () => {
    const res = await snowService.list();
    snow.value = res.data;
};


const deleteSnow = async (idSnow) => {
  const confirmed = confirm('¿Estás seguro de que deseas eliminar esto?');
  if (!confirmed) return;

   await snowService.delete(idSnow);  // usar el service
  fetchSnow(); 
};

onMounted(fetchSnow);
defineExpose({ fetchSnow });
</script>

