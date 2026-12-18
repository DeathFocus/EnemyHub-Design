import React from 'react';import {EventCard} from '../src/EventCard.jsx';import {demoGroups} from '../data/demo-events.js';
const samples=demoGroups.flatMap(g=>g.events);
export default {title:'EnemyHub/Сборы/Карточка',component:EventCard,args:{event:samples[0]},argTypes:{event:{control:'object'}}};
export const Raid={};export const Dungeon={args:{event:samples.find(e=>e.art==='dungeon')}};export const PvP={args:{event:samples.find(e=>e.art==='pvp')}};