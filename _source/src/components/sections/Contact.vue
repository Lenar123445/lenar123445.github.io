<script setup>
import {ref} from 'vue'
const email='saifullin.l@mail.ru',message=ref('')
async function copy(){
 try{await navigator.clipboard.writeText(email);message.value='Адрес скопирован'}
 catch{message.value='Выделите адрес и скопируйте вручную'}
}
</script>
<template><footer id="contact"><div class="wrap">
<h2>Связаться со мной</h2>
<div class="mail"><a :href="'mailto:'+email">{{email}}</a><button aria-label="Скопировать почту" title="Скопировать почту" @click="copy"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></svg></button></div>
<div role="status">{{message}}</div>
<div class="row"><small>© Ленар Сайфуллин</small><a href="#home">Наверх ↑</a></div>
</div></footer></template>
