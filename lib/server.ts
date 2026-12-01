import { createClient } from "@supabase/supabase-js";
import { createHmac, timingSafeEqual } from "crypto";
export function db() {
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key) throw new Error("Missing Supabase environment variables");
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
}
export function adminIds(){return (process.env.ADMIN_TELEGRAM_IDS||"").split(",").map(x=>Number(x.trim())).filter(x=>Number.isSafeInteger(x)&&x>0);}
export function isAdmin(id:number){return adminIds().includes(id);}
export async function tg(method:string,payload:Record<string,unknown>){
 const token=process.env.TELEGRAM_BOT_TOKEN;if(!token)throw new Error("Missing bot token");
 const r=await fetch(`https://api.telegram.org/bot${token}/${method}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(payload),cache:"no-store"});
 const j=await r.json();if(!r.ok||!j.ok)throw new Error(JSON.stringify(j));return j.result;
}
export function authUser(raw:string){
 const token=process.env.TELEGRAM_BOT_TOKEN;if(!raw||!token)return null;
 try{
  const p=new URLSearchParams(raw),hash=p.get("hash");if(!hash)return null;p.delete("hash");
  const check=[...p.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>`${k}=${v}`).join("\n");
  const secret=createHmac("sha256","WebAppData").update(token).digest();
  const actual=createHmac("sha256",secret).update(check).digest("hex");
  const a=Buffer.from(actual,"hex"),b=Buffer.from(hash,"hex");
  if(a.length!==b.length||!timingSafeEqual(a,b))return null;
  const ts=Number(p.get("auth_date"));if(!ts||Date.now()/1000-ts>86400||ts>Date.now()/1000+60)return null;
  const u=JSON.parse(p.get("user")||"{}");
  if(!Number.isSafeInteger(u.id)||u.id<=0)return null;
  return {id:u.id,first_name:u.first_name||"Telegram user",username:u.username||null};
 }catch{return null;}
}
