<script setup>
import NavBar from './components/sections/NavBar.vue';
import HomePage from './components/sections/HomePage.vue';
import AboutMe from './components/sections/AboutMe.vue';
import Projects from './components/sections/Projects.vue';
import Contact from './components/sections/Contact.vue';
</script>

<template>
    <NavBar />
    <main><HomePage />
    <Projects /><AboutMe /></main>
    <Contact />
</template>

<style src="./site.css">

</style>
