import {NextRequest,NextResponse} from "next/server";
import {authUser,db} from "@/lib/server";
export const runtime="nodejs";
export async function GET(req:NextRequest){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");if(!u)return NextResponse.json({error:"Open this app from Telegram"},{status:401});
 const s=db();const {error:ue}=await s.from("users").upsert({id:u.id,first_name:u.first_name,username:u.username},{onConflict:"id"});if(ue)return NextResponse.json({error:`Could not save Telegram user: ${ue.message}`},{status:500});
 const {data,error}=await s.from("tickets").select("id,status,created_at").eq("user_id",u.id).order("created_at",{ascending:false}).limit(30);
 if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({tickets:data||[]});
}
export async function POST(req:NextRequest){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 const s=db();const {error:ue}=await s.from("users").upsert({id:u.id,first_name:u.first_name,username:u.username},{onConflict:"id"});if(ue)return NextResponse.json({error:`Could not save Telegram user: ${ue.message}`},{status:500});
 const {data:old}=await s.from("tickets").select("id,status").eq("user_id",u.id).eq("status","open").maybeSingle();if(old)return NextResponse.json({ticket:old});
 const {data,error}=await s.from("tickets").insert({user_id:u.id}).select("id,status,created_at").single();
 if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({ticket:data});
}
