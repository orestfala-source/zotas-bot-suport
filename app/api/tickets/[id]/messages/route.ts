import {NextRequest,NextResponse} from "next/server";
import {authUser,db,adminIds,tg} from "@/lib/server";
export const runtime="nodejs";
type Ctx={params:Promise<{id:string}>};
export async function GET(req:NextRequest,ctx:Ctx){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 const {id}=await ctx.params,s=db();const {data:t}=await s.from("tickets").select("id").eq("id",id).eq("user_id",u.id).maybeSingle();if(!t)return NextResponse.json({error:"Not found"},{status:404});
 const {data,error}=await s.from("messages").select("id,sender_type,message_text,created_at").eq("ticket_id",id).order("created_at");if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({messages:data||[]});
}
export async function POST(req:NextRequest,ctx:Ctx){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 const {id}=await ctx.params,body=await req.json().catch(()=>({})),text=typeof body.message==="string"?body.message.trim().slice(0,4000):"";
 if(!text)return NextResponse.json({error:"Empty message"},{status:400});
 const s=db(),{data:t}=await s.from("tickets").select("id,status").eq("id",id).eq("user_id",u.id).maybeSingle();if(!t||t.status!=="open")return NextResponse.json({error:"Ticket closed or missing"},{status:404});
 const {data:m,error}=await s.from("messages").insert({ticket_id:Number(id),sender_id:u.id,sender_type:"user",message_text:text}).select("id,sender_type,message_text,created_at").single();if(error)return NextResponse.json({error:error.message},{status:500});
 for(const a of adminIds()){try{await tg("sendMessage",{chat_id:a,text:`Звернення #${id}\nВід: ${u.first_name} (@${u.username||"немає"})\nID: ${u.id}\n\n${text}\n\nВідповідайте через Reply на це повідомлення.`,reply_markup:{inline_keyboard:[[{text:"Закрити",callback_data:`close:${id}`}]]}});}catch(e){console.error("Admin notification failed",e);}}
 return NextResponse.json({message:m});
}
