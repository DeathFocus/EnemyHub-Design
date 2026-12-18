import React from 'react';import {BottomNav} from '../src/BottomNav.jsx';
export default {title:'EnemyHub/Навигация/Динамический свет',component:BottomNav,args:{initial:1,travelDuration:.48},argTypes:{initial:{control:'select',options:[0,1,2]},travelDuration:{control:{type:'range',min:.15,max:1.2,step:.01}}},render:args=><BottomNav key={args.initial} {...args}/>};
export const Interactive={};