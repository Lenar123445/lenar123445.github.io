<script setup>
import {ref} from 'vue'
const gh='https://github.com/Lenar123445/'
const projects=[
 {name:'EXPERTPOLYMER',image:'expert-polymer',tags:['Vue 3','TypeScript','Vue Router'],text:'В команде я один отвечал за фронтенд системы анализа микроснимков. На скриншоте — отдельный публичный прототип с демонстрацией этапов обработки.',link:'expert-polymer',label:'Код прототипа'},
 {name:'BuKitap',image:'book',tags:['JavaScript','Jinja2','FastAPI'],text:'Читалка на татарском языке. Перевод и разбор слова открываются прямо на странице, а упрощённый текст появляется по абзацам.',link:'BuKitap/tree/ai_testing_v2'},
 {name:'Планер · доска задач',image:'ToDoList',tags:['JavaScript','Drag and Drop','localStorage'],text:'Перетаскивайте карточки между колонками или меняйте статус в форме. На телефоне можно переключиться на список и найти задачу по названию или категории.',link:'ToDoList',demo:'/board/'},
 {name:'Ритм · трекер привычек',image:'HabitsApp',tags:['JavaScript','MVP','Node.js'],text:'Отметки сохраняются отдельно для каждого дня. Календарь позволяет вернуться к прошлой неделе, а фильтры помогают увидеть, что осталось на сегодня.',link:'HabitsApp',demo:'/habits/'}
]
const current=ref(null), dialog=ref(null)
function preview(project){current.value=project;dialog.value.showModal()}
</script>
<template>
<section id="projects" class="wrap section"><div class="row"><h2>Избранные проекты</h2><a href="https://github.com/Lenar123445?tab=repositories">Все на GitHub ↗︎</a></div>
<div class="grid"><article v-for="p in projects" :key="p.name">
<button class="preview" :aria-label="'Увеличить скриншот — '+p.name" @click="preview(p)"><img loading="lazy" :src="'/'+p.image+'.webp'" :alt="p.name"><span>⤢</span></button>
<h3><a :href="p.demo || gh+p.link">{{p.name}} ↗︎</a></h3><div class="tags"><span v-for="t in p.tags" :key="t">{{t}}</span></div><p>{{p.text}}</p><a v-if="p.demo" class="demo" :href="p.demo">Открыть демо ↗</a><a class="source" :href="gh+p.link">{{p.label||'Исходный код'}} ↗︎</a>
</article></div>
<div class="more"><b>Кошачий Pinterest</b><a href="https://lenar123445.github.io/frontend-challenge/">Открыть демо ↗︎</a><a :href="gh+'frontend-challenge'">Код ↗︎</a></div>
<dialog ref="dialog" :aria-label="current?.name" @click.self="dialog.close()"><div v-if="current"><div class="row"><strong>{{current.name}}</strong><button aria-label="Закрыть" @click="dialog.close()">×</button></div><img :src="'/'+current.image+'.webp'" :alt="current.name"></div></dialog>
</section>
</template>
