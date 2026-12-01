import {NextRequest,NextResponse} from "next/server";
import {adminIds,tg} from "@/lib/server";
export const runtime="nodejs";
export async function GET(req:NextRequest){
 const key=process.env.TELEGRAM_WEBHOOK_SECRET;if(!key||req.nextUrl.searchParams.get("key")!==key)return NextResponse.json({error:"Unauthorized"},{status:401});
 const app=process.env.APP_URL;if(!app)return NextResponse.json({error:"APP_URL missing"},{status:500});
 const result=await tg("setWebhook",{url:`${app.replace(/\/$/,"")}/api/telegram/webhook`,secret_token:key,allowed_updates:["message","callback_query"]});
 for(const id of adminIds()){try{await tg("sendMessage",{chat_id:id,text:"Бот підключений. Напишіть /start."});}catch{}}
 return NextResponse.json({ok:true,result});
}
