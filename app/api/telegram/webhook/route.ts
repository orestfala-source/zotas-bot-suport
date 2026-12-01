import {NextRequest,NextResponse} from "next/server";
import {db,isAdmin,tg} from "@/lib/server";
export const runtime="nodejs";
export async function POST(req:NextRequest){
 if(req.headers.get("x-telegram-bot-api-secret-token")!==process.env.TELEGRAM_WEBHOOK_SECRET)return NextResponse.json({ok:false},{status:401});
 const u=await req.json(),s=db();
 if(u.callback_query){const q=u.callback_query,m=String(q.data||"").match(/^close:(\d+)$/);if(m&&isAdmin(q.from.id)){const id=Number(m[1]);await s.from("tickets").update({status:"closed",closed_at:new Date().toISOString()}).eq("id",id).eq("status","open");await tg("answerCallbackQuery",{callback_query_id:q.id,text:"Звернення закрито"});}else await tg("answerCallbackQuery",{callback_query_id:q.id,text:"Немає доступу"});return NextResponse.json({ok:true});}
 const m=u.message;if(!m)return NextResponse.json({ok:true});
 const sender=m.from?.id;
 if(m.text==="/start"&&isAdmin(sender)){await tg("sendMessage",{chat_id:m.chat.id,text:"Ви адміністратор. Відповідайте через Reply на повідомлення про звернення. Закрити заявку можна кнопкою під сповіщенням."});return NextResponse.json({ok:true});}
 if(isAdmin(sender)&&m.reply_to_message?.text){
  const found=m.reply_to_message.text.match(/Звернення #(\d+)/),text=typeof m.text==="string"?m.text.trim().slice(0,4000):"";
  if(found&&text){const id=Number(found[1]),{data:t}=await s.from("tickets").select("id,user_id,status").eq("id",id).maybeSingle();if(t?.status==="open"){await s.from("messages").insert({ticket_id:id,sender_id:sender,sender_type:"admin",message_text:text});await tg("sendMessage",{chat_id:t.user_id,text:`💬 Відповідь підтримки:\n\n${text}`});await tg("sendMessage",{chat_id:m.chat.id,text:`Відповідь на #${id} надіслана.`});}}
  return NextResponse.json({ok:true});
 }
 if(m.text==="/start"&&!isAdmin(sender)&&process.env.APP_URL){await tg("sendMessage",{chat_id:m.chat.id,text:"Вітаємо! Відкрийте службу підтримки:",reply_markup:{inline_keyboard:[[{text:"Відкрити підтримку",web_app:{url:process.env.APP_URL}}]]}});}
 return NextResponse.json({ok:true});
}
