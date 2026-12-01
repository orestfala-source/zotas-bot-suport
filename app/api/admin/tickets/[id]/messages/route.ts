import {NextRequest,NextResponse} from "next/server";
import {authUser,isAdmin,db,tg} from "@/lib/server";
export const runtime="nodejs";
type Ctx={params:Promise<{id:string}>};
export async function GET(req:NextRequest,ctx:Ctx){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");if(!u||!isAdmin(u.id))return NextResponse.json({error:"Forbidden"},{status:403});
 const {id}=await ctx.params,s=db();const {data,error}=await s.from("messages").select("id,sender_type,message_text,created_at").eq("ticket_id",id).order("created_at");
 if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({messages:data||[]});
}
export async function POST(req:NextRequest,ctx:Ctx){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");if(!u||!isAdmin(u.id))return NextResponse.json({error:"Forbidden"},{status:403});
 const {id}=await ctx.params,body=await req.json().catch(()=>({}));const text=typeof body.message==="string"?body.message.trim().slice(0,4000):"";
 if(!text)return NextResponse.json({error:"Empty message"},{status:400});
 const s=db(),{data:t,error:te}=await s.from("tickets").select("id,user_id,status").eq("id",id).maybeSingle();
 if(te)return NextResponse.json({error:te.message},{status:500});if(!t||t.status!=="open")return NextResponse.json({error:"Ticket closed or missing"},{status:404});
 const {data:m,error}=await s.from("messages").insert({ticket_id:Number(id),sender_id:u.id,sender_type:"admin",message_text:text}).select("id,sender_type,message_text,created_at").single();
 if(error)return NextResponse.json({error:error.message},{status:500});
 try{await tg("sendMessage",{chat_id:t.user_id,text:`💬 Відповідь підтримки:\n\n${text}`});}catch(e){console.error("Telegram delivery failed",e);}
 return NextResponse.json({message:m});
}
