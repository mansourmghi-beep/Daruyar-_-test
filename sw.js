"use strict";
self.addEventListener("install",event=>{self.skipWaiting();});
self.addEventListener("activate",event=>{event.waitUntil(self.clients.claim());});
self.addEventListener("push",event=>{
 let data={};
 try{data=event.data?event.data.json():{};}catch(e){data={body:event.data?event.data.text():"زمان مصرف دارو رسیده است."};}
 const title=data.title||"یادآوری دارویار 🔔";
 const options={body:data.body||"زمان مصرف داروی شما رسیده است.",icon:"./icon-192.png",badge:"./icon-192.png",tag:data.tag||"daruyar-reminder",renotify:false,data:{url:data.url||"./"}};
 event.waitUntil(self.registration.showNotification(title,options));
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 const target=new URL(event.notification.data?.url||"./",self.registration.scope).href;
 event.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async list=>{
  for(const client of list){
   if("focus" in client){
    if("navigate" in client && client.url!==target){try{await client.navigate(target);}catch(e){}}
    return client.focus();
   }
  }
  return self.clients.openWindow?self.clients.openWindow(target):undefined;
 }));
});
