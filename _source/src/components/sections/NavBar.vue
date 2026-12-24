<script setup>
import { ref } from 'vue'
const open=ref(false)
</script>
<template>
<header id="home" @keydown.esc="open=false"><div class="wrap bar">
<a class="brand" href="#home" aria-label="Ленар Сайфуллин, в начало"><img src="/icon.svg" width="38" height="38" alt="">LS</a>
<nav :class="{open}" @click="open=false"><a href="#projects">Проекты</a><a href="#about">Обо мне</a><a href="#contact">Контакты</a></nav>
<a class="write" href="mailto:saifullin.l@mail.ru">Написать мне <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#3454ff" stroke-width="2"><path d="M4 16 16 4M5 4h11v11"/></svg></a>
<button class="menu" :aria-expanded="open" aria-label="Меню" @click="open=!open">{{open?'×':'☰'}}</button>
</div></header>
</template>
