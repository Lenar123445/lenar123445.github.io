<script setup>
import {ref} from 'vue'
const gh='https://github.com/Lenar123445/'
const projects=[
 {name:'EXPERTPOLYMER · GranulAI',image:'granulai-home',gallery:[['granulai-home.jpg','Главная'],['granulai-about.jpg','О системе']],tags:['Vue 3','TypeScript','Vue Router'],text:'Я самостоятельно разработал фронтенд системы анализа микроснимков. В галерее — интерфейс GranulAI. На GitHub доступен отдельный прототип.',link:'expert-polymer',label:'Код прототипа',demo:'https://granulai.ru/#/' },
 {name:'BuKitap',image:'book',tags:['JavaScript','Jinja2','FastAPI'],text:'Читалка на татарском языке. Перевод и разбор слова открываются прямо на странице, а упрощённый текст появляется по абзацам.',link:'BuKitap/tree/ai_testing_v2'},
 {name:'Планер · доска задач',image:'ToDoList',tags:['JavaScript','Drag and Drop','localStorage'],text:'Перетаскивайте карточки между колонками или меняйте статус в форме. На телефоне можно переключиться на список и найти задачу по названию или категории.',link:'ToDoList',demo:'/board/'},
 {name:'Ритм · трекер привычек',image:'HabitsApp',tags:['JavaScript','MVP','Node.js'],text:'Отметки сохраняются отдельно для каждого дня. Календарь позволяет вернуться к прошлой неделе, а фильтры помогают увидеть, что осталось на сегодня.',link:'HabitsApp',demo:'/habits/'},
 {name:'Мурр · кошачий Pinterest',image:'murr',gallery:[['murr.webp','Компьютер'],['murr-mobile.webp','Телефон']],tags:['JavaScript','The Cat API','localStorage'],text:'Фотолента с двумя размерами сетки. Кадры подгружаются при прокрутке, не сдвигая уже открытые фото. Любимых котов можно сохранить и вернуться к ним после перезагрузки.',link:'frontend-challenge',demo:'/frontend-challenge/'}
]
const current=ref(null), dialog=ref(null)
const slide=ref(0)
function picture(p,i=0){return '/'+(p.gallery?.[i][0] || p.image+'.webp')}
function preview(project){slide.value=0;current.value=project;dialog.value.showModal()}
function move(){if(current.value?.gallery)slide.value=1-slide.value}
</script>
<template>
<section id="projects" class="wrap section"><div class="row"><h2>Избранные проекты</h2><a href="https://github.com/Lenar123445?tab=repositories">Все на GitHub</a></div>
<div class="grid"><article v-for="p in projects" :key="p.name" :id="p.image">
<button class="preview" :aria-label="'Увеличить скриншот — '+p.name" @click="preview(p)"><img loading="lazy" :src="picture(p)" :alt="p.name"><b v-if="p.gallery" class="photos">2 скриншота</b><span>⤢</span></button>
<div class="summary"><h3><a :href="p.demo || gh+p.link">{{p.name}}</a></h3><div class="tags"><span v-for="t in p.tags" :key="t">{{t}}</span></div><p>{{p.text}}</p><a v-if="p.demo" class="demo" :href="p.demo">{{p.image==='granulai-home'?'Открыть GranulAI':'Открыть демо'}}</a><a class="source" :href="gh+p.link">{{p.label||'Исходный код'}}</a>
</div></article></div>
<dialog ref="dialog" @keydown.left.prevent="move" @keydown.right.prevent="move" :aria-label="current?.name" @click.self="dialog.close()"><div v-if="current"><div class="row"><strong>{{current.name}}</strong><button aria-label="Закрыть" @click="dialog.close()">×</button></div><div v-if="current.gallery" class="switcher"><button v-for="(photo,i) in current.gallery" :key="photo[0]" :aria-pressed="slide===i" @click="slide=i">{{photo[1]}}</button></div><img :src="picture(current,slide)" :alt="current.name+' — '+(current.gallery?.[slide][1] || 'Скриншот')"></div></dialog>
</section>
</template>
